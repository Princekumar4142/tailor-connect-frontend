import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '100px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 44, marginBottom: 12 }}>🧵</div>
      <h1 style={{ fontSize: 26, marginBottom: 10 }}>Seam not found</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Back Home</Link>
    </div>
  );
}
