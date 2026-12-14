import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sendRegisterOtpApi, verifyRegisterOtpApi } from '../api/endpoints';
import { CheckIcon } from '../components/Icons';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect') || '';
  const safeRedirect = redirectParam.startsWith('/') ? redirectParam : '';

  const [role, setRole] = useState('customer');
  const [step, setStep] = useState('details'); // 'details' | 'otp'
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    city: 'Bettiah',
  });
  const [otp, setOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => setResendCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const { data } = await sendRegisterOtpApi({
        email: form.email.trim(),
        name: form.name.trim(),
      });
      setStep('otp');
      setOtp('');
      setResendCooldown(30);
      setStatusMsg(data?.message || `6-digit verification code sent to ${form.email.trim()}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.errors?.[0]?.msg ||
          'Could not send verification OTP. Please check your email address.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || loading) return;
    setError('');
    setStatusMsg('');
    setLoading(true);
    try {
      const { data } = await sendRegisterOtpApi({
        email: form.email.trim(),
        name: form.name.trim(),
      });
      setResendCooldown(30);
      setStatusMsg(data?.message || `A fresh OTP has been sent to ${form.email.trim()}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to resend OTP right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    setError('');
    const cleanOtp = otp.trim();
    if (!/^\d{6}$/.test(cleanOtp)) {
      setError('Please enter the valid 6-digit numeric OTP from your email.');
      return;
    }

    setLoading(true);
    try {
      const verifyRes = await verifyRegisterOtpApi({
        email: form.email.trim(),
        otp: cleanOtp,
      });
      const verificationToken = verifyRes?.data?.verificationToken;

      const user = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
        role,
        address: { city: form.city.trim() || 'Bettiah', state: 'Bihar' },
        otp: cleanOtp,
        verificationToken,
      });

      if (safeRedirect && user.role === 'customer') {
        navigate(safeRedirect);
      } else {
        navigate(user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard');
      }
    } catch (err) {
      setError(
        err.response?.data?.errors?.[0]?.msg ||
          err.response?.data?.message ||
          'Email OTP verification failed. Please double check your code.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 140px)', padding: '52px 16px' }}>
      <div className="container" style={{ maxWidth: 468 }}>
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            {step === 'otp' ? 'Step 2 · Email OTP Verification' : 'Step 1 · Create Verified Account'}
          </div>
          <h1 style={{ fontSize: 28, marginTop: 4, fontWeight: 700 }}>
            {step === 'otp' ? 'Verify Your Email' : 'Join TailorConnect'}
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 14, marginTop: 6 }}>
            {step === 'otp'
              ? `Enter the 6-digit OTP sent to ${form.email}`
              : role === 'customer'
              ? 'Email OTP verification is required before booking tailors'
              : 'Digital storefront & order queue for verified master tailors'}
          </p>
        </div>

        {step === 'details' && (
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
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
        )}

        <div
          className="card"
          style={{
            padding: 28,
            borderRadius: 'var(--radius-lg)',
            background: '#FFFFFF',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', padding: 12, borderRadius: 'var(--radius-sm)', fontSize: 13.5, marginBottom: 16 }}>
              {error}
            </div>
          )}

          {statusMsg && (
            <div
              style={{
                background: '#ECFDF5',
                color: '#166534',
                border: '1px solid #A7F3D0',
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                fontSize: 13.5,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <CheckIcon size={16} />
              <span>{statusMsg}</span>
            </div>
          )}

          {step === 'details' ? (
            <form onSubmit={handleSendOtp}>
              <div className="field">
                <label>Full Name</label>
                <input name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Rahul Verma" />
              </div>

              <div className="field">
                <label>Email Address (OTP Verified)</label>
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
                <label>Create Password (min 6 characters)</label>
                <input type="password" name="password" minLength={6} required value={form.password} onChange={handleChange} placeholder="••••••••" />
              </div>

              <button type="submit" className="btn btn-primary btn-pill" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
                {loading ? 'Sending Verification OTP…' : 'Send Email Verification OTP →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyAndRegister}>
              <div
                style={{
                  background: '#FAF8F4',
                  border: '1px solid #FECACA',
                  borderRadius: 10,
                  padding: '10px 14px',
                  marginBottom: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#991B1B' }}>{form.name} · {role.toUpperCase()}</div>
                  <div style={{ fontSize: 13, color: '#334155', overflow: 'hidden', textOverflow: 'ellipsis' }}>{form.email}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep('details');
                    setError('');
                    setStatusMsg('');
                  }}
                  className="btn btn-text"
                  style={{ fontSize: 12, flexShrink: 0 }}
                >
                  Change Email
                </button>
              </div>

              <div className="field">
                <label>6-Digit Email OTP</label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit code"
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: '0.32em',
                    textAlign: 'center',
                    fontFamily: 'monospace',
                  }}
                />
                <span style={{ display: 'block', fontSize: 12, color: 'var(--ink-muted)', marginTop: 6 }}>
                  Please check both Inbox &amp; Spam folder for your code.
                </span>
              </div>

              <button type="submit" className="btn btn-primary btn-pill" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
                {loading ? 'Verifying OTP & Creating Account…' : 'Verify OTP & Create Account'}
              </button>

              <div style={{ textAlign: 'center', marginTop: 14 }}>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendCooldown > 0 || loading}
                  className="btn btn-text"
                  style={{
                    fontSize: 13,
                    color: resendCooldown > 0 ? '#94A3B8' : '#DC2626',
                    cursor: resendCooldown > 0 ? 'not-allowed' : 'pointer',
                  }}
                >
                  {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Didn’t receive code? Resend OTP'}
                </button>
              </div>
            </form>
          )}

          <div style={{ textAlign: 'center', marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border)', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            Already have an account?{' '}
            <Link
              to={safeRedirect ? `/login?redirect=${encodeURIComponent(safeRedirect)}` : '/login'}
              style={{ color: '#DC2626', fontWeight: 600 }}
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
