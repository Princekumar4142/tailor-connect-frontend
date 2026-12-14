import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { submitCorporateInquiry, getCorporateEstimate } from '../api/endpoints';

export default function CorporateOrders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [garmentType, setGarmentType] = useState('Corporate Uniforms');
  const [quantity, setQuantity] = useState(25);
  const [fabricTier, setFabricTier] = useState('Premium');
  const [notes, setNotes] = useState('');

  const [estimate, setEstimate] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const calculateQuote = async () => {
    try {
      const res = await getCorporateEstimate({ garmentType, quantity, fabricTier });
      setEstimate(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Run initial calculation when quantity changes
  useState(() => {
    calculateQuote();
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent('/corporate')}`);
      return;
    }
    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await submitCorporateInquiry({
        companyName,
        contactPerson,
        email,
        phone,
        garmentType,
        quantity,
        notes,
      });
      setSuccessMsg('Corporate inquiry received! Our corporate accounts team will contact you within 24 hours with custom fabric swatches.');
      setCompanyName('');
      setContactPerson('');
      setEmail('');
      setPhone('');
      setNotes('');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error submitting corporate inquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: 760, marginBottom: 36 }}>
          <div className="eyebrow">B2B Institutional Solutions</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', marginTop: 8, marginBottom: 12 }}>
            Corporate &amp; Institutional Bulk Tailoring
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.6 }}>
            Direct mill fabric procurement and digitized size grading for executive blazers, hotel staff attire, school uniforms, and industrial workwear. Enjoy dedicated account management and doorstep bulk trial fittings.
          </p>
        </div>

        <div className="studio-grid">
          {/* LEFT: Inquiry Form */}
          <div className="card" style={{ padding: 32, border: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>Request Institutional Quotation</h2>

            {successMsg ? (
              <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: 20, borderRadius: 8, textAlign: 'center', fontWeight: 600 }}>
                {successMsg}
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label>Company / Organization Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Radisson Blu / Patna Public School"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label>Contact Person</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Official Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Official Email</label>
                  <input
                    type="email"
                    required
                    placeholder="procurement@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label>Garment Requirement</label>
                    <select
                      value={garmentType}
                      onChange={(e) => {
                        setGarmentType(e.target.value);
                      }}
                    >
                      <option value="Corporate Uniforms">Corporate Staff Uniforms</option>
                      <option value="Executive Blazers & Suits">Executive Blazers &amp; Suits</option>
                      <option value="Hospitality / Hotel Attire">Hospitality / Hotel Attire</option>
                      <option value="School / College Uniforms">School / College Uniforms</option>
                      <option value="Industrial Workwear">Industrial Heavy Duty Workwear</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Quantity (Pieces)</label>
                    <input
                      type="number"
                      min={10}
                      max={5000}
                      required
                      value={quantity}
                      onChange={(e) => {
                        setQuantity(Number(e.target.value));
                      }}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Fabric Specification &amp; Custom Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Include embroidered chest pocket logo, poly-viscose wrinkle-resistant blend, need sample delivery in 10 days."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 14 }}>
                    {errorMsg}
                  </div>
                )}

                {!user && (
                  <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 12px', fontSize: 12.5, color: '#991B1B', marginBottom: 12 }}>
                    Sign in or register via Email OTP to submit an institutional booking inquiry.
                  </div>
                )}

                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    type="button"
                    onClick={calculateQuote}
                    className="btn btn-outline btn-pill"
                    style={{ flex: 1 }}
                  >
                    Calculate Estimate
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary btn-pill"
                    style={{ flex: 1 }}
                  >
                    {submitting ? 'Submitting…' : user ? 'Submit Inquiry' : 'Sign In & Submit'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Instant Bulk Price Estimator */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="card" style={{ padding: 28, background: '#FFFFFF', border: '1px solid var(--border)' }}>
              <div className="eyebrow">Bulk Pricing Estimator</div>
              <h3 style={{ fontSize: 19, marginBottom: 14 }}>Instant Bulk Price Estimator</h3>

              <div className="field">
                <label>Fabric Tier</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['Standard', 'Premium', 'Luxury'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setFabricTier(t);
                        setTimeout(calculateQuote, 10);
                      }}
                      className={`btn btn-sm ${fabricTier === t ? 'btn-brass' : 'btn-outline'}`}
                      style={{ flex: 1 }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {estimate && (
                <div style={{ background: 'var(--bg)', padding: 18, borderRadius: 8, border: '1px solid var(--border)', marginTop: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 8 }}>
                    <span>Units Ordered:</span>
                    <strong>{estimate.quantity} pcs</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 8 }}>
                    <span>Estimated Unit Rate:</span>
                    <span>₹{estimate.unitRate} / piece</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 8 }}>
                    <span>Volume Discount:</span>
                    <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                      {estimate.discountPct}% off (-₹{estimate.discountAmount})
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 8 }}>
                    <span>Production Turnaround:</span>
                    <span>~{estimate.turnaroundWeeks} weeks</span>
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border)', paddingTop: 12, marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700, color: 'var(--ink)' }}>
                    <span>Estimated Total:</span>
                    <span style={{ color: 'var(--thread)' }}>₹{estimate.estimatedTotal?.toLocaleString()}</span>
                  </div>
                </div>
              )}

              <div style={{ marginTop: 20, fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                ✓ Includes on-site measurement trial visit by master cutter.<br />
                ✓ Includes sample piece pre-approval before batch cutting.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
