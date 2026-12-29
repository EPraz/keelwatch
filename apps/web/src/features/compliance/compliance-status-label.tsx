import type { ComplianceStatus } from './compliance.types';

const STATUS_LABELS: Readonly<Record<ComplianceStatus, string>> = {
  MISSING: 'Missing',
  EXPIRED: 'Expired',
  EXPIRING_SOON: 'Expiring soon',
  VALID: 'Valid',
};

export function ComplianceStatusLabel({ status }: { readonly status: ComplianceStatus }) {
  return (
    <span className="compliance-status" data-status={status}>
      {STATUS_LABELS[status]}
    </span>
  );
}
