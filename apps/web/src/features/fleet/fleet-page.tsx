import { Toast } from '../../app/toast';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useAppShell } from '../../app/app-shell-context';
import { usePageTitle } from '../../app/use-page-title';
import { FleetResults } from './fleet-results';
import { FleetSearch } from './fleet-search';
import { FleetEmpty, FleetFailure, FleetLoading } from './fleet-states';
import { useVessels } from './use-vessels';

function createdRegistryFromState(state: unknown): string | null {
  if (
    typeof state === 'object' &&
    state !== null &&
    'createdRegistryNumber' in state &&
    typeof state.createdRegistryNumber === 'string'
  ) {
    return state.createdRegistryNumber;
  }
  return null;
}

export function FleetPage() {
  usePageTitle('Fleet');
  const { user } = useAppShell();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedPage = Number(searchParams.get('page') ?? '1');
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const search = (searchParams.get('search') ?? '').trim().slice(0, 80);
  const vessels = useVessels(page, search);
  const createdRegistryNumber = createdRegistryFromState(location.state);
  const canCreate = user.permissions.includes('fleet:write');

  const changePage = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    if (nextPage === 1) next.delete('page');
    else next.set('page', String(nextPage));
    setSearchParams(next);
  };

  const applySearch = (nextSearch: string) =>
    setSearchParams(nextSearch ? { search: nextSearch } : {});

  return (
    <>
      <header className="page-heading page-heading--fleet">
        <div>
          <p className="eyebrow">Vessel register</p>
          <h1>Fleet</h1>
        </div>
        <div className="page-heading__actions">
          {user.permissions.includes('crew:read') ? (
            <Link className="button button--secondary" to="/app/crew">
              Crew profiles
            </Link>
          ) : null}
          {canCreate ? (
            <Link className="button button--primary" to="/app/vessels/new">
              Register vessel
            </Link>
          ) : (
            <p className="page-heading__meta">Read-only</p>
          )}
        </div>
      </header>

      {createdRegistryNumber ? (
        <Toast role="status" tabIndex={-1}>
          <p>
            <strong>Vessel registered.</strong> {createdRegistryNumber} is now in the
            fleet.
          </p>
        </Toast>
      ) : null}

      <FleetSearch key={search} search={search} onApply={applySearch} />

      {vessels.status === 'loading' ? <FleetLoading /> : null}
      {vessels.status === 'error' ? (
        <FleetFailure
          error={vessels.error}
          forbidden={vessels.httpStatus === 403}
          onRetry={vessels.retry}
        />
      ) : null}
      {vessels.status === 'success' && vessels.page.items.length === 0 ? (
        <FleetEmpty
          canCreate={canCreate}
          search={search}
          onClear={() => applySearch('')}
        />
      ) : null}
      {vessels.status === 'success' && vessels.page.items.length > 0 ? (
        <FleetResults
          page={vessels.page}
          search={search}
          refreshing={vessels.refreshing ?? false}
          onPage={changePage}
        />
      ) : null}
    </>
  );
}
