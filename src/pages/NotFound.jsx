import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section style={{ padding: '8rem 0', textAlign: 'center' }}>
      <div className="container">
        <div style={{ fontSize: '5rem', fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--border)', marginBottom: '1rem' }}>404</div>
        <h1 style={{ marginBottom: '1rem' }}>Page not found</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
