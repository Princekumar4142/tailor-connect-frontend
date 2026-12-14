import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getTailors, createOrder } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

const ALTERATION_GARMENTS = [
  { id: 'trousers', name: 'Formal Trousers / Slacks', baseRate: 140, icon: '👖' },
  { id: 'denim', name: 'Denim Jeans', baseRate: 160, icon: '👖' },
  { id: 'blazer', name: 'Suit Jacket / Blazer', baseRate: 280, icon: '🧥' },
  { id: 'shirt', name: 'Formal Shirt', baseRate: 120, icon: '👔' },
  { id: 'blouse', name: 'Saree Blouse', baseRate: 150, icon: '🥻' },
  { id: 'kurta', name: 'Kurta / Anarkali / Gown', baseRate: 160, icon: '👗' },
];

const ALTERATION_TYPES = [
  { id: 'hem', label: 'Hemming & Length Adjustment', charge: 120, time: '24 hrs' },
  { id: 'waist', label: 'Waist Take-in or Let-out', charge: 150, time: '24 hrs' },
  { id: 'taper', label: 'Full Leg / Sleeve Tapering', charge: 180, time: '36 hrs' },
  { id: 'sleeves', label: 'Sleeve Length Shortening', charge: 160, time: '24 hrs' },
  { id: 'shoulder', label: 'Shoulder & Armhole Reset', charge: 280, time: '48 hrs' },
  { id: 'zipper', label: 'Heavy Metal Zipper Replacement', charge: 140, time: '24 hrs' },
  { id: 'buttons', label: 'Button & Hook Re-stitching', charge: 80, time: '12 hrs' },
];

