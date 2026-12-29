import { Link } from 'react-router-dom';
import { usePageTitle } from '../app/use-page-title';

export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <main className="system-page">
      <section className="system-panel">
        <p className="eyebrow">Page not found</p>
        <h1>This position is outside the current chart.</h1>
        <p>This address does not match any Keelwatch page.</p>
        <Link className="button button--primary" to="/app">
          Return to overview
        </Link>
      </section>
    </main>
  );
}
