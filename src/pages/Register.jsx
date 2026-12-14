import { useState, useCallback } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect') || '';
  const safeRedirect = redirectParam.startsWith('/') ? redirectParam : '';

  const [role, setRole] = useState('customer');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', city: 'Patna' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleGoogleSuccess = useCallback(
    (user) => {
      if (safeRedirect && user.role === 'customer') {
        navigate(safeRedirect);
      } else {
        navigate(user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard');
      }
    },
    [navigate, safeRedirect]
  );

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
      if (safeRedirect && user.role === 'customer') {
        navigate(safeRedirect);
      } else {
        navigate(user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 140px)', padding: '56px 16px' }}>
      <div className="container" style={{ maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Create Account</div>
          <h1 style={{ fontSize: 28, marginTop: 4, fontWeight: 700 }}>Join TailorConnect</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14, marginTop: 6 }}>
            {role === 'customer' ? 'Bespoke tailoring, 3D photo try-on & doorstep fittings' : 'Digital storefront & order queue for master tailors'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={role === 'customer' ? 'btn btn-primary btn-pill' : 'btn btn-outline btn-pill'}
            style={{ flex: 1, fontSize: 13 }}
          >
            Customer Account
          </button>
          <button
            type="button"
            onClick={() => setRole('tailor')}
            className={role === 'tailor' ? 'btn btn-secondary btn-pill' : 'btn btn-outline btn-pill'}
            style={{ flex: 1, fontSize: 13 }}
          >
            Master Tailor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: 28, borderRadius: 'var(--radius-lg)', background: '#FFFFFF', boxShadow: 'var(--shadow-md)' }}>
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

          <div className="form-grid-2">
            <div className="field">
              <label>Phone Number</label>
              <input name="phone" required value={form.phone} onChange={handleChange} placeholder="9876543210" />
            </div>

            <div className="field">
              <label>City or Town</label>
              <input
                type="text"
                name="city"
                list="tc-reg-cities"
                value={form.city}
                onChange={handleChange}
                placeholder="e.g. Bettiah, Kumarbagh, Chanpatiya, Patna"
                required
              />
              <datalist id="tc-reg-cities">
                <option value="Bettiah" />
                <option value="Kumarbagh" />
                <option value="Chanpatiya" />
                <option value="Narkatiaganj" />
                <option value="Bagaha" />
                <option value="Motihari" />
                <option value="Patna" />
                <option value="Muzaffarpur" />
                <option value="Bhagalpur" />
                <option value="Ranchi" />
                <option value="New Delhi" />
                <option value="Mumbai" />
              </datalist>
            </div>
          </div>

          <div className="field">
            <label>Create Password</label>
            <input type="password" name="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
          </div>

          <button type="submit" className="btn btn-primary btn-pill" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 14px', color: 'var(--ink-muted)', fontSize: 12 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span>OR SIGN UP FASTER</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <GoogleSignInButton role={role} onSuccess={handleGoogleSuccess} onError={setError} />

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            Already have an account?{' '}
            <Link
              to={safeRedirect ? `/login?redirect=${encodeURIComponent(safeRedirect)}` : '/login'}
              style={{ color: '#DC2626', fontWeight: 600 }}
            >
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
