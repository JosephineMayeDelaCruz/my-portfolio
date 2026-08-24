import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="page">
      <div className="notfound">
        <div className="big-emoji">🌷🔍🌷</div>
        <h1>404 — Page Not Found</h1>
        <p style={{ color: 'var(--plum-muted)' }}>
          Oops! This page must have wandered off into the garden.
        </p>
        {/* TODO 8 (done): <Link> instead of <a> keeps this navigation
            client-side too, avoiding a full page reload back to Home. */}
        <Link to="/" className="btn" style={{ marginTop: 10 }}>
          🏠 Back to Home
        </Link>
      </div>
    </main>
  );
}
