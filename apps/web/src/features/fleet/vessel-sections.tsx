import { Link } from 'react-router-dom';
import { VesselCompliance } from '../compliance/vessel-compliance';
import { VesselComplianceSummary } from '../compliance/vessel-compliance-summary';
import { VesselAssignments } from '../crew/vessel-assignments';
import { VesselMaintenance } from '../maintenance/vessel-maintenance';
import { VesselActivityPanel } from './vessel-activity';
import { VesselFacts } from './vessel-facts';
import { useVesselWorkspace } from './vessel-workspace-context';

const RECENT_ACTIVITY = 3;

export function VesselSummarySection() {
  const { vessel } = useVesselWorkspace();
  return (
    <>
      <VesselComplianceSummary vesselId={vessel.id} />
      <div className="vessel-detail-grid">
        <VesselFacts vessel={vessel} />
        <VesselActivityPanel
          heading="Recent activity"
          activities={vessel.activity.slice(0, RECENT_ACTIVITY)}
        >
          {vessel.activity.length > RECENT_ACTIVITY ? (
            <Link to={`/app/vessels/${vessel.id}/activity`}>View all activity</Link>
          ) : null}
        </VesselActivityPanel>
      </div>
    </>
  );
}

export function VesselCertificatesSection() {
  const { user, vessel, refresh } = useVesselWorkspace();
  return (
    <VesselCompliance
      vesselId={vessel.id}
      canWrite={user.permissions.includes('fleet:write')}
      onCertificateCreated={refresh}
    />
  );
}

export function VesselCrewSection() {
  const { user, vessel, onSaved } = useVesselWorkspace();
  if (!user.permissions.includes('crew:read')) return <SectionDenied name="Crew" />;
  return (
    <>
      <p className="vessel-section-action">
        <Link className="button button--secondary" to="/app/crew">
          Open crew profiles
        </Link>
      </p>
      <VesselAssignments
        key={vessel.id}
        vesselId={vessel.id}
        canWrite={user.permissions.includes('crew:write')}
        onSaved={onSaved}
      />
    </>
  );
}

export function VesselMaintenanceSection() {
  const { user, vessel, onSaved } = useVesselWorkspace();
  if (!user.permissions.includes('maintenance:read'))
    return <SectionDenied name="Maintenance" />;
  return (
    <div className="vessel-section">
      <VesselMaintenance
        key={`${user.id}:${vessel.id}`}
        vesselId={vessel.id}
        vesselStatus={vessel.status}
        canWrite={user.permissions.includes('maintenance:write')}
        onSaved={onSaved}
      />
    </div>
  );
}

export function VesselActivitySection() {
  const { vessel } = useVesselWorkspace();
  return (
    <div className="vessel-section">
      <VesselActivityPanel heading="Activity" activities={vessel.activity} />
    </div>
  );
}

function SectionDenied({ name }: { readonly name: string }) {
  return (
    <section
      className="fleet-state fleet-state--forbidden"
      aria-labelledby="section-denied-heading"
    >
      <h2 id="section-denied-heading">{name} is not available for this role.</h2>
      <p>The other vessel sections remain available.</p>
    </section>
  );
}
