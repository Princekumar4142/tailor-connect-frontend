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
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: '14px',
              background: 'linear-gradient(135deg, var(--thread) 0%, var(--thread-dark) 100%)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              marginBottom: 12,
              boxShadow: '0 4px 12px var(--thread-glow)',
            }}
          >
            ✂️
          </div>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Welcome Back</div>
          <h1 style={{ fontSize: 30, marginTop: 4, fontWeight: 700 }}>Log In to TailorConnect</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>Access your bespoke orders &amp; tailoring dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: 32, borderRadius: 'var(--radius-xl)', border: '1.5px solid var(--border)', background: '#FFFFFF', boxShadow: 'var(--shadow-md)' }}>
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
            {loading ? 'Authenticating…' : 'Log In &rarr;'}
          </button>

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--thread)', fontWeight: 700 }}>Create an account</Link>
          </div>

          {/* Instant Quick Demo logins */}
          <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px dashed var(--border)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 10, textAlign: 'center' }}>
              One-Click Demo Access
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                onClick={() => handleQuickLogin('customer@demo.com')}
                className="btn btn-outline btn-sm btn-pill"
              >
                👤 Customer Demo
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('ramesh@demo.com')}
                className="btn btn-secondary btn-sm btn-pill"
              >
                ✂️ Master Tailor
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
