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
          <img src="/images/logo.png" alt="Logo" style={{ width: 44, height: 44, marginBottom: 8, objectFit: 'contain' }} />
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Slide 3 &bull; Onboarding</div>
          <h1 style={{ fontSize: 30, marginTop: 4 }}>Join ThreadCraft</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>
            {role === 'customer' ? 'Commission custom bespoke garments & alterations' : 'Digital storefront & order management for master tailors'}
          </p>
        </div>

        {/* Role toggle */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={role === 'customer' ? 'btn btn-primary' : 'btn btn-outline'}
            style={{ flex: 1 }}
          >
            👤 I Need Custom Stitching
          </button>
          <button
            type="button"
            onClick={() => setRole('tailor')}
            className={role === 'tailor' ? 'btn btn-secondary' : 'btn btn-outline'}
            style={{ flex: 1 }}
          >
            ✂️ I am a Master Tailor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', padding: 12, borderRadius: 8, fontSize: 13.5, marginBottom: 16 }}>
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
                <option value="Delhi">Delhi</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label>Create Password</label>
            <input type="password" name="password" required minLength={6} value={form.password} onChange={handleChange} placeholder="At least 6 characters" />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Creating account…' : `Register as ${role === 'customer' ? 'Customer' : 'Tailor Workshop'}`}
          </button>
        </form>

        <p style={{ marginTop: 20, textAlign: 'center', fontSize: 14.5, color: 'var(--ink-muted)' }}>
          Already registered? <Link to="/login" style={{ color: 'var(--thread)', fontWeight: 600 }}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
