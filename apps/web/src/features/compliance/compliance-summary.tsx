import type { ReactNode } from 'react';
import { formattedDate, withReadableDates } from '../../app/format-date';
import type { ComplianceStatus, ComplianceWorkspace } from './compliance.types';

const STATUS_LABELS: Readonly<Record<ComplianceStatus, string>> = {
  MISSING: 'Evidence missing',
  EXPIRED: 'Expired',
  EXPIRING_SOON: 'Expiring soon',
  VALID: 'Valid',
};

export function ComplianceSummary({
  workspace,
  children,
}: {
  readonly workspace: ComplianceWorkspace;
  readonly children?: ReactNode;
}) {
  return (
    <div className="compliance-summary" data-status={workspace.status}>
      <div className="compliance-summary__marker" aria-hidden="true">
        {workspace.status === 'VALID' ? '✓' : '!'}
      </div>
      <div>
        <p className="eyebrow">Certificate status</p>
        <h2 id="compliance-heading">{STATUS_LABELS[workspace.status]}</h2>
        <p>{withReadableDates(workspace.reason)}</p>
        <p className="compliance-summary__date">
          Checked {formattedDate(workspace.asOf)} (UTC)
        </p>
        {children}
      </div>
      <span className="compliance-status">{workspace.status.replace('_', ' ')}</span>
    </div>
  );
}
