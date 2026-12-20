import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section>
      <h2>404 — Page not found</h2>
      <p>The requested page does not exist.</p>
      <Link to="/?page=1">Back to catalog</Link>
    </section>
  );
}
