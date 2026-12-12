import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center', color: 'var(--color-muted)' }}>
        Loading your workspace…
      </div>
    );
  }

  if (!user) {
    const nextUrl = `${location.pathname}${location.search || ''}`;
    return <Navigate to={`/login?redirect=${encodeURIComponent(nextUrl)}`} replace />;
  }

  if (role && user.role !== role) {
    const fallback =
      user.role === 'admin'
        ? '/admin-dashboard'
        : user.role === 'tailor'
        ? '/tailor-dashboard'
        : '/dashboard';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
