import { useEffect } from 'react';
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  NavigationType,
  useNavigationType,
} from 'react-router-dom';
import { AccessFailure, ShellLoading } from '../access/access-states';
import { useCurrentUser } from '../access/use-current-user';
import { useAuthSession } from '../auth/auth-context';

const ROLE_LABELS: Readonly<Record<string, string>> = {
  OPERATIONS_MANAGER: 'Operations Manager',
  COMPLIANCE_OFFICER: 'Compliance Officer',
  AUDITOR: 'Auditor',
  PLATFORM_ADMINISTRATOR: 'Platform Administrator',
};

function navigationClass({ isActive }: { readonly isActive: boolean }): string {
  return `nav-link${isActive ? ' nav-link--active' : ''}`;
}

export function AppShellPage() {
  const session = useAuthSession();
  const currentUser = useCurrentUser();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Start each opened page at the top; Back and Forward keep the browser's position.
    if (navigationType !== NavigationType.Pop) window.scrollTo(0, 0);
  }, [navigationType, pathname]);

  const signOut = async () => {
    await session.signOut();
    void navigate('/sign-in', { replace: true });
  };

  if (currentUser.status === 'loading') return <ShellLoading />;
  if (currentUser.status === 'error') {
    return (
      <AccessFailure
        error={currentUser.error}
        forbidden={currentUser.httpStatus === 403}
        onRetry={currentUser.retry}
        onSignOut={() => void signOut()}
      />
    );
  }

  const { user } = currentUser;
  const roleLabel = user.roles.map((role) => ROLE_LABELS[role] ?? role).join(' · ');

  return (
    <div className="shell">
      <header className="shell__header">
        <NavLink
          className="brand brand--compact"
          to="/app"
          aria-label="Keelwatch workspace"
        >
          <span className="brand__mark" aria-hidden="true">
            K
          </span>
          <span>Keelwatch</span>
        </NavLink>
        <p className="demo-label">Demo · synthetic data</p>
        <div className="account-summary">
          <span>
            <strong>{user.displayName}</strong>
            <small>{roleLabel}</small>
          </span>
          <button className="button button--quiet" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </header>

      <aside className="shell__rail" aria-label="Primary navigation">
        <nav>
          <NavLink className={navigationClass} to="/app" end>
            <span className="nav-link__index">01</span>
            Overview
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              // Crew profiles belong to Fleet, so keep that entry marked there too.
              navigationClass({ isActive: isActive || pathname.startsWith('/app/crew') })
            }
            to="/app/vessels"
          >
            <span className="nav-link__index">02</span>
            Fleet
          </NavLink>
          <NavLink className={navigationClass} to="/app/compliance">
            <span className="nav-link__index">03</span>
            Compliance
          </NavLink>
        </nav>
      </aside>

      <main className="shell__content" id="main-content">
        <Outlet context={{ user }} />
      </main>
    </div>
  );
}
