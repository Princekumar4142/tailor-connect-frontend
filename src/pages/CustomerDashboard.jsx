import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders, raiseDispute, reorderOrder, getMeasurementProfiles, saveMeasurementProfile, deleteMeasurementProfile, getMyAppointments } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

const STAGES = ['Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered'];

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'measurements' | 'appointments'

  const [orders, setOrders] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dispute modal
  const [disputeOrderId, setDisputeOrderId] = useState(null);
  const [disputeReason, setDisputeReason] = useState('');
  const [submittingDispute, setSubmittingDispute] = useState(false);

  // New Measurement Profile modal
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileLabel, setProfileLabel] = useState('');
  const [recipientName, setRecipientName] = useState('Self');
  const [profileChest, setProfileChest] = useState('');
  const [profileWaist, setProfileWaist] = useState('');
  const [profileHip, setProfileHip] = useState('');
  const [profileShoulder, setProfileShoulder] = useState('');
  const [profileInseam, setProfileInseam] = useState('');
  const [profileSleeve, setProfileSleeve] = useState('');

  const loadData = () => {
    setLoading(true);
    Promise.all([getMyOrders(), getMeasurementProfiles(), getMyAppointments()])
      .then(([ordRes, profRes, appRes]) => {
        setOrders(ordRes.data.orders || []);
        setProfiles(profRes.data.profiles || []);
        setAppointments(appRes.data.appointments || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRaiseDispute = async (e) => {
    e.preventDefault();
    if (!disputeReason.trim()) return;
    setSubmittingDispute(true);
    try {
      await raiseDispute(disputeOrderId, { reason: disputeReason });
      alert('Dispute raised. TailorConnect platform mediation team has been assigned to coordinate free alterations or refunds.');
      setDisputeOrderId(null);
      setDisputeReason('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to raise dispute');
    } finally {
      setSubmittingDispute(false);
    }
  };

  const handleReorder = async (orderId) => {
    if (!window.confirm('Place an instant 1-click reorder using the exact same body measurements and style specifications?')) return;
    try {
      await reorderOrder(orderId);
      alert('Reorder placed successfully! Check your active orders list.');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error processing reorder');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await saveMeasurementProfile({
        label: profileLabel || 'Standard Fit',
        recipientName,
        chest: Number(profileChest) || 0,
        waist: Number(profileWaist) || 0,
        hip: Number(profileHip) || 0,
        shoulder: Number(profileShoulder) || 0,
        inseam: Number(profileInseam) || 0,
        sleeveLength: Number(profileSleeve) || 0,
      });
      alert('Measurement profile saved!');
      setShowProfileModal(false);
      setProfileLabel('');
      setProfileChest('');
      setProfileWaist('');
      setProfileHip('');
      setProfileShoulder('');
      setProfileInseam('');
      setProfileSleeve('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving measurement profile');
    }
  };

  const handleDeleteProfile = async (id) => {
    if (!window.confirm('Delete this measurement profile?')) return;
    try {
      await deleteMeasurementProfile(id);
      loadData();
    } catch (err) {
      alert('Failed to delete profile');
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Welcome Banner */}
        <div
          className="card"
          style={{
            padding: 32,
            borderRadius: 'var(--radius-xl)',
            background: 'linear-gradient(135deg, #1C1917 0%, #2A241C 100%)',
            color: '#FFFFFF',
            marginBottom: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 20,
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div>
            <span className="tape-badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', borderColor: 'transparent' }}>
              Customer Portal
            </span>
            <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(26px, 3.2vw, 36px)', marginTop: 8, marginBottom: 6, fontWeight: 700 }}>
              Welcome back, {user?.name || 'Customer'}!
            </h1>
            <p style={{ color: '#D6CDC0', fontSize: 15, margin: 0 }}>
              Track custom stitching progress, manage saved measurement profiles, and view scheduled fitting sessions.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/tailors" className="btn btn-primary btn-pill">
              ✂️ Book New Fitting
            </Link>
            <Link to="/virtual-try-on" className="btn btn-outline btn-pill" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}>
              🎨 3D Studio
            </Link>
          </div>
        </div>

        {/* Tab Controls */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            borderBottom: '1.5px solid var(--border)',
            paddingBottom: 16,
            marginBottom: 32,
          }}
        >
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'orders' ? 'var(--thread)' : 'transparent',
              color: activeTab === 'orders' ? '#FFFFFF' : 'var(--ink-secondary)',
              fontWeight: 700,
              fontSize: 14.5,
              transition: 'all 0.2s',
            }}
          >
            📦 Active Orders &amp; Fittings ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('measurements')}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'measurements' ? 'var(--thread)' : 'transparent',
              color: activeTab === 'measurements' ? '#FFFFFF' : 'var(--ink-secondary)',
              fontWeight: 700,
              fontSize: 14.5,
              transition: 'all 0.2s',
            }}
          >
            📏 Saved Measurements ({profiles.length})
          </button>

          <button
            onClick={() => setActiveTab('appointments')}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'appointments' ? 'var(--thread)' : 'transparent',
              color: activeTab === 'appointments' ? '#FFFFFF' : 'var(--ink-secondary)',
              fontWeight: 700,
              fontSize: 14.5,
              transition: 'all 0.2s',
            }}
          >
            📅 Doorstep Appointments ({appointments.length})
          </button>
        </div>

        {/* TAB 1: ORDERS & TRACKING */}
        {activeTab === 'orders' && (
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' }}>
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: 44, marginBottom: 12 }}>🧵</div>
                <h3 style={{ fontSize: 20, marginBottom: 8 }}>No custom orders yet</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
                  Explore top-rated master tailors in your city to order your first custom-fitted garment.
                </p>
                <Link to="/tailors" className="btn btn-primary btn-pill">
                  Explore Master Tailors
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {orders.map((order) => {
                  const currentIdx = STAGES.indexOf(order.status);
                  return (
                    <div
                      key={order._id}
                      className="card"
                      style={{
                        padding: 28,
                        borderRadius: 'var(--radius-lg)',
                        border: '1.5px solid var(--border)',
                        background: '#FFFFFF',
                      }}
                    >
                      {/* Top Bar */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700 }}>
                              {order.serviceType || 'Custom Bespoke Outfit'}
                            </h3>
                            <span className={`badge badge--status-${order.status}`}>
                              {order.status}
                            </span>
                          </div>
                          <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                            Order #{order._id.slice(-6).toUpperCase()} &bull; Tailor: <strong>{order.tailor?.user?.name || 'Master Tailor'}</strong> &bull; Date: {new Date(order.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: 11, color: 'var(--ink-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Total Paid</span>
                          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--thread)' }}>
                            ₹{order.totalAmount || 0}
                          </div>
                        </div>
                      </div>

                      {/* Figma Timeline Progress Bar */}
                      <div
                        style={{
                          background: 'var(--bg-subtle)',
                          borderRadius: 'var(--radius-md)',
                          padding: '20px 24px',
                          marginBottom: 20,
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 16 }}>
                          Live Crafting Progress
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
                          {STAGES.map((stage, idx) => {
                            const isDone = currentIdx >= idx;
                            const isCurrent = currentIdx === idx;
                            return (
                              <div
                                key={stage}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  zIndex: 1,
                                  flex: 1,
                                  textAlign: 'center',
                                }}
                              >
                                <div
                                  style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: '50%',
                                    background: isDone ? 'var(--thread)' : '#FFFFFF',
                                    color: isDone ? '#FFFFFF' : 'var(--ink-muted)',
                                    border: isDone ? '2px solid var(--thread)' : '2px solid var(--border-strong)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 13,
                                    fontWeight: 700,
                                    marginBottom: 8,
                                    boxShadow: isCurrent ? '0 0 0 4px var(--thread-glow)' : 'none',
                                  }}
                                >
                                  {isDone ? '✓' : idx + 1}
                                </div>
                                <span style={{ fontSize: 12, fontWeight: isCurrent ? 700 : 500, color: isCurrent ? 'var(--thread)' : 'var(--ink-secondary)' }}>
                                  {stage}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Order Specifications */}
                      {order.garmentSpecs && (
                        <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 18, background: 'var(--bg)', padding: '12px 16px', borderRadius: 'var(--radius-sm)' }}>
                          <strong>Specifications:</strong> {order.garmentSpecs.fabric ? `Fabric: ${order.garmentSpecs.fabric}` : ''} {order.garmentSpecs.lapel ? `• Lapel: ${order.garmentSpecs.lapel}` : ''} {order.garmentSpecs.fit ? `• Fit: ${order.garmentSpecs.fit}` : ''}
                        </div>
                      )}

                      {/* Action buttons */}
                      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleReorder(order._id)}
                          className="btn btn-outline btn-sm btn-pill"
                        >
                          🔁 1-Click Reorder
                        </button>

                        <button
                          onClick={() => setDisputeOrderId(order._id)}
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--danger)' }}
                        >
                          ⚖️ Free Alteration / Dispute
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MEASUREMENTS */}
        {activeTab === 'measurements' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700 }}>Saved Measurement Profiles</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: 14, margin: 0 }}>
                  Save your exact 9-point body measurements once for effortless instant reorders.
                </p>
              </div>
              <button onClick={() => setShowProfileModal(true)} className="btn btn-primary btn-pill">
                + New Measurement Profile
              </button>
            </div>

            {profiles.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📏</div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>No measurement profiles saved</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
                  Add your sizing profile now or book a master tailor doorstep measurement session.
                </p>
                <button onClick={() => setShowProfileModal(true)} className="btn btn-primary btn-pill">
                  Add Measurements
                </button>
              </div>
            ) : (
              <div className="grid-3">
                {profiles.map((p) => (
                  <div
                    key={p._id}
                    className="card"
                    style={{
                      padding: 24,
                      borderRadius: 'var(--radius-lg)',
                      border: '1.5px solid var(--border)',
                      background: '#FFFFFF',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                      <div>
                        <h4 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{p.label || 'Standard Fit'}</h4>
                        <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>For: {p.recipientName || 'Self'}</span>
                      </div>
                      <button onClick={() => handleDeleteProfile(p._id)} style={{ color: 'var(--danger)', fontSize: 14, background: 'none' }}>
                        🗑️
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 13, background: 'var(--bg-subtle)', padding: 14, borderRadius: 'var(--radius-sm)' }}>
                      <div>Chest: <strong>{p.chest || '-'} in</strong></div>
                      <div>Waist: <strong>{p.waist || '-'} in</strong></div>
                      <div>Hip: <strong>{p.hip || '-'} in</strong></div>
                      <div>Shoulder: <strong>{p.shoulder || '-'} in</strong></div>
                      <div>Sleeve: <strong>{p.sleeveLength || '-'} in</strong></div>
                      <div>Inseam: <strong>{p.inseam || '-'} in</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700 }}>Doorstep Fitting Appointments</h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: 14, margin: 0 }}>
                Master tailor home measurement visits and scheduled trial fittings.
              </p>
            </div>

            {appointments.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📅</div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>No appointments scheduled</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
                  Book a master tailor to visit your address with measuring tapes and luxury fabric swatches.
                </p>
                <Link to="/tailors" className="btn btn-primary btn-pill">
                  Schedule Home Visit
                </Link>
              </div>
            ) : (
              <div className="grid-2">
                {appointments.map((app) => (
                  <div
                    key={app._id}
                    className="card"
                    style={{
                      padding: 24,
                      borderRadius: 'var(--radius-lg)',
                      border: '1.5px solid var(--border)',
                      background: '#FFFFFF',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                      <div>
                        <h4 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Doorstep Measurement Visit</h4>
                        <span style={{ fontSize: 13, color: 'var(--thread)', fontWeight: 600 }}>
                          Tailor: {app.tailor?.user?.name || 'Master Craftsman'}
                        </span>
                      </div>
                      <span className="badge badge--status-Accepted">{app.status || 'Confirmed'}</span>
                    </div>

                    <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                      <div>🗓️ <strong>Date:</strong> {app.date ? new Date(app.date).toLocaleDateString() : 'Scheduled'}</div>
                      <div>⏰ <strong>Slot:</strong> {app.timeSlot || '10:00 AM - 12:00 PM'}</div>
                      <div>📍 <strong>Address:</strong> {app.address?.street}, {app.address?.city}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Modal: New Measurement Profile */}
        {showProfileModal && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2000,
              padding: 20,
            }}
          >
            <div
              className="card"
              style={{
                width: '100%',
                maxWidth: 480,
                padding: 28,
                borderRadius: 'var(--radius-lg)',
                background: '#FFFFFF',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 19, fontWeight: 700 }}>Add Measurement Profile</h3>
                <button onClick={() => setShowProfileModal(false)} style={{ background: 'none', fontSize: 18 }}>✕</button>
              </div>

              <form onSubmit={handleSaveProfile}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                  <div className="field">
                    <label>Profile Label</label>
                    <input
                      type="text"
                      placeholder="e.g. Formal Suit Fit"
                      value={profileLabel}
                      onChange={(e) => setProfileLabel(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label>Recipient Name</label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
                  <div className="field">
                    <label>Chest (in)</label>
                    <input type="number" value={profileChest} onChange={(e) => setProfileChest(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Waist (in)</label>
                    <input type="number" value={profileWaist} onChange={(e) => setProfileWaist(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Hip (in)</label>
                    <input type="number" value={profileHip} onChange={(e) => setProfileHip(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Shoulder</label>
                    <input type="number" value={profileShoulder} onChange={(e) => setProfileShoulder(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Inseam</label>
                    <input type="number" value={profileInseam} onChange={(e) => setProfileInseam(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Sleeve</label>
                    <input type="number" value={profileSleeve} onChange={(e) => setProfileSleeve(e.target.value)} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setShowProfileModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" className="btn btn-primary btn-sm btn-pill">Save Measurements</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Dispute / Free Alteration */}
        {disputeOrderId && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2000,
              padding: 20,
            }}
          >
            <div
              className="card"
              style={{
                width: '100%',
                maxWidth: 480,
                padding: 28,
                borderRadius: 'var(--radius-lg)',
                background: '#FFFFFF',
              }}
            >
              <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8 }}>Request Free Alteration or Mediation</h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 13.5, marginBottom: 18 }}>
                Under our <strong>100% Fit Guarantee</strong>, if you are not delighted with your custom fit, our platform arranges a free doorstep correction or refund.
              </p>

              <form onSubmit={handleRaiseDispute}>
                <div className="field">
                  <label>Describe the fit or finish issue</label>
                  <textarea
                    rows={4}
                    placeholder="e.g. Sleeves are 0.5 inches too long, or waist needs 1 inch tapering..."
                    value={disputeReason}
                    onChange={(e) => setDisputeReason(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setDisputeOrderId(null)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" disabled={submittingDispute} className="btn btn-primary btn-sm btn-pill">
                    {submittingDispute ? 'Submitting...' : 'Submit Request'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
