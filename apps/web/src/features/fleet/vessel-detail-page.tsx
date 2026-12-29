import { Toast } from '../../app/toast';
import { useState } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import { useAppShell } from '../../app/app-shell-context';
import { usePageTitle } from '../../app/use-page-title';
import { useVesselDetail } from './use-vessel-detail';
import { VesselDetailFailure, VesselDetailLoading } from './vessel-detail-states';
import { VesselTabs } from './vessel-tabs';
import type { VesselWorkspaceContextValue } from './vessel-workspace-context';

const SECTION_TITLES: Readonly<Record<string, string>> = {
  certificates: 'Certificates',
  crew: 'Crew',
  maintenance: 'Maintenance',
  activity: 'Activity',
};

function updatedRegistryFromState(state: unknown): string | null {
  if (
    typeof state === 'object' &&
    state !== null &&
    'updatedRegistryNumber' in state &&
    typeof state.updatedRegistryNumber === 'string'
  ) {
    return state.updatedRegistryNumber;
  }
  return null;
}

export function VesselDetailPage() {
  const { vesselId = '' } = useParams();
  const { user } = useAppShell();
  const location = useLocation();
  const detail = useVesselDetail(vesselId);
  const [planNotice, setPlanNotice] = useState<{
    vesselId: string;
    message: string;
  } | null>(null);
  const updatedRegistryNumber = updatedRegistryFromState(location.state);
  const section = SECTION_TITLES[location.pathname.split('/')[4] ?? ''];
  const vesselName = detail.status === 'success' ? detail.vessel.name : 'Vessel';
  usePageTitle(section ? `${vesselName} – ${section}` : vesselName);
  const canEdit = user.permissions.includes('fleet:write');

  if (detail.status === 'loading') return <VesselDetailLoading />;
  if (detail.status === 'error') {
    return (
      <VesselDetailFailure
        confirmedWrite={
          planNotice?.vesselId === vesselId ? planNotice.message : undefined
        }
        httpStatus={detail.httpStatus}
        error={detail.error}
        correlationId={detail.correlationId}
        onRetry={detail.retry}
      />
    );
  }

  const vessel = detail.vessel;
  const workspace: VesselWorkspaceContextValue = {
    user,
    vessel,
    refresh: detail.refresh,
    onSaved: (message) => {
      setPlanNotice({ vesselId, message });
      detail.refresh();
    },
  };
  return (
    <>
      <header className="page-heading page-heading--fleet vessel-detail-heading">
        <div>
          <p className="eyebrow">Fleet / vessel workspace</p>
          <h1>{vessel.name}</h1>
          <p className="vessel-detail-heading__registry">{vessel.registryNumber}</p>
        </div>
        {canEdit ? (
          <Link className="button button--primary" to={`/app/vessels/${vessel.id}/edit`}>
            Edit vessel
          </Link>
        ) : (
          <p className="page-heading__meta">Read-only</p>
        )}
      </header>

      {updatedRegistryNumber ? (
        <Toast role="status" tabIndex={-1}>
          <p>
            <strong>Vessel updated.</strong> {updatedRegistryNumber} now reflects the
            saved details.
          </p>
        </Toast>
      ) : null}

      {detail.refreshError ? (
        <Toast role="alert">
          <p>
            {detail.refreshError} Activity may be outdated; confirmed writes are saved.
          </p>
          <button className="button button--secondary" onClick={detail.refresh}>
            Retry Activity
          </button>
        </Toast>
      ) : null}

      <VesselTabs vesselId={vessel.id} permissions={user.permissions} />
      <Outlet context={workspace} />
    </>
  );
}
