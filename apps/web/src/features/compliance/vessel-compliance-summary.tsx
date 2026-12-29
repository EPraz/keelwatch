import { Link } from 'react-router-dom';
import { ComplianceSummary } from './compliance-summary';
import {
  ComplianceWorkspaceFailure,
  ComplianceWorkspaceLoading,
} from './compliance-workspace-states';
import { useComplianceWorkspace } from './use-compliance-workspace';

export function VesselComplianceSummary({ vesselId }: { readonly vesselId: string }) {
  const state = useComplianceWorkspace(vesselId);
  if (state.status === 'loading') return <ComplianceWorkspaceLoading summaryOnly />;
  if (state.status === 'error')
    return <ComplianceWorkspaceFailure {...state} onRetry={state.retry} />;
  return (
    <section
      className="compliance-workspace compliance-workspace--summary"
      aria-labelledby="compliance-heading"
    >
      <ComplianceSummary workspace={state.workspace}>
        <Link to={`/app/vessels/${vesselId}/certificates`}>Open certificates</Link>
      </ComplianceSummary>
    </section>
  );
}
