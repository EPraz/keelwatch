import { Link } from 'react-router-dom';
import { ReadFailure } from '../../app/read-failure';

export function ComplianceWorkspaceLoading({
  summaryOnly = false,
  canWrite = false,
}: {
  readonly summaryOnly?: boolean;
  readonly canWrite?: boolean;
}) {
  return (
    <section
      className="compliance-workspace"
      aria-label="Loading compliance status"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="visually-hidden">Loading compliance status…</span>
      <div className="compliance-summary" aria-hidden="true">
        <div className="compliance-summary__marker skeleton" />
        <div className="compliance-loading__summary">
          <div className="skeleton skeleton--short" />
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--short" />
        </div>
      </div>
      {summaryOnly ? null : (
        <div className="compliance-body" aria-hidden="true">
          <div className="certificate-entry compliance-loading__body">
            <div className="skeleton skeleton--row" />
            {canWrite
              ? Array.from({ length: 5 }, (_, index) => (
                  <div className="skeleton skeleton--row" key={index} />
                ))
              : null}
          </div>
          <div className="certificate-entry compliance-loading__body">
            <div className="skeleton skeleton--row" />
            <div className="skeleton skeleton--row" />
            <div className="skeleton skeleton--row" />
          </div>
        </div>
      )}
    </section>
  );
}

export function ComplianceWorkspaceFailure({
  httpStatus,
  error,
  correlationId,
  onRetry,
}: {
  readonly httpStatus?: number;
  readonly error: string;
  readonly correlationId?: string;
  readonly onRetry: () => void;
}) {
  const forbidden = httpStatus === 403;
  return (
    <ReadFailure aria-labelledby="compliance-failure-heading">
      <p className="eyebrow">{forbidden ? 'Access boundary' : 'Evidence unavailable'}</p>
      <h2 id="compliance-failure-heading">
        {forbidden ? 'Compliance access denied.' : 'Compliance could not load.'}
      </h2>
      <p>{error}</p>
      {correlationId ? <p className="correlation">Reference: {correlationId}</p> : null}
      {forbidden ? (
        <Link className="button button--secondary" to="/app/vessels">
          Return to Fleet
        </Link>
      ) : (
        <button className="button button--secondary" type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </ReadFailure>
  );
}
