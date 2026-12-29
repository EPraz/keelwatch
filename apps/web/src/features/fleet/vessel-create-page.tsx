import { usePageTitle } from '../../app/use-page-title';
import { Link } from 'react-router-dom';
import { useAppShell } from '../../app/app-shell-context';
import { VesselCreateForm } from './vessel-create-form';

export function VesselCreatePage() {
  const { user } = useAppShell();
  usePageTitle('Register a vessel');
  const canCreate = user.permissions.includes('fleet:write');

  if (!canCreate) {
    return (
      <section
        className="fleet-state fleet-state--forbidden"
        aria-labelledby="fleet-write-heading"
      >
        <p className="eyebrow">Read-only</p>
        <h1 id="fleet-write-heading">This role cannot register vessels.</h1>
        <p>
          Auditors can review the Fleet register, but only roles with Fleet write
          permission can change it.
        </p>
        <Link className="button button--secondary" to="/app/vessels">
          Return to Fleet
        </Link>
      </section>
    );
  }

  return (
    <>
      <header className="page-heading page-heading--form">
        <div>
          <p className="eyebrow">Fleet / new record</p>
          <h1>Register a vessel</h1>
        </div>
        <p className="page-heading__meta">Synthetic data only</p>
      </header>
      <section className="form-layout" aria-labelledby="vessel-form-heading">
        <div className="form-layout__intro">
          <span className="form-layout__number" aria-hidden="true">
            02
          </span>
          <h2 id="vessel-form-heading">Name and registry number</h2>
          <p>
            Each registry number can be used only once. The vessel’s activity shows who
            registered it and when.
          </p>
        </div>
        <VesselCreateForm />
      </section>
    </>
  );
}
