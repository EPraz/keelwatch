import { useAppShell } from '../app/app-shell-context';
import { usePageTitle } from '../app/use-page-title';
import { OverviewCompliance } from '../features/compliance/overview-compliance';

export function OverviewPage() {
  const { user } = useAppShell();
  usePageTitle('Overview');
  const roleLabel = user.roles.join(' · ').replaceAll('_', ' ');

  return (
    <>
      <header className="page-heading">
        <div>
          <p className="eyebrow">Fleet operations</p>
          <h1>Overview</h1>
        </div>
      </header>

      <OverviewCompliance />

      <div className="overview-grid">
        <section className="data-panel" aria-labelledby="identity-heading">
          <div className="data-panel__heading">
            <p className="eyebrow">Signed in as</p>
            <h2 id="identity-heading">Your account</h2>
          </div>
          <dl className="identity-register">
            <div>
              <dt>Name</dt>
              <dd>{user.displayName}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{roleLabel}</dd>
            </div>
          </dl>
        </section>

        <section
          className="data-panel data-panel--dark"
          aria-labelledby="permission-heading"
        >
          <div className="data-panel__heading">
            <p className="eyebrow">Set by your role</p>
            <h2 id="permission-heading">Your permissions</h2>
          </div>
          <ul className="permission-list">
            {user.permissions.map((permission) => (
              <li key={permission}>{permission.replace(':', ' / ')}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
