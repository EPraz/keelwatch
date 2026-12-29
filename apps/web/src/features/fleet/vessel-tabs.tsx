import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

interface VesselTab {
  readonly path: string;
  readonly label: string;
  readonly permission?: string;
}

const TABS: readonly VesselTab[] = [
  { path: '', label: 'Summary' },
  { path: '/certificates', label: 'Certificates' },
  { path: '/crew', label: 'Crew', permission: 'crew:read' },
  { path: '/maintenance', label: 'Maintenance', permission: 'maintenance:read' },
  { path: '/activity', label: 'Activity' },
];

export function VesselTabs({
  vesselId,
  permissions,
}: {
  readonly vesselId: string;
  readonly permissions: readonly string[];
}) {
  const nav = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    // On narrow screens the row scrolls sideways; keep the open section in view.
    const active = nav.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (nav.current && active) nav.current.scrollLeft = active.offsetLeft - 24;
  }, [pathname]);

  return (
    <nav className="vessel-tabs" aria-label="Vessel sections" ref={nav}>
      {TABS.filter((tab) => !tab.permission || permissions.includes(tab.permission)).map(
        (tab) => (
          <NavLink key={tab.path} to={`/app/vessels/${vesselId}${tab.path}`} end>
            {tab.label}
          </NavLink>
        ),
      )}
    </nav>
  );
}
