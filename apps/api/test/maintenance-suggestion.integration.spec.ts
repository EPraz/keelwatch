import { Logger, type INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { randomBytes } from 'node:crypto';
import type { Server } from 'node:http';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { validateEnvironment } from '../src/config/environment';
import { VESSEL_REPOSITORY } from '../src/fleet/ports/vessel.repository';
import {
  MAINTENANCE_DRAFTER,
  MaintenanceDraftUnavailableError,
} from '../src/maintenance/ports/maintenance-drafter';

const ACTIVE_VESSEL = '10000000-0000-4000-8000-000000000001';
const ARCHIVED_VESSEL = '10000000-0000-4000-8000-000000000002';
const MISSING_VESSEL = '10000000-0000-4000-8000-000000000003';
const report = 'The deck pump has a small leak. Repair it by 5 May 2027.';
const suggestion = {
  title: 'Repair leaking deck pump',
  category: 'CORRECTIVE',
  priority: 'NORMAL',
  targetDate: '2027-05-05',
};

// Only vessel lookup and the AI provider are replaced. No database is connected, so
// any attempt by the endpoint to save something would fail these tests.
describe('Maintenance suggestion over HTTP', () => {
  let app: INestApplication;
  let server: Server;
  const draft = vi.fn<(text: string) => Promise<unknown>>();

  async function boot(overrides: Record<string, unknown> = {}) {
    const environment = {
      NODE_ENV: 'test',
      AUTH_MODE: 'local',
      ACCESS_STORE: 'memory',
      WEB_ORIGIN: 'http://localhost:5173',
      AI_SUGGESTIONS_ENABLED: 'true',
      ANTHROPIC_API_KEY: 'synthetic-test-key',
      ...overrides,
    };
    const [{ AppModule }, { configureApplication }] = await Promise.all([
      import('../src/app.module'),
      import('../src/configure-application'),
    ]);
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(ConfigService)
      .useValue(new ConfigService(validateEnvironment(environment)))
      .overrideProvider(VESSEL_REPOSITORY)
      .useValue({
        findById: (id: string) =>
          Promise.resolve(
            id === MISSING_VESSEL
              ? null
              : { id, status: id === ARCHIVED_VESSEL ? 'ARCHIVED' : 'ACTIVE' },
          ),
      })
      .overrideProvider(MAINTENANCE_DRAFTER)
      .useValue({ draft })
      .compile();
    app = module.createNestApplication();
    configureApplication(app);
    await app.init();
    server = app.getHttpServer() as Server;
  }

  function suggest(
    body: object = { report },
    token: string | null = 'local.operations-manager',
    vesselId = ACTIVE_VESSEL,
  ) {
    const call = request(server).post(
      `/api/v1/vessels/${vesselId}/maintenance-orders/suggestions`,
    );
    if (token) call.set('Authorization', `Bearer ${token}`);
    return call.send(body);
  }

  afterEach(async () => {
    draft.mockReset();
    vi.useRealTimers();
    vi.restoreAllMocks();
    await app?.close();
  });

  it('returns an unsaved draft for a person to review', async () => {
    await boot();
    draft.mockResolvedValue({ suggestion });
    const response = await suggest({ report: `  ${report}  ` }).expect(200);
    expect(response.body).toEqual({ suggestion });
    expect(draft).toHaveBeenCalledExactlyOnceWith(report);
  });

  it('returns no suggestion when the report asks for no maintenance work', async () => {
    await boot();
    draft.mockResolvedValue({ suggestion: null });
    expect((await suggest().expect(200)).body).toEqual({ suggestion: null });
  });

  it.each([
    [null, 401],
    ['local.inactive', 403],
    ['local.auditor', 403],
  ])('denies %s without contacting the provider', async (token, status) => {
    await boot();
    await suggest({ report }, token).expect(status);
    expect(draft).not.toHaveBeenCalled();
  });

  it.each([
    {},
    { report: '    ' },
    { report: 'abcd' },
    { report: 'x'.repeat(1001) },
    { report: 42 },
    { report, assigneeId: ACTIVE_VESSEL },
  ])('rejects invalid input without contacting the provider: %#', async (body) => {
    await boot();
    const response = await suggest(body).expect(400);
    expect(response.body).toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(draft).not.toHaveBeenCalled();
  });

  it.each([
    [MISSING_VESSEL, 404, 'VESSEL_NOT_FOUND'],
    [ARCHIVED_VESSEL, 409, 'VESSEL_ARCHIVED'],
  ])('spends no credit on vessel %s', async (vesselId, status, code) => {
    await boot();
    const response = await suggest({ report }, undefined, vesselId).expect(status);
    expect(response.body).toMatchObject({ code });
    expect(draft).not.toHaveBeenCalled();
  });

  it.each([
    ['nothing', undefined],
    ['text', 'Repair the pump'],
    ['an unknown category', { suggestion: { ...suggestion, category: 'URGENT' } }],
    ['an unknown priority', { suggestion: { ...suggestion, priority: 'CRITICAL' } }],
    ['a short title', { suggestion: { ...suggestion, title: ' x ' } }],
    ['a long title', { suggestion: { ...suggestion, title: 'x'.repeat(121) } }],
    ['an impossible date', { suggestion: { ...suggestion, targetDate: '2027-02-29' } }],
    ['a responsible user', { suggestion: { ...suggestion, assigneeId: 'captain' } }],
  ])('rejects %s from the provider', async (_label, output) => {
    await boot();
    draft.mockResolvedValue(output);
    const response = await suggest().expect(503);
    expect(response.body).toMatchObject({
      code: 'MAINTENANCE_SUGGESTION_UNAVAILABLE',
      message: 'A suggestion is not available now. Complete the form yourself.',
    });
  });

  it('drops a date whose year the report never states', async () => {
    await boot();
    draft.mockResolvedValue({ suggestion });
    const response = await suggest({ report: 'Repair the deck pump by 5 May.' });
    expect(response.body).toEqual({ suggestion: { ...suggestion, targetDate: null } });
  });

  it('hides provider details and never logs the report', async () => {
    await boot();
    const output: string[] = [];
    for (const level of ['log', 'warn', 'error'] as const)
      vi.spyOn(Logger.prototype, level).mockImplementation((message: unknown) => {
        output.push(String(message));
      });
    draft.mockRejectedValue(new MaintenanceDraftUnavailableError('provider_401'));
    const response = await suggest().expect(503);
    expect(JSON.stringify(response.body)).not.toContain('provider_401');
    expect(output.join('')).toContain('provider_401');
    expect(output.join('')).not.toContain('deck pump');
  });

  it.each([
    ['true', true],
    ['false', false],
  ])('tells an editor whether suggestions are available: %s', async (flag, enabled) => {
    await boot({ AI_SUGGESTIONS_ENABLED: flag, AI_SUGGESTION_LIMIT: '1' });
    const path = `/api/v1/vessels/${ACTIVE_VESSEL}/maintenance-orders/suggestions`;
    const read = (token: string) =>
      request(server).get(path).set('Authorization', `Bearer ${token}`);
    expect((await read('local.operations-manager').expect(200)).body).toEqual({
      enabled,
    });
    await read('local.operations-manager').expect(200);
    await read('local.auditor').expect(403);
    expect(draft).not.toHaveBeenCalled();
  });

  it('is off by default', async () => {
    await boot({ AI_SUGGESTIONS_ENABLED: undefined, ANTHROPIC_API_KEY: undefined });
    const response = await suggest().expect(503);
    expect(response.body).toMatchObject({ code: 'MAINTENANCE_SUGGESTIONS_DISABLED' });
    expect(draft).not.toHaveBeenCalled();
  });

  it('limits every account together and opens again after the window', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    await boot({ AI_SUGGESTION_LIMIT: '1', AI_SUGGESTION_WINDOW_SECONDS: '60' });
    draft.mockResolvedValue({ suggestion });
    await suggest({ report }, 'local.auditor').expect(403);
    await suggest().expect(200);
    const limited = await suggest().expect(429);
    expect(limited.headers['retry-after']).toBe('60');
    expect(limited.body).toMatchObject({ code: 'MAINTENANCE_SUGGESTION_LIMITED' });
    expect(draft).toHaveBeenCalledOnce();
    vi.setSystemTime(Date.now() + 60_000);
    await suggest().expect(200);
  });

  it('does not use the public demo write quota', async () => {
    await boot({
      DEMO_ACCESS_ENABLED: 'true',
      DEMO_SESSION_SECRET: randomBytes(32).toString('base64url'),
      DEMO_WRITE_LIMIT: '1',
    });
    draft.mockResolvedValue({ suggestion });
    const session = await request(server)
      .post('/api/v1/access/demo/sessions')
      .send({ role: 'manager' })
      .expect(201);
    const { accessToken } = session.body as { accessToken: string };
    await suggest({ report }, accessToken).expect(200);
    await suggest({ report }, accessToken).expect(200);
  });
});
