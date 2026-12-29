import { ReadFailure } from '../../app/read-failure';
import { useComplianceQueue } from '../compliance/use-compliance-queue';
import { FleetList, type VesselComplianceLookup } from './fleet-list';
import type { VesselPage } from './fleet.types';

export function FleetResults({
  page,
  search,
  refreshing,
  onPage,
}: {
  readonly page: VesselPage;
  readonly search: string;
  readonly refreshing: boolean;
  readonly onPage: (page: number) => void;
}) {
  // Compliance owns certificate status, so ask it only about the vessels on this page.
  const compliance = useComplianceQueue({
    page: 1,
    pageSize: 100,
    vesselIds: page.items.map((vessel) => vessel.id).join(','),
  });
  const lookup: VesselComplianceLookup = {
    status:
      compliance.status === 'success' && compliance.refreshing
        ? 'loading'
        : compliance.status,
    items: new Map(
      compliance.status === 'success'
        ? compliance.page.items.map((item) => [item.vessel.id, item])
        : [],
    ),
  };
  const noun = page.total === 1 ? 'vessel' : 'vessels';

  return (
    <section aria-labelledby="fleet-results-heading" aria-busy={refreshing}>
      <div className="fleet-results-heading">
        <div>
          <p className="eyebrow">{search ? 'Search results' : 'All vessels'}</p>
          <h2 id="fleet-results-heading">
            {page.total} {noun} {search ? 'found' : 'registered'}
          </h2>
        </div>
        <p>
          {refreshing ? <span role="status">Updating… · </span> : null}
          Page {page.page} of {page.totalPages}
        </p>
      </div>
      {compliance.status === 'error' ? (
        <ReadFailure>
          <p>
            Certificate status could not load. {compliance.error.message} The vessel list
            is still available.
          </p>
          {compliance.error.correlationId ? (
            <p className="correlation">Reference: {compliance.error.correlationId}</p>
          ) : null}
          <button className="button button--secondary" onClick={compliance.retry}>
            Retry certificate status
          </button>
        </ReadFailure>
      ) : null}
      <FleetList vessels={page.items} compliance={lookup} />
      {page.totalPages > 1 ? (
        <nav className="pagination" aria-label="Fleet pages">
          <button
            className="button button--secondary"
            disabled={refreshing || page.page === 1}
            onClick={() => onPage(page.page - 1)}
          >
            Previous
          </button>
          <button
            className="button button--secondary"
            disabled={refreshing || page.page === page.totalPages}
            onClick={() => onPage(page.page + 1)}
          >
            Next
          </button>
        </nav>
      ) : null}
    </section>
  );
}
