// Manual local product recording. Never targets or writes to the public deployment.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { createPresentationVideo } from './presentation-video-recorder.mjs';
import { productVideoPlayer } from './product-video-player.mjs';
import { installProductGuidance } from './product-capture-guidance.mjs';

const rehearsal = process.argv.includes('--rehearse');
const origin = 'http://127.0.0.1:5197';
const directory = resolve('.scratch/product-video');
const state = JSON.parse(
  await readFile('.scratch/maintenance-capture/private-runtime.json', 'utf8'),
);
assert.match(state.schema, /^kw_capture_[a-f0-9]{32}$/u);
const connection = new URL(state.databaseUrl);
assert.ok(['postgresql:', 'postgres:'].includes(connection.protocol));
assert.ok(
  ['localhost', '127.0.0.1', '[::1]'].includes(connection.hostname),
  'Recording requires a local database.',
);
assert.equal(connection.searchParams.get('schema'), state.schema);
await mkdir(resolve(directory, 'stills'), { recursive: true });
async function api(path, token, method = 'GET', body, status = 200) {
  const response = await fetch(`${origin}/api/v1${path}`, {
    method,
    signal: AbortSignal.timeout(15000),
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  assert.equal(response.status, status, `${method} ${path} returned ${response.status}`);
  return response.json();
}
await api('/health/ready');
const manager = await api(
  '/access/demo/sessions',
  null,
  'POST',
  { role: 'manager' },
  201,
);
const require = createRequire(new URL('../apps/api/package.json', import.meta.url));
const { PrismaClient } = require('@prisma/client');
const database = new PrismaClient({ datasources: { db: { url: state.databaseUrl } } });
let managerId;
try {
  const [{ current }] = await database.$queryRaw`SELECT current_schema() AS current`;
  assert.equal(current, state.schema);
  managerId = (
    await database.user.findUniqueOrThrow({ where: { externalSubject: 'demo:manager' } })
  ).id;
  assert.equal((await api('/access/me', manager.accessToken)).id, managerId);
} finally {
  await database.$disconnect();
}

const video = rehearsal
  ? undefined
  : await createPresentationVideo({
      name: 'product',
      minimumSeconds: 75,
      maximumSeconds: 105,
    });
// Seeded MV Demo Beacon and its blocked maintenance order.
const vesselId = '5eed0001-0000-4000-8000-000000000002';
const orderId = '5eed0006-0000-4000-8000-000000000004';
const orderPath = `/vessels/${vesselId}/maintenance-orders/${orderId}`;
const orderPage = `/app/vessels/${vesselId}/maintenance/${orderId}`;
const firstTitle = 'Replace demo valve and seal';
const draftTitle = 'Replace demo valve this week';
const before = await api(orderPath, manager.accessToken);
const chrome = spawn(
  process.env.CAPTURE_CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-debugging-port=0',
    `--user-data-dir=${resolve(directory, `chrome-${randomUUID()}`)}`,
    'about:blank',
  ],
  { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] },
);
let socket;
const pending = new Map();
const inFlight = new Map();
const writes = new Map();
const runtimeErrors = [];
let lastActivity = Date.now();
let serial = 0;
let active;
let stillNumber = 0;
let recordingStarted;
const presentationActions = [];
const documentNavigations = [];
try {
  const address = await new Promise((done, reject) => {
    const timer = setTimeout(
      () => reject(new Error('Capture Chrome startup timed out.')),
      15000,
    );
    const failed = () => {
      clearTimeout(timer);
      reject(new Error('Capture Chrome could not start.'));
    };
    chrome.once('error', failed);
    chrome.once('exit', failed);
    chrome.stderr.on('data', (chunk) => {
      const match = String(chunk).match(/DevTools listening on (ws:\/\/\S+)/u);
      if (match) {
        clearTimeout(timer);
        done(match[1]);
      }
    });
  });
  socket = new WebSocket(address);
  await new Promise((done, reject) => {
    socket.addEventListener('open', done, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((done, reject) => {
      const id = ++serial;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Chrome timed out: ${method}`));
      }, 15000);
      pending.set(id, { done, reject, timer });
      socket.send(
        JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }),
      );
    });
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (
      recordingStarted &&
      message.method === 'Page.frameNavigated' &&
      !message.params.frame.parentId
    )
      documentNavigations.push(new URL(message.params.frame.url).pathname);
    video?.onMessage(message, send);
    if (message.id) {
      const request = pending.get(message.id);
      if (!request) return;
      pending.delete(message.id);
      clearTimeout(request.timer);
      if (message.error)
        request.reject(new Error(`Chrome protocol error: ${message.error.code}`));
      else request.done(message.result);
    }
    const key = `${message.sessionId}:${message.params?.requestId}`;
    if (message.method === 'Runtime.exceptionThrown')
      runtimeErrors.push('Browser runtime exception');
    if (message.method === 'Network.requestWillBeSent') {
      const request = message.params.request;
      const path = new URL(request.url).pathname;
      inFlight.set(key, path);
      lastActivity = Date.now();
      if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method))
        writes.set(key, { method: request.method, path });
    }
    if (message.method === 'Network.responseReceived' && writes.has(key))
      writes.get(key).status = message.params.response.status;
    if (['Network.loadingFinished', 'Network.loadingFailed'].includes(message.method)) {
      inFlight.delete(key);
      lastActivity = Date.now();
    }
  });
  async function tab() {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', {
      targetId,
      flatten: true,
    });
    const cdp = (method, params = {}) => send(method, params, sessionId);
    const evaluate = async (expression) => {
      const result = await cdp('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (result.exceptionDetails)
        throw new Error(`Capture browser expression failed: ${expression}`);
      return result.result.value;
    };
    const wait = async (expression) => {
      for (let i = 0; i < 150; i++) {
        if (await evaluate(expression)) return;
        await new Promise((done) => setTimeout(done, 100));
      }
      throw new Error(`UI condition timed out: ${expression}`);
    };
    await cdp('Runtime.enable');
    await cdp('Page.enable');
    await cdp('Network.enable');
    await cdp('Network.setBlockedURLs', { urls: ['https://*'] });
    await cdp('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 800,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
    });
    await cdp('Page.bringToFront');
    return { sessionId, cdp, evaluate, wait };
  }
  async function settle() {
    const deadline = Date.now() + 15000;
    while (inFlight.size || Date.now() - lastActivity < 300) {
      if (Date.now() > deadline)
        throw new Error(
          `Unsettled local resources: ${[...inFlight.values()].join(', ')}`,
        );
      await new Promise((done) => setTimeout(done, 50));
    }
    await active.evaluate('document.fonts.ready.then(() => true)');
  }
  async function viewElement(expression, align = 'nearest') {
    await active.wait(`!!(${expression})`);
    await settle();
    await active.evaluate(`(${installProductGuidance.toString()})();true`);
    const before = await active.evaluate('scrollY');
    await active.evaluate(
      `window.keelwatchCaptureGuidance.reveal((${expression}), ${rehearsal}, ${JSON.stringify(align)})`,
    );
    const after = await active.evaluate('scrollY');
    if (Math.abs(after - before) > 2)
      presentationActions.push({ type: 'scroll', from: before, to: after });
  }
  async function view(selector, align = 'nearest') {
    await active.wait(`!!document.querySelector(${JSON.stringify(selector)})`);
    await viewElement(`document.querySelector(${JSON.stringify(selector)})`, align);
    assert.equal(
      await active.evaluate('document.documentElement.scrollWidth > innerWidth'),
      false,
    );
  }
  async function still(label, selector) {
    await active.wait(`!!document.querySelector(${JSON.stringify(selector)})`);
    await settle();
    const { data } = await active.cdp('Page.captureScreenshot', { format: 'png' });
    await writeFile(
      resolve(
        directory,
        'stills',
        `${String(++stillNumber).padStart(2, '0')}-${label}.png`,
      ),
      Buffer.from(data, 'base64'),
    );
  }
  async function navigate(path, selector) {
    await active.cdp('Page.navigate', { url: `${origin}${path}` });
    await active.wait(
      `location.pathname === ${JSON.stringify(path.split('?')[0])} && document.readyState === 'complete' && !!document.querySelector(${JSON.stringify(selector)})`,
    );
    await view(selector);
  }
  async function clickElement(expression) {
    await viewElement(expression);
    const { x, y } = await active.evaluate(
      `window.keelwatchCaptureGuidance.point((${expression}), ${rehearsal})`,
    );
    await active.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    assert.equal(
      await active.evaluate(
        `(()=>{const target=(${expression});const hit=document.elementFromPoint(${x},${y});return hit===target||target.contains(hit)})()`,
      ),
      true,
      'The recording cursor must hit the actual control before clicking.',
    );
    await active.cdp('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x,
      y,
      button: 'left',
      clickCount: 1,
    });
    await active.cdp('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x,
      y,
      button: 'left',
      clickCount: 1,
    });
    presentationActions.push({ type: 'click' });
    await active.evaluate('window.keelwatchCaptureGuidance.clicked()');
  }
  async function button(text) {
    const expression = `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === ${JSON.stringify(text)} && !b.disabled)`;
    await active.wait(`!!(${expression})`);
    await clickElement(expression);
  }
  async function fill(selector, value) {
    await view(selector);
    const expression = `document.querySelector(${JSON.stringify(selector)})`;
    const { x, y } = await active.evaluate(
      `window.keelwatchCaptureGuidance.point(${expression}, ${rehearsal})`,
    );
    await active.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await active.evaluate(
      `{const e=${expression};e.focus({preventScroll:true});e.select?.()}`,
    );
    const kind = await active.evaluate(
      `document.querySelector(${JSON.stringify(selector)}).type`,
    );
    if (kind === 'date' || kind === 'select-one') {
      // Enter native control values/events; React still validates and submits real HTTP.
      await active.evaluate(
        `{const e=document.querySelector(${JSON.stringify(selector)});Object.getOwnPropertyDescriptor(${kind === 'date' ? 'HTMLInputElement' : 'HTMLSelectElement'}.prototype,'value').set.call(e,${JSON.stringify(value)});e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}`,
      );
    } else {
      for (const character of value) {
        await active.cdp('Input.insertText', { text: character });
        if (!rehearsal) await new Promise((done) => setTimeout(done, 35));
      }
    }
    await active.wait(
      `document.querySelector(${JSON.stringify(selector)}).value === ${JSON.stringify(value)}`,
    );
    presentationActions.push({ type: 'input', selector });
    if (!rehearsal) await new Promise((done) => setTimeout(done, 350));
  }
  async function signIn(role) {
    await active.wait(
      `[...document.querySelectorAll('.identity-option__role')].some(e=>e.textContent==='Demo ${role}')`,
    );
    await clickElement(
      `[...document.querySelectorAll('.identity-option__role')].find(e=>e.textContent==='Demo ${role}').closest('button')`,
    );
    await active.wait(
      `document.querySelector('.account-summary')?.textContent.includes('Demo ${role}')`,
    );
    await view('.page-heading');
  }

  const cue = async (text, seconds, chapter, selector) => {
    if (selector) await view(selector);
    if (video) await video.cue(text, seconds, chapter);
    else console.log(`Rehearsal: ${text.replaceAll('\n', ' ')}`);
  };
  const go = async (path, selector) => {
    await clickElement(`document.querySelector(${JSON.stringify(`a[href="${path}"]`)})`);
    await active.wait(
      `location.pathname === ${JSON.stringify(path)} && !!document.querySelector(${JSON.stringify(selector)})`,
    );
    await settle();
  };
  const saveLabel = 'Save maintenance changes';
  const revisionIs = (value) =>
    active.wait(
      `document.querySelector('.page-heading')?.textContent.includes('revision ${value}')`,
    );

  // Background tabs suspend animation frames, so every switch brings its tab forward.
  const show = async (editor) => {
    active = editor;
    if (video && recordingStarted) await video.select(editor);
    else await editor.cdp('Page.bringToFront');
  };

  // Off camera: a second signed-in session opens the same order before recording.
  const editorB = await tab();
  const editorA = await tab();
  await show(editorB);
  await navigate('/sign-in', '.identity-option__role');
  await signIn('Manager');
  await navigate(orderPage, '.maintenance-form');
  await revisionIs(before.revision);
  await show(editorA);
  await navigate('/sign-in', '.identity-option__role');
  await video?.select(active);
  recordingStarted = Date.now();

  await cue(
    'Keelwatch: fleet, crew and maintenance in one place.\nThe real app, running locally with synthetic data.',
    4,
    'What needs attention',
  );
  await signIn('Manager');
  // The README picture comes from a rehearsal, without recording annotations.
  if (rehearsal) {
    const layer = "document.querySelector('#keelwatch-capture-guidance').style.display";
    await active.wait("!!document.querySelector('.overview-compliance a')");
    await active.evaluate(`${layer}='none';scrollTo(0,0)`);
    await still('overview', '.overview-compliance');
    await active.evaluate(`${layer}=''`);
  }
  await view('.overview-compliance');
  await cue(
    'Overview shows which vessels need attention, and why.\nMV Demo Beacon has a certificate that expires soon.',
    6,
  );
  const beacon = `/app/vessels/${vesselId}`;
  await clickElement(
    `[...document.querySelectorAll('.overview-compliance a')].find(e=>e.textContent.includes('MV Demo Beacon'))`,
  );
  await active.wait(
    `location.pathname.startsWith(${JSON.stringify(beacon)}) && !!document.querySelector('.vessel-tabs')`,
  );
  await settle();
  await go(`${beacon}/certificates`, '.compliance-summary[data-status]');
  await view('.compliance-summary[data-status]');
  await still('certificates', '.compliance-summary');
  await cue(
    'Each vessel has one workspace with five tabs.\nThe status is worked out from the certificate dates.',
    6,
    'One vessel workspace',
  );
  await go(`${beacon}/crew`, '.requirement-result');
  await view('.requirement-result');
  await still('crew', '.requirement-result');
  await cue(
    'Crew plans are compared with recorded qualifications.\nHere, a required one is missing for the whole plan.',
    6,
  );
  await go(`${beacon}/maintenance`, `a[href="${orderPage}"]`);
  await go(orderPage, '.maintenance-form');

  await fill('#order-title', draftTitle);
  await cue(
    'Two people edit the same maintenance order.\nEditor A changes the title but has not saved yet.',
    5,
    'Two people, one order',
  );
  await show(editorB);
  await cue('Meanwhile, Editor B changes the same order…', 1.5);
  await fill('#order-title', firstTitle);
  await button(saveLabel);
  await revisionIs(before.revision + 1);
  await view('.page-heading', 'start');
  await cue('…and saves first. The order is now a newer version.', 4);
  assert.equal((await api(orderPath, manager.accessToken)).title, firstTitle);
  const historyBefore = await api(`${orderPath}/history`, manager.accessToken);

  await show(editorA);
  await cue('Editor A still has the older version, and saves.', 2);
  await button(saveLabel);
  await active.wait(
    "!!document.querySelector('#maintenance-review-heading') && !document.querySelector('.maintenance-form fieldset').disabled",
  );
  assert.equal(
    await active.evaluate("document.querySelector('#order-title').value"),
    draftTitle,
  );
  const rejected = await api(orderPath, manager.accessToken);
  assert.equal(rejected.revision, before.revision + 1);
  assert.equal(rejected.title, firstTitle);
  assert.deepEqual(await api(`${orderPath}/history`, manager.accessToken), historyBefore);
  if (await active.evaluate("!!document.querySelector('.toast--error .toast__close')"))
    await clickElement("document.querySelector('.toast--error .toast__close')");
  await view('.maintenance-review', 'start');
  await still('conflict', '.maintenance-review');
  await cue(
    'Keelwatch stops the save, so B’s change is not lost.\nA sees both versions and keeps the unsaved draft.',
    8,
  );
  await button('Continue with reviewed values');
  await active.wait(
    "!document.querySelector('.maintenance-review') && ![...document.querySelectorAll('button')].find(b=>b.textContent==='Save maintenance changes').disabled",
  );
  await button(saveLabel);
  await revisionIs(before.revision + 2);
  await view('.page-heading', 'start');
  await cue('After the review, Editor A decides and saves again.', 4);
  const saved = await api(orderPath, manager.accessToken);
  assert.equal(saved.title, draftTitle);
  assert.equal(saved.revision, before.revision + 2);

  await go(`${beacon}/maintenance`, '.vessel-tabs');
  await go(`${beacon}/activity`, '#vessel-activity-heading');
  await view('section[aria-labelledby="vessel-activity-heading"]', 'start');
  await still('activity', '#vessel-activity-heading');
  await cue(
    'Activity records both saved changes.\nThe rejected save left nothing behind.',
    6,
    'History and read-only access',
  );
  const history = await api(`${orderPath}/history`, manager.accessToken);
  // History is paged; exactly one newer event follows the rejected save.
  assert.equal(history.items[1].id, historyBefore.items[0].id);
  const confirmed = await api(`/vessels/${vesselId}`, manager.accessToken);
  assert.ok(confirmed.activity.some((item) => item.id === history.items[0].id));

  await button('Sign out');
  await active.wait("!!document.querySelector('.identity-option__role')");
  await signIn('Auditor');
  await go(`${beacon}/maintenance`, `a[href="${orderPage}"]`);
  await go(orderPage, '.maintenance-detail');
  assert.equal(
    await active.evaluate("document.querySelectorAll('.maintenance-form').length"),
    0,
  );
  await view('.page-heading', 'start');
  await still('auditor', '.maintenance-detail');
  await cue(
    'An Auditor can read the same order but cannot change it.\nThe server enforces this, not only the page.',
    7,
  );
  const auditor = await api(
    '/access/demo/sessions',
    null,
    'POST',
    { role: 'auditor' },
    201,
  );
  await api(
    orderPath,
    auditor.accessToken,
    'PUT',
    {
      title: 'Forbidden auditor edit',
      category: saved.category,
      priority: saved.priority,
      expectedRevision: saved.revision,
    },
    403,
  );
  assert.deepEqual(await api(orderPath, manager.accessToken), saved);
  await cue(
    'Try it yourself: the public demo needs no password.\nThe code and case study are in the repository.',
    5,
  );
  await settle();
  const browserWrites = [...writes.values()].filter(
    (write) => !write.path.endsWith('/demo/sessions'),
  );
  assert.deepEqual(
    browserWrites.map((write) => write.status),
    [200, 409, 200],
    'The recorded conflict must be a real stale-write rejection.',
  );
  assert.deepEqual(runtimeErrors, []);
  assert.deepEqual(
    documentNavigations,
    [],
    'The recorded journey must retain SPA navigation without document reloads.',
  );
  const evidence = {
    applicationSource: state.source,
    preparedAt: state.preparedAt,
    postgres: state.postgres,
    browser: (await send('Browser.getVersion')).product,
    environment: 'Isolated local schema; real app/API/PostgreSQL; no simulated responses',
    preparation:
      'Existing synthetic seeds only; the second session opens the order before recording starts',
    vesselId,
    orderId,
    startingRevision: before.revision,
    finalRevision: saved.revision,
    newOrderEvents: 2,
    auditorWrite: 403,
    auditorUnchanged: true,
    browserWrites,
    runtimeErrors,
    presentation: {
      scrolls: 'Continuous eased scrolling through the real page',
      pointer: 'Recording-only visible cursor and click ring; real browser mouse events',
      highlights:
        'Recording-only outlines using product colors; underlying records unchanged',
      navigation: 'Real SPA links; no document reload during the recorded scenario',
      documentNavigations,
      actions: presentationActions,
    },
  };
  if (video) {
    await writeFile(
      resolve(directory, 'scenario-evidence.json'),
      `${JSON.stringify(evidence, null, 2)}\n`,
    );
    const result = await video.finish(evidence);
    await writeFile(
      'docs/flagship/media/product/product-player.html',
      await format(productVideoPlayer(result.chapters), {
        ...(await resolveConfig('docs/flagship/media/product/product-player.html')),
        parser: 'html',
      }),
    );
    console.log(
      JSON.stringify({
        recorded: true,
        seconds: result.durationSeconds,
        bytes: result.bytes,
        chapters: result.chapters.length,
      }),
    );
  } else {
    await writeFile(
      resolve(directory, 'rehearsal-evidence.json'),
      `${JSON.stringify(evidence, null, 2)}\n`,
    );
    console.log(
      JSON.stringify({
        rehearsal: true,
        writes: browserWrites.length,
        maintenanceRevision: saved.revision,
        auditorWrite: 403,
      }),
    );
  }
} finally {
  try {
    await video?.close();
  } finally {
    for (const request of pending.values()) {
      clearTimeout(request.timer);
      request.reject(new Error('Capture browser closed.'));
    }
    socket?.close();
    chrome.kill();
  }
}
