import { useState, useCallback } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect') || '';
  const safeRedirect = redirectParam.startsWith('/') ? redirectParam : '';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const routeAfterAuth = useCallback(
    (user) => {
      const roleDefault =
        user.role === 'admin'
          ? '/admin-dashboard'
          : user.role === 'tailor'
          ? '/tailor-dashboard'
          : '/dashboard';
      const dest = safeRedirect && user.role === 'customer' ? safeRedirect : roleDefault;
      navigate(dest);
    },
    [navigate, safeRedirect]
  );

  const performLogin = async (email, password) => {
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      routeAfterAuth(user);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLogin(form.email, form.password);
  };

  const handleQuickLogin = (email) => {
    setForm({ email, password: 'password123' });
    performLogin(email, 'password123');
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 140px)', padding: '56px 16px' }}>
      <div className="container" style={{ maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Account Access</div>
          <h1 style={{ fontSize: 28, marginTop: 4, fontWeight: 700 }}>Sign in to TailorConnect</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14, marginTop: 6 }}>
            {safeRedirect
              ? 'Sign in to complete your custom stitching order and home visit booking'
              : 'Manage your measurements, orders, and scheduled fittings'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: 28, borderRadius: 'var(--radius-lg)', background: '#FFFFFF', boxShadow: 'var(--shadow-md)' }}>
          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', padding: 12, borderRadius: 'var(--radius-sm)', fontSize: 13.5, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <div className="field">
            <label>Email Address</label>
            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" name="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
          </div>

          <button type="submit" className="btn btn-primary btn-pill" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Authenticating…' : 'Sign In'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 14px', color: 'var(--ink-muted)', fontSize: 12 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span>OR</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <GoogleSignInButton role="customer" onSuccess={routeAfterAuth} onError={setError} />

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            New to TailorConnect?{' '}
            <Link
              to={safeRedirect ? `/register?redirect=${encodeURIComponent(safeRedirect)}` : '/register'}
              style={{ color: '#5B2E8A', fontWeight: 600 }}
            >
              Create account
            </Link>
          </div>

          <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, textAlign: 'center' }}>
              Instant 1-Click Demo Access
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              <button
                type="button"
                onClick={() => handleQuickLogin('customer@demo.com')}
                className="btn btn-outline btn-sm btn-pill"
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('ramesh@demo.com')}
                className="btn btn-secondary btn-sm btn-pill"
              >
                Master Tailor
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin@demo.com')}
                className="btn btn-primary btn-sm btn-pill"
              >
                Admin
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
