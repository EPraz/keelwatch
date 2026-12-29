import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { CurrentUser } from '../../access/current-user.types';
import { AuthSessionContext } from '../../auth/auth-context';
import { VesselDetailPage } from './vessel-detail-page';
import {
  VesselActivitySection,
  VesselCertificatesSection,
  VesselCrewSection,
  VesselMaintenanceSection,
  VesselSummarySection,
} from './vessel-sections';

const manager: CurrentUser = {
  id: '00000000-0000-4000-8000-000000000001',
  displayName: 'Morgan Reed',
  email: 'morgan.reed@example.test',
  roles: ['OPERATIONS_MANAGER'],
  permissions: ['fleet:read', 'fleet:write'],
};

const auditor: CurrentUser = {
  ...manager,
  id: '00000000-0000-4000-8000-000000000002',
  displayName: 'Avery Chen',
  roles: ['AUDITOR'],
  permissions: ['fleet:read'],
};

const vesselId = '10000000-0000-4000-8000-000000000001';
const detail = {
  id: vesselId,
  name: 'MV Northwind',
  registryNumber: 'KW-000001',
  status: 'ACTIVE',
  createdAt: '2026-10-02T12:00:00.000Z',
  updatedAt: '2026-10-02T13:00:00.000Z',
  activity: [
    {
      id: '20000000-0000-4000-8000-000000000001',
      action: 'VESSEL_UPDATED',
      actorDisplayName: 'Morgan Reed',
      occurredAt: '2026-10-02T13:00:00.000Z',
      changedFields: ['name'],
    },
  ],
};

const compliance = {
  asOf: '2026-10-03',
  status: 'MISSING',
  reason: 'Safety equipment certificate is missing.',
  requirements: [
    {
      certificateType: {
        code: 'SAFETY_EQUIPMENT',
        name: 'Safety equipment certificate',
        isRequired: true,
      },
      status: 'MISSING',
      reason: 'Safety equipment certificate is missing.',
      certificate: null,
    },
  ],
  certificates: [],
  certificateTypes: [
    {
      code: 'SAFETY_EQUIPMENT',
      name: 'Safety equipment certificate',
      isRequired: true,
    },
  ],
};

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === 'string') return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

function stubWorkspaceFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn((input: RequestInfo | URL) =>
      Promise.resolve(
        Response.json(requestUrl(input).endsWith('/compliance') ? compliance : detail),
      ),
    ),
  );
}

function renderDetail(user: CurrentUser, section = '') {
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
      <MemoryRouter initialEntries={[`/app/vessels/${vesselId}${section}`]}>
        <Routes>
          <Route path="/app" element={<TestShell />}>
            <Route path="vessels/:vesselId" element={<VesselDetailPage />}>
              <Route index element={<VesselSummarySection />} />
              <Route path="certificates" element={<VesselCertificatesSection />} />
              <Route path="crew" element={<VesselCrewSection />} />
              <Route path="maintenance" element={<VesselMaintenanceSection />} />
              <Route path="activity" element={<VesselActivitySection />} />
            </Route>
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthSessionContext.Provider>,
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('VesselDetailPage', () => {
  it('shows current data, activity, and an edit action to a manager', async () => {
    stubWorkspaceFetch();
    renderDetail(manager);

    expect(
      await screen.findByRole('heading', { name: 'MV Northwind' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Vessel details updated')).toBeInTheDocument();
    expect(screen.getByText('Changed: name')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Edit vessel' })).toBeInTheDocument();
    const accessibility = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(accessibility.violations).toEqual([]);
  });

  it('shows the same activity read-only to an Auditor', async () => {
    stubWorkspaceFetch();
    renderDetail(auditor, '/certificates');

    expect(
      await screen.findByRole('heading', { name: 'MV Northwind' }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { name: 'Evidence is visible, not editable.' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Read-only')).toHaveLength(2);
    expect(screen.queryByRole('link', { name: 'Edit vessel' })).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Record certificate' }),
    ).not.toBeInTheDocument();
  });

  it('opens each section at its own address and names it in the page title', async () => {
    stubWorkspaceFetch();
    renderDetail(manager);

    const tabs = await screen.findByRole('navigation', { name: 'Vessel sections' });
    expect(within(tabs).getByRole('link', { name: 'Summary' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(document.title).toBe('MV Northwind · Keelwatch');
    expect(await screen.findByRole('link', { name: 'Open certificates' })).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Record certificate' })).toBeNull();

    await userEvent.click(within(tabs).getByRole('link', { name: 'Certificates' }));
    expect(
      await screen.findByRole('button', { name: 'Record certificate' }),
    ).toBeInTheDocument();
    expect(document.title).toBe('MV Northwind – Certificates · Keelwatch');
    expect(within(tabs).getByRole('link', { name: 'Certificates' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it.each([
    ['/crew', 'Crew'],
    ['/maintenance', 'Maintenance'],
  ])('hides %s and explains a direct visit without permission', async (path, name) => {
    stubWorkspaceFetch();
    renderDetail(auditor, path);

    expect(
      await screen.findByRole('heading', {
        name: `${name} is not available for this role.`,
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Activity' })).toBeInTheDocument();
  });

  it('shows three recent changes on Summary and links to the full activity', async () => {
    const activity = Array.from({ length: 5 }, (_, index) => ({
      ...detail.activity[0]!,
      id: `activity-${index}`,
    }));
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) =>
        Promise.resolve(
          Response.json(
            requestUrl(input).endsWith('/compliance')
              ? compliance
              : { ...detail, activity },
          ),
        ),
      ),
    );
    renderDetail(auditor);

    expect(await screen.findAllByText('Vessel details updated')).toHaveLength(3);
    await userEvent.click(screen.getByRole('link', { name: 'View all activity' }));
    expect(await screen.findAllByText('Vessel details updated')).toHaveLength(5);
  });

  it('renders a stable not-found state', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json(
            { code: 'VESSEL_NOT_FOUND', message: 'The requested vessel was not found.' },
            { status: 404 },
          ),
        ),
    );
    renderDetail(auditor);

    expect(
      await screen.findByRole('heading', { name: 'Vessel not found.' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Return to Fleet' })).toBeInTheDocument();
  });

  it('keeps a persistent failure and recovers through retry', async () => {
    let detailAttempts = 0;
    const fetchMock = vi.fn((input: RequestInfo | URL) => {
      if (requestUrl(input).endsWith('/compliance')) {
        return Promise.resolve(Response.json(compliance));
      }
      detailAttempts += 1;
      return detailAttempts === 1
        ? Promise.reject(new TypeError('Network unavailable'))
        : Promise.resolve(Response.json(detail));
    });
    vi.stubGlobal('fetch', fetchMock);
    renderDetail(auditor);

    expect(
      await screen.findByRole('heading', { name: 'This vessel could not load.' }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(
      await screen.findByRole('heading', { name: 'MV Northwind' }),
    ).toBeInTheDocument();
    expect(detailAttempts).toBe(2);
  });
});
