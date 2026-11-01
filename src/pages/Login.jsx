import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const performLogin = async (email, password) => {
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard');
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
    <div style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 140px)', padding: '54px 24px' }}>
      <div className="container" style={{ maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img src="/images/logo.png" alt="Logo" style={{ width: 44, height: 44, marginBottom: 10, objectFit: 'contain' }} />
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Welcome back</div>
          <h1 style={{ fontSize: 30, marginTop: 4 }}>Log in to ThreadCraft</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>Access your bespoke orders &amp; tailoring dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', padding: 12, borderRadius: 8, fontSize: 13.5, marginBottom: 16 }}>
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

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Authenticating…' : 'Log in &rarr;'}
          </button>

          {/* Quick Demo Logins for Instant Testing */}
          <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px dashed var(--border)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 10, textAlign: 'center' }}>
              Instant Demo Access (Password: password123)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                onClick={() => handleQuickLogin('customer@demo.com')}
                className="btn btn-outline btn-sm"
              >
                👤 Demo Customer
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('ramesh@demo.com')}
                className="btn btn-secondary btn-sm"
              >
                ✂️ Ramesh (Suits)
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('anjali@demo.com')}
                className="btn btn-brass btn-sm"
              >
                🥻 Anjali (Bridal)
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('suresh@demo.com')}
                className="btn btn-outline btn-sm"
              >
                🏢 Suresh (Uniforms)
              </button>
            </div>
          </div>
        </form>

        <p style={{ marginTop: 20, textAlign: 'center', fontSize: 14.5, color: 'var(--ink-muted)' }}>
          Don't have an account yet? <Link to="/register" style={{ color: 'var(--thread)', fontWeight: 600 }}>Join ThreadCraft</Link>
        </p>
      </div>
    </div>
  );
}
