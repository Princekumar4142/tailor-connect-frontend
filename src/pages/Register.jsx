import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('customer');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', city: 'Patna' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        role,
        address: { city: form.city, state: 'Bihar' },
      });
      navigate(user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 140px)', padding: '54px 24px' }}>
      <div className="container" style={{ maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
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
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Get Started</div>
          <h1 style={{ fontSize: 30, marginTop: 4, fontWeight: 700 }}>Join TailorConnect</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>
            {role === 'customer' ? 'Bespoke custom tailoring & precision alterations' : 'Digital storefront & order management for master tailors'}
          </p>
        </div>

        {/* Role toggle */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={role === 'customer' ? 'btn btn-primary btn-pill' : 'btn btn-outline btn-pill'}
            style={{ flex: 1, fontSize: 13 }}
          >
            👤 I Need Custom Stitching
          </button>
          <button
            type="button"
            onClick={() => setRole('tailor')}
            className={role === 'tailor' ? 'btn btn-secondary btn-pill' : 'btn btn-outline btn-pill'}
            style={{ flex: 1, fontSize: 13 }}
          >
            ✂️ I am a Master Tailor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: 32, borderRadius: 'var(--radius-xl)', border: '1.5px solid var(--border)', background: '#FFFFFF', boxShadow: 'var(--shadow-md)' }}>
          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', padding: 12, borderRadius: 'var(--radius-sm)', fontSize: 13.5, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <div className="field">
            <label>Full Name</label>
            <input name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Rahul Verma" />
          </div>

          <div className="field">
            <label>Email Address</label>
            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="field">
              <label>Phone Number</label>
              <input name="phone" required value={form.phone} onChange={handleChange} placeholder="9876543210" />
            </div>

            <div className="field">
              <label>City</label>
              <select name="city" value={form.city} onChange={handleChange}>
                <option value="Patna">Patna</option>
                <option value="Bhagalpur">Bhagalpur</option>
                <option value="Ranchi">Ranchi</option>
                <option value="Kolkata">Kolkata</option>
                <option value="New Delhi">New Delhi</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label>Create Password</label>
            <input type="password" name="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
          </div>

          <button type="submit" className="btn btn-primary btn-pill" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Creating Account…' : 'Create Account &rarr;'}
          </button>

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--thread)', fontWeight: 700 }}>Log In</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
