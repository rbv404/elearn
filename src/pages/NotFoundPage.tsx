import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="container page-shell" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', margin: '0 0 0.5rem' }}>
        404 — Page Not Found
      </h1>
      <p style={{ color: 'var(--text-muted)', margin: '0 0 1.5rem' }}>
        We couldn&apos;t find the page you were looking for. Explore our accessible courses below.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <Link to="/" className="btn btn-primary">
          Return Home
        </Link>
        <Link to="/courses" className="btn btn-secondary">
          Browse Courses
        </Link>
      </div>
    </div>
  );
};
