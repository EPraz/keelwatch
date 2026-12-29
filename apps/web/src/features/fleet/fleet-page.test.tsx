import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { Outlet, MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { CurrentUser } from '../../access/current-user.types';
import { AuthSessionContext } from '../../auth/auth-context';
import { FleetPage } from './fleet-page';

const manager: CurrentUser = {
  id: '00000000-0000-4000-8000-000000000001',
  displayName: 'Morgan Reed',
  email: 'morgan.reed@example.test',
  roles: ['OPERATIONS_MANAGER'],
  permissions: ['fleet:read', 'fleet:write'],
};

const auditor: CurrentUser = {
  id: '00000000-0000-4000-8000-000000000002',
  displayName: 'Avery Chen',
  email: 'avery.chen@example.test',
  roles: ['AUDITOR'],
  permissions: ['fleet:read'],
};

function renderFleet(user: CurrentUser) {
  function TestShell() {
    return <Outlet context={{ user }} />;
  }

  return render(
    <AuthSessionContext.Provider
      value={{
        status: 'authenticated',
        mode: 'local',
        signIn: () => Promise.resolve(),
        signOut: () => Promise.resolve(),
        getAccessToken: () => Promise.resolve('local.test-token'),
      }}
    >
      <MemoryRouter initialEntries={['/app/vessels']}>
        <Routes>
          <Route path="/app" element={<TestShell />}>
            <Route path="vessels" element={<FleetPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthSessionContext.Provider>,
  );
}

function complianceResponse(items: readonly object[] = []): Response {
  return Response.json({
    asOf: '2026-10-04',
    items,
    counts: { MISSING: 0, EXPIRED: 0, EXPIRING_SOON: 0, VALID: 0 },
    totalVessels: items.length,
    page: 1,
    pageSize: 100,
    total: items.length,
    totalPages: 1,
  });
}

function stubFleet(
  vessels: (url: URL) => Promise<Response>,
  compliance: (url: URL) => Promise<Response> = () =>
    Promise.resolve(complianceResponse()),
) {
  const fetchMock = vi.fn((input: string) => {
    const url = new URL(input, 'http://localhost');
    return url.pathname.endsWith('/compliance') ? compliance(url) : vessels(url);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

const northwind = {
  id: '10000000-0000-4000-8000-000000000001',
  name: 'MV Northwind',
  registryNumber: 'KW-000001',
  status: 'ACTIVE',
  createdAt: '2026-10-02T12:00:00.000Z',
};

function pageResponse(items: readonly object[] = []): Response {
  return new Response(
    JSON.stringify({
      items,
      page: 1,
      pageSize: 20,
      total: items.length,
      totalPages: items.length ? 1 : 0,
    }),
    { status: 200, headers: { 'content-type': 'application/json' } },
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('FleetPage', () => {
  it('keeps the loaded list visible while the next page is pending', async () => {
    const vessel = northwind;
    let finish: ((response: Response) => void) | undefined;
    stubFleet((url) =>
      url.searchParams.get('page') === '1'
        ? Promise.resolve(
            Response.json({
              items: [vessel],
              page: 1,
              pageSize: 20,
              total: 21,
              totalPages: 2,
            }),
          )
        : new Promise<Response>((resolve) => {
            finish = resolve;
          }),
    );
    renderFleet(auditor);
    await screen.findAllByText('MV Northwind');
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await waitFor(() => expect(finish).toBeDefined());
    expect(screen.queryAllByText('MV Northwind')).not.toHaveLength(0);
    expect(screen.queryByLabelText('Loading vessels')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    finish!(
      Response.json({
        items: [{ ...vessel, name: 'MV Southwind' }],
        page: 2,
        pageSize: 20,
        total: 21,
        totalPages: 2,
      }),
    );
    await screen.findAllByText('MV Southwind');
    expect(screen.queryAllByText('MV Northwind')).toHaveLength(0);
  });

  it('gives a manager an actionable and accessible empty state', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(pageResponse()));
    renderFleet(manager);

    expect(
      await screen.findByRole('heading', { name: 'No vessels registered yet.' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Register vessel' })).not.toHaveLength(0);
    const accessibility = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(accessibility.violations).toEqual([]);
  });

  it('lists vessels for an Auditor without offering a write action', async () => {
    stubFleet(() => Promise.resolve(pageResponse([northwind])));
    renderFleet(auditor);

    expect(
      await screen.findByRole('heading', { name: '1 vessel registered' }),
    ).toBeInTheDocument();
    expect(await screen.findAllByText('MV Northwind')).not.toHaveLength(0);
    expect(
      screen.queryByRole('link', { name: 'Register vessel' }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Read-only')).toBeInTheDocument();
  });

  it('shows certificate status and next expiry for the vessels on the page', async () => {
    const archived = {
      ...northwind,
      id: '10000000-0000-4000-8000-000000000002',
      name: 'MV Southwind',
      registryNumber: 'KW-000002',
      status: 'ARCHIVED',
    };
    const fetchMock = stubFleet(
      () => Promise.resolve(pageResponse([northwind, archived])),
      () =>
        Promise.resolve(
          complianceResponse([
            {
              vessel: northwind,
              status: 'EXPIRING_SOON',
              reason: 'Synthetic reason.',
              nextExpiryOn: '2026-10-20',
            },
          ]),
        ),
    );
    renderFleet(auditor);

    const row = (await screen.findByText('Oct 20, 2026', { selector: 'td' })).closest(
      'tr',
    )!;
    expect(row).toHaveTextContent('MV Northwind');
    expect(row).toHaveTextContent('Expiring soon');
    expect(screen.getByRole('row', { name: /MV Southwind/u })).toHaveTextContent(
      'Not checked',
    );
    const query = fetchMock.mock.calls
      .map(([input]) => new URL(input, 'http://localhost'))
      .find((url) => url.pathname.endsWith('/compliance'));
    expect(query?.searchParams.get('vesselIds')).toBe(`${northwind.id},${archived.id}`);
    const accessibility = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
    });
    expect(accessibility.violations).toEqual([]);
  });

  it('keeps the vessel list when certificate status fails and retries only that', async () => {
    let attempts = 0;
    const fetchMock = stubFleet(
      () => Promise.resolve(pageResponse([northwind])),
      () => {
        attempts += 1;
        return Promise.resolve(
          attempts === 1
            ? Response.json(
                { code: 'REQUEST_FAILED', message: 'Synthetic failure.' },
                { status: 503 },
              )
            : complianceResponse([
                {
                  vessel: northwind,
                  status: 'MISSING',
                  reason: 'Synthetic reason.',
                  nextExpiryOn: null,
                },
              ]),
        );
      },
    );
    renderFleet(auditor);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Retry certificate status' }),
    );
    expect(await screen.findAllByText('No certificate')).not.toHaveLength(0);
    expect(screen.queryAllByText('MV Northwind')).not.toHaveLength(0);
    expect(
      fetchMock.mock.calls.filter(([input]) => input.includes('/vessels?')),
    ).toHaveLength(1);
  });

  it('searches from the first page and offers a way back when nothing matches', async () => {
    const fetchMock = stubFleet((url) =>
      Promise.resolve(pageResponse(url.searchParams.has('search') ? [] : [northwind])),
    );
    renderFleet(auditor);
    await screen.findAllByText('MV Northwind');

    await userEvent.type(screen.getByLabelText('Search vessel'), ' southwind {Enter}');
    expect(
      await screen.findByRole('heading', { name: 'No vessels match “southwind”.' }),
    ).toBeInTheDocument();
    const searched = new URL(fetchMock.mock.lastCall![0], 'http://localhost');
    expect(Object.fromEntries(searched.searchParams)).toEqual({
      page: '1',
      search: 'southwind',
    });

    await userEvent.click(screen.getByRole('button', { name: 'Show all vessels' }));
    expect(
      await screen.findByRole('heading', { name: '1 vessel registered' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Search vessel')).toHaveValue('');
  });

  it('keeps a persistent error in place and retries without losing the page', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Network unavailable'))
      .mockResolvedValueOnce(pageResponse());
    vi.stubGlobal('fetch', fetchMock);
    renderFleet(manager);

    expect(
      await screen.findByRole('heading', { name: 'The Fleet register could not load.' }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(
      await screen.findByRole('heading', { name: 'No vessels registered yet.' }),
    ).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  });
});
