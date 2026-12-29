import { usePageTitle } from '../../app/use-page-title';
import { Link, useParams } from 'react-router-dom';
import { useAppShell } from '../../app/app-shell-context';
import { useVesselDetail } from './use-vessel-detail';
import { VesselEditForm } from './vessel-create-form';
import { VesselDetailFailure, VesselDetailLoading } from './vessel-detail-states';

function AuthorizedVesselEditPage({ vesselId }: { readonly vesselId: string }) {
  const detail = useVesselDetail(vesselId);
  if (detail.status === 'loading') return <VesselDetailLoading />;
  if (detail.status === 'error') {
    return (
      <VesselDetailFailure
        httpStatus={detail.httpStatus}
        error={detail.error}
        correlationId={detail.correlationId}
        onRetry={detail.retry}
      />
    );
  }

  return (
    <>
      <header className="page-heading page-heading--form">
        <div>
          <p className="eyebrow">Fleet / edit record</p>
          <h1>Edit vessel</h1>
        </div>
      </header>
      <section className="form-layout" aria-labelledby="vessel-edit-heading">
        <div className="form-layout__intro">
          <span className="form-layout__number" aria-hidden="true">
            03
          </span>
          <h2 id="vessel-edit-heading">Name and registry number</h2>
          <p>Every saved change also appears in the vessel’s activity.</p>
        </div>
        <VesselEditForm vessel={detail.vessel} />
      </section>
    </>
  );
}

export function VesselEditPage() {
  const { vesselId = '' } = useParams();
  const { user } = useAppShell();
  usePageTitle('Edit vessel');
  if (!user.permissions.includes('fleet:write')) {
    return (
      <section
        className="fleet-state fleet-state--forbidden"
        aria-labelledby="fleet-edit-heading"
      >
        <p className="eyebrow">Read-only</p>
        <h1 id="fleet-edit-heading">This role cannot edit vessels.</h1>
        <p>
          Auditors can review vessel details and activity, but only roles with Fleet write
          permission can change them.
        </p>
        <Link className="button button--secondary" to={`/app/vessels/${vesselId}`}>
          Return to vessel
        </Link>
      </section>
    );
  }

  return <AuthorizedVesselEditPage vesselId={vesselId} />;
}
