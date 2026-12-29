import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { AuthSessionContext } from '../../auth/auth-context';
import { MaintenanceForm } from './maintenance-form';
import type { MaintenanceOrder } from './maintenance.types';

const report = 'The deck pump has a small leak. Repair it by 5 May 2027.';
const suggestion = {
  title: 'Repair leaking deck pump',
  category: 'CORRECTIVE',
  priority: 'HIGH',
  targetDate: '2027-05-05',
};
const order: MaintenanceOrder = {
  id: 'order',
  vesselId: 'vessel',
  title: 'Inspect pump',
  category: 'INSPECTION',
  priority: 'NORMAL',
  status: 'OPEN',
  reasonCode: null,
  revision: 1,
  assignee: null,
  targetDate: null,
  createdAt: '2026-10-09T12:00:00Z',
  updatedAt: '2026-10-09T12:00:00Z',
};
const session = {
  status: 'authenticated' as const,
  mode: 'local' as const,
  getAccessToken: () => Promise.resolve('local.operations-manager'),
  signIn: () => Promise.resolve(),
  signOut: () => Promise.resolve(),
};

function show({
  availability = () => Promise.resolve(Response.json({ enabled: true })),
  suggest = () => Promise.resolve(Response.json({ suggestion })),
  initial,
}: {
  availability?: () => Promise<Response>;
  suggest?: () => Promise<Response>;
  initial?: MaintenanceOrder;
} = {}) {
  const fetchMock = vi.fn((url: string, options: RequestInit) => {
    if (url.endsWith('/suggestions'))
      return options.method === 'POST' ? suggest() : availability();
    if (url.includes('/assignees'))
      return Promise.resolve(Response.json({ items: [], totalPages: 0 }));
    return Promise.resolve(Response.json(order, { status: 201 }));
  });
  vi.stubGlobal('fetch', fetchMock);
  const onSaved = vi.fn();
  const view = render(
    <AuthSessionContext.Provider value={session}>
      <MemoryRouter>
        <main>
          <h1>Synthetic vessel</h1>
          <h2>Maintenance orders</h2>
          <MaintenanceForm vesselId="vessel" initial={initial} onSaved={onSaved} />
        </main>
      </MemoryRouter>
    </AuthSessionContext.Provider>,
  );
  const posts = (suffix: string) =>
    fetchMock.mock.calls.filter(
      ([url, options]) => options.method === 'POST' && url.endsWith(suffix),
    );
  return { ...view, fetchMock, onSaved, posts };
}
const box = () => screen.findByLabelText('Describe the problem');
const describeProblem = async (text: string) => {
  await userEvent.click(await box());
  await userEvent.paste(text);
};
const ask = () => userEvent.click(screen.getByRole('button', { name: 'Suggest order' }));

afterEach(() => vi.unstubAllGlobals());

it('previews a suggestion, fills the form only on request and never saves by itself', async () => {
  const { posts, onSaved } = show();
  await describeProblem(`  ${report}  `);
  await ask();
  const preview = await screen.findByRole('region', { name: 'Suggested order' });
  expect(preview).toHaveTextContent('Repair leaking deck pump');
  expect(preview).toHaveTextContent('May 5, 2027');
  expect(screen.getByLabelText('Order title')).toHaveValue('');
  expect(JSON.parse(posts('/suggestions')[0]?.[1].body as string)).toEqual({ report });

  await userEvent.click(within(preview).getByRole('button', { name: 'Use suggestion' }));
  expect(screen.getByLabelText('Order title')).toHaveValue('Repair leaking deck pump');
  expect(screen.getByLabelText('Order title')).toHaveFocus();
  expect(screen.getByLabelText('Category')).toHaveValue('CORRECTIVE');
  expect(screen.getByLabelText('Priority')).toHaveValue('HIGH');
  expect(screen.getByLabelText('Target date')).toHaveValue('2027-05-05');
  expect(screen.getByText(/Check every field/u)).toBeInTheDocument();
  expect(preview).not.toBeInTheDocument();
  expect(posts('/maintenance-orders')).toHaveLength(0);

  await userEvent.type(screen.getByLabelText('Order title'), ' today');
  await userEvent.click(screen.getByRole('button', { name: 'Create maintenance order' }));
  await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
  expect(JSON.parse(posts('/maintenance-orders')[0]?.[1].body as string)).toEqual({
    ...suggestion,
    title: 'Repair leaking deck pump today',
    assigneeId: null,
  });
});