export default function AlterationBooking() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [tailors, setTailors] = useState([]);
  const [selectedTailorId, setSelectedTailorId] = useState('');
  const [selectedGarment, setSelectedGarment] = useState(ALTERATION_GARMENTS[0]);
  const [selectedAlterations, setSelectedAlterations] = useState(['hem']);
  const [notes, setNotes] = useState('');
  const [isExpress, setIsExpress] = useState(false);

  // Address
  const [street, setStreet] = useState(user?.address?.street || '');
  const [city, setCity] = useState(user?.address?.city || 'Patna');
  const [phone, setPhone] = useState(user?.phone || '');
  const [pickupDate, setPickupDate] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getTailors({ service: 'Alterations' })
      .then((res) => {
        setTailors(res.data.tailors || []);
        if (res.data.tailors?.length) {
          setSelectedTailorId(res.data.tailors[0]._id);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const toggleAlteration = (id) => {
    if (selectedAlterations.includes(id)) {
      if (selectedAlterations.length === 1) return; // keep at least 1
      setSelectedAlterations(selectedAlterations.filter((x) => x !== id));
    } else {
      setSelectedAlterations([...selectedAlterations, id]);
    }
  };

  const alterationsSubtotal = selectedAlterations.reduce((acc, altId) => {
    const item = ALTERATION_TYPES.find((x) => x.id === altId);
    return acc + (item?.charge || 0);
  }, 0);

  const expressCharge = isExpress ? 120 : 0;
  const totalCharge = alterationsSubtotal + expressCharge;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent('/alterations')}`);
      return;
    }
    if (user.role !== 'customer') {
      setError('Please sign in with a Customer account to confirm an alteration pickup.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const items = selectedAlterations.map((altId) => {
        const a = ALTERATION_TYPES.find((x) => x.id === altId);
        return {
          garment: selectedGarment.name,
          alterationType: a.label,
          notes: notes,
          charge: a.charge,
        };
      });

      const res = await createOrder({
        tailor: selectedTailorId || tailors[0]?._id,
        orderType: 'Alteration',
        garmentType: selectedGarment.name,
        description: `Alteration for ${selectedGarment.name}: ${selectedAlterations.join(', ')}. Instructions: ${notes}`,
        alterationItems: items,
        price: totalCharge,
        pricingBreakdown: {
          stitching: 0,
          fabric: 0,
          alteration: alterationsSubtotal,
          homeVisit: expressCharge,
          platformCommission15Pct: Math.round(totalCharge * 0.15),
          tax: Math.round(totalCharge * 0.05),
          total: totalCharge,
        },
      });

      alert('Alteration booking placed! Tailor will arrange doorstep courier pickup.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit alteration booking');
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: 980 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Fast Turnaround Service</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 42px)', marginTop: 8, marginBottom: 12, fontWeight: 700 }}>
            Precision Doorstep Alteration Services
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, maxWidth: 640, margin: '0 auto' }}>
            Modify or adjust your existing garments to improve fit, style, and comfort. We pick up from your doorstep, alter to exact millimeters, and deliver back pressed.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="studio-grid">
            {/* LEFT: Garment & Adjustments Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Step 1: Garment Type */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Step 1 &bull; Garment Type</div>
                <h3 style={{ fontSize: 18, marginBottom: 14 }}>What garment needs altering?</h3>
                <div className="form-grid-2">
                  {ALTERATION_GARMENTS.map((g) => (
                    <button
                      type="button"
                      key={g.id}
                      onClick={() => setSelectedGarment(g)}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: selectedGarment.id === g.id ? '1.5px solid #0D0F14' : '1px solid var(--border)',
                        background: selectedGarment.id === g.id ? 'var(--bg)' : '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--ink)' }}>{g.name}</div>
                        <div className="num" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>From ₹{g.baseRate}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Specific Alterations Checklist */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Step 2 &bull; Adjustments Needed</div>
                <h3 style={{ fontSize: 18, marginBottom: 14 }}>Select Specific Modifications</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {ALTERATION_TYPES.map((a) => {
                    const isChecked = selectedAlterations.includes(a.id);
                    return (
                      <div
                        key={a.id}
                        onClick={() => toggleAlteration(a.id)}
                        style={{
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-sm)',
                          border: isChecked ? '1.5px solid var(--brass)' : '1px solid var(--border)',
                          background: isChecked ? 'var(--brass-light)' : '#FFFFFF',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            style={{ width: 16, height: 16, accentColor: 'var(--thread)' }}
                          />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{a.label}</div>
                            <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Typical turnaround: {a.time}</div>
                          </div>
                        </div>

                        <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>
                          +₹{a.charge}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="field" style={{ marginTop: 18, marginBottom: 0 }}>
                  <label>Specific Fitting Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="e.g., Shorten hem by exactly 1.5 inches; take in waist by 1 inch while keeping pockets intact."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              {/* Step 3: Pickup Address */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Step 3 &bull; Pickup &amp; Return</div>
                <h3 style={{ fontSize: 18, marginBottom: 14 }}>Doorstep Courier Location</h3>
                <div className="field">
                  <label>Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="House / Flat No, Street, Landmark"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label>City</label>
                    <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Contact Phone</label>
                    <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>

                <div className="field" style={{ marginBottom: 0 }}>
                  <label>Preferred Pickup Date</label>
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: Tailor & Pricing Summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="card" style={{ padding: 24, position: 'sticky', top: 96 }}>
                <div className="eyebrow">Sartorial Summary</div>
                <h3 style={{ fontSize: 18, marginBottom: 16 }}>Order &amp; Billing Breakdown</h3>

                <div className="field">
                  <label>Assigned Alteration Specialist</label>
                  <select
                    value={selectedTailorId}
                    onChange={(e) => setSelectedTailorId(e.target.value)}
                    style={{ fontSize: 13.5 }}
                  >
                    {tailors.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.user?.name} — {t.location?.city} (★ {t.ratingAverage || 4.7})
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5, margin: '18px 0', borderTop: '1px dashed var(--border)', paddingTop: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Garment:</span>
                    <strong>{selectedGarment.name}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Modifications ({selectedAlterations.length}):</span>
                    <span>₹{alterationsSubtotal}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                      <input
                        type="checkbox"
                        checked={isExpress}
                        onChange={(e) => setIsExpress(e.target.checked)}
                      />
                      <span>⚡ Express 24-Hour Return</span>
                    </label>
                    <span>{isExpress ? '+₹120' : 'Free (48h)'}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                    <span>🛡️ Platform Fit Mediation</span>
                    <span>Included</span>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>
                    <span>Estimated Total:</span>
                    <span style={{ color: 'var(--thread)' }}>₹{totalCharge}</span>
                  </div>
                </div>

                {error && (
                  <div style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 14 }}>
                    {error}
                  </div>
                )}

                {!user && (
                  <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 12px', fontSize: 12.5, color: '#991B1B', marginBottom: 12 }}>
                    Account verification / sign-in is required before booking an alteration pickup.
                  </div>
                )}

                <button type="submit" disabled={submitting} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  {submitting ? 'Scheduling Pickup...' : user ? 'Book Alteration Pickup ✂️' : 'Sign In & Book Alteration →'}
                </button>

                <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: 'var(--ink-muted)' }}>
                  ✓ 100% Free re-alteration if the fit is not as requested.
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
