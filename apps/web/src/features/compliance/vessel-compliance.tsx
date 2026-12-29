import { CertificateForm } from './certificate-form';
import { CertificateHistory } from './certificate-history';
import { ComplianceSummary } from './compliance-summary';
import {
  ComplianceWorkspaceFailure,
  ComplianceWorkspaceLoading,
} from './compliance-workspace-states';
import type { ComplianceWorkspace } from './compliance.types';
import { useComplianceWorkspace } from './use-compliance-workspace';

export function VesselCompliance({
  vesselId,
  canWrite,
  onCertificateCreated,
}: {
  readonly vesselId: string;
  readonly canWrite: boolean;
  readonly onCertificateCreated: () => void;
}) {
  const state = useComplianceWorkspace(vesselId);
  if (state.status === 'loading')
    return <ComplianceWorkspaceLoading canWrite={canWrite} />;
  if (state.status === 'error')
    return <ComplianceWorkspaceFailure {...state} onRetry={state.retry} />;

  const workspace = state.workspace;
  const replaceWorkspace = (next: ComplianceWorkspace) => {
    state.replace(next);
    onCertificateCreated();
  };
  return (
    <section className="compliance-workspace" aria-labelledby="compliance-heading">
      <ComplianceSummary workspace={workspace} />
      <p className="compliance-notice compliance-notice--demo">
        File uploads and downloads are disabled in this portfolio demo to prevent
        untrusted file sharing. Certificate records, dates and history remain available.
      </p>
      <div className="compliance-body">
        {canWrite ? (
          <section
            className="certificate-entry"
            aria-labelledby="certificate-entry-heading"
          >
            <p className="eyebrow">Add evidence</p>
            <h3 id="certificate-entry-heading">Record a certificate</h3>
            <p>Each reference must be unique for this vessel and certificate type.</p>
            <CertificateForm
              vesselId={vesselId}
              certificateTypes={workspace.certificateTypes}
              onSaved={replaceWorkspace}
            />
          </section>
        ) : (
          <section
            className="certificate-entry certificate-entry--readonly"
            aria-labelledby="certificate-readonly-heading"
          >
            <p className="eyebrow">Read-only</p>
            <h3 id="certificate-readonly-heading">Evidence is visible, not editable.</h3>
            <p>
              You can review the current status and the full certificate history. Your
              role cannot change certificates.
            </p>
          </section>
        )}
        <CertificateHistory
          vesselId={vesselId}
          certificates={workspace.certificates}
          certificateTypes={workspace.certificateTypes}
          canWrite={canWrite}
          onChanged={replaceWorkspace}
        />
      </div>
    </section>
  );
}