it('keeps a date the person entered when the report states none', async () => {
  show({
    suggest: () =>
      Promise.resolve(Response.json({ suggestion: { ...suggestion, targetDate: null } })),
  });
  await describeProblem(report);
  await userEvent.type(screen.getByLabelText('Target date'), '2027-06-01');
  await ask();
  await screen.findByText('None stated; the date in the form will not change.');
  await userEvent.click(screen.getByRole('button', { name: 'Use suggestion' }));
  expect(screen.getByLabelText('Target date')).toHaveValue('2027-06-01');
});

it('discards a suggestion without changing the form', async () => {
  show();
  await describeProblem(report);
  await userEvent.type(screen.getByLabelText('Order title'), 'My own title');
  await ask();
  await userEvent.click(await screen.findByRole('button', { name: 'Discard' }));
  expect(screen.queryByRole('region', { name: 'Suggested order' })).toBeNull();
  expect(screen.getByLabelText('Order title')).toHaveValue('My own title');
  expect(await box()).toHaveValue(report);
  expect(await box()).toHaveFocus();
});

it('checks a short text next to its field without sending it', async () => {
  const { posts } = show();
  await describeProblem(' abc ');
  await ask();
  expect(await box()).toHaveAccessibleDescription(/Use 5–1000 characters/u);
  expect(await box()).toBeInvalid();
  expect(posts('/suggestions')).toHaveLength(0);
  await describeProblem('def');
  expect(await box()).toBeValid();
});

it('says so when the text describes no maintenance work', async () => {
  show({ suggest: () => Promise.resolve(Response.json({ suggestion: null })) });
  await describeProblem('What time is lunch?');
  await ask();
  expect(await screen.findByRole('alert')).toHaveTextContent('No maintenance work found');
  expect(await box()).toHaveValue('What time is lunch?');
});

it.each([
  [
    () =>
      Promise.resolve(
        Response.json(
          { code: 'MAINTENANCE_SUGGESTION_UNAVAILABLE', message: 'Not available now.' },
          { status: 503 },
        ),
      ),
    'Not available now.',
  ],
  [() => Promise.reject(new Error('offline')), 'could not be reached'],
])('keeps the text and the normal form after a failure: %#', async (suggest, message) => {
  const { onSaved, posts } = show({ suggest });
  await describeProblem(report);
  await userEvent.type(screen.getByLabelText('Order title'), 'Inspect pump');
  await ask();
  await screen.findByText(new RegExp(message, 'u'));
  await userEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
  await ask();
  await screen.findByText(new RegExp(message, 'u'));
  expect(posts('/suggestions')).toHaveLength(2);
  expect(await box()).toHaveValue(report);
  await userEvent.click(screen.getByRole('button', { name: 'Create maintenance order' }));
  await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
});

it('leaves the normal form usable while a slow suggestion is pending', async () => {
  const { onSaved, posts, unmount } = show({ suggest: () => new Promise(() => {}) });
  await describeProblem(report);
  await ask();
  const button = screen.getByRole('button', { name: 'Drafting suggestion…' });
  expect(button).toHaveAttribute('aria-disabled', 'true');
  expect(button).toHaveFocus();
  await userEvent.click(button);
  expect(posts('/suggestions')).toHaveLength(1);
  await userEvent.type(screen.getByLabelText('Order title'), 'Inspect pump');
  await userEvent.click(screen.getByRole('button', { name: 'Create maintenance order' }));
  await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
  unmount();
  expect(posts('/suggestions')[0]?.[1].signal?.aborted).toBe(true);
});

it.each([
  ['disabled', () => Promise.resolve(Response.json({ enabled: false }))],
  ['unavailable', () => Promise.resolve(Response.json({}, { status: 503 }))],
  ['still loading', () => new Promise<Response>(() => {})],
])('shows only the normal form when suggestions are %s', async (_label, availability) => {
  const { fetchMock } = show({ availability });
  await waitFor(() =>
    expect(fetchMock.mock.calls.some(([url]) => url.endsWith('/suggestions'))).toBe(true),
  );
  await userEvent.type(screen.getByLabelText('Order title'), 'Inspect pump');
  expect(screen.queryByLabelText('Describe the problem')).toBeNull();
  expect(screen.queryByRole('alert')).toBeNull();
});

it('is not offered when editing an order', async () => {
  const { fetchMock } = show({ initial: order });
  await waitFor(() => expect(fetchMock).toHaveBeenCalled());
  expect(fetchMock.mock.calls.some(([url]) => url.endsWith('/suggestions'))).toBe(false);
});

it('has no accessibility violations with a suggestion on screen', async () => {
  show();
  await describeProblem(report);
  await ask();
  await screen.findByRole('region', { name: 'Suggested order' });
  const result = await axe.run(document.body, {
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(result.violations).toEqual([]);
});
