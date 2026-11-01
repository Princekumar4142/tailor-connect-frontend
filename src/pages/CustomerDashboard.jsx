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
      alert('Dispute raised. ThreadCraft platform mediation team has been assigned to coordinate corrections or refunds.');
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
    if (!window.confirm('Place an instant 1-click reorder using the exact same measurements and specifications?')) return;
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
      alert(err.response?.data?.message || 'Error saving profile');
    }
  };

  const handleDeleteProfile = async (id) => {
    if (!window.confirm('Delete this saved measurement profile?')) return;
    try {
      await deleteMeasurementProfile(id);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="eyebrow">Customer Atelier Dashboard</div>
            <h1 style={{ fontSize: 32, marginTop: 4 }}>Welcome, {user?.name || 'Customer'}</h1>
            <p style={{ color: 'var(--ink-muted)', fontSize: 14.5, margin: 0 }}>
              Track live garment stages, manage saved body measurements, and access platform dispute mediation.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/tailors" className="btn btn-outline btn-sm">
              Find More Tailors
            </Link>
            <Link to="/virtual-try-on" className="btn btn-primary btn-sm">
              ✨ New Virtual Try-On
            </Link>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div style={{ display: 'flex', gap: 12, borderBottom: '1px solid var(--border)', paddingBottom: 12, marginBottom: 28 }}>
          <button
            onClick={() => setActiveTab('orders')}
            className={`btn btn-sm ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
          >
            📦 My Orders &amp; Stitches ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('measurements')}
            className={`btn btn-sm ${activeTab === 'measurements' ? 'btn-primary' : 'btn-outline'}`}
          >
            📏 Saved Measurements (Easy Reorders) ({profiles.length})
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`btn btn-sm ${activeTab === 'appointments' ? 'btn-primary' : 'btn-outline'}`}
          >
            🏡 At-Home Fitting Visits ({appointments.length})
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' }}>Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>🧵</div>
                <h3 style={{ fontSize: 20, marginBottom: 8 }}>No active custom orders yet</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
                  Browse master tailors in Bhagalpur &amp; Patna to commission your first bespoke piece.
                </p>
                <Link to="/tailors" className="btn btn-primary">Find a Tailor Now ✂️</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {orders.map((order) => {
                  const stageIndex = STAGES.indexOf(order.status);

                  return (
                    <div
                      key={order._id}
                      className="card"
                      style={{
                        padding: 26,
                        border: '1.5px solid var(--border)',
                        background: '#FFFFFF',
                      }}
                    >
                      {/* Order Header */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <h3 style={{ fontSize: 19, color: 'var(--ink)' }}>{order.garmentType}</h3>
                            <span className={`badge badge--status-${order.status}`}>
                              {order.status}
                            </span>
                            {order.orderType === 'Alteration' && (
                              <span className="tape-badge" style={{ fontSize: 11 }}>Alteration Service</span>
                            )}
                          </div>
                          <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                            Order #{order._id.slice(-6).toUpperCase()} &bull; Tailor: <strong>{order.tailor?.user?.name || 'Master Tailor'}</strong> &bull; Placed: {new Date(order.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--thread)' }}>
                            ₹{order.price || order.pricingBreakdown?.total || 750}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                            {order.fabricDetails ? 'Fabric included' : 'Customer Fabric'}
                          </div>
                        </div>
                      </div>

                      {/* 5-STAGE PROGRESS TIMELINE TRACKER */}
                      <div style={{ background: 'var(--bg)', padding: '16px 20px', borderRadius: 8, border: '1px solid var(--border)', marginBottom: 20 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 12 }}>
                          Sartorial Production Timeline:
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, position: 'relative' }}>
                          {STAGES.map((st, i) => {
                            const isDone = stageIndex >= i;
                            const isCurrent = stageIndex === i;

                            return (
                              <div key={st} style={{ textAlign: 'center' }}>
                                <div
                                  style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: '50%',
                                    margin: '0 auto 6px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 12,
                                    fontWeight: 700,
                                    background: isDone ? 'var(--thread)' : '#E2E8F0',
                                    color: isDone ? '#FFFFFF' : 'var(--ink-muted)',
                                    border: isCurrent ? '2px solid var(--brass)' : 'none',
                                  }}
                                >
                                  {isDone ? '✓' : i + 1}
                                </div>
                                <span style={{ fontSize: 11, fontWeight: isCurrent ? 700 : 500, color: isCurrent ? 'var(--thread)' : 'var(--ink-secondary)' }}>
                                  {st}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Details & Action buttons */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                        <div style={{ fontSize: 13, color: 'var(--ink-secondary)', maxWidth: 540 }}>
                          {order.description && <div><strong>Notes:</strong> {order.description}</div>}
                          {order.dispute?.isDisputed && (
                            <div style={{ color: 'var(--danger)', marginTop: 4, fontWeight: 600 }}>
                              ⚠️ Dispute Opened: "{order.dispute.reason}" {order.dispute.resolution && `(Resolution: ${order.dispute.resolution})`}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: 10 }}>
                          {/* Easy Reorder Button (Slide 11) */}
                          <button
                            onClick={() => handleReorder(order._id)}
                            className="btn btn-outline btn-sm"
                            title="1-Click Reorder this exact garment"
                          >
                            🔁 Easy Reorder
                          </button>

                          {/* Dispute Resolution (Slide 11) */}
                          {!order.dispute?.isDisputed && order.status !== 'Pending' && (
                            <button
                              onClick={() => {
                                setDisputeOrderId(order._id);
                                setDisputeReason('');
                              }}
                              className="btn btn-ghost btn-sm"
                              style={{ color: 'var(--danger)', fontSize: 12.5 }}
                            >
                              Raise Dispute ⚖️
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SAVED MEASUREMENTS (EASY REORDERS - SLIDE 11) */}
        {activeTab === 'measurements' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 20 }}>Digital Measurement Profiles</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: 14, margin: 0 }}>
                  Save fit profiles for yourself or family members to instantly reorder shirts, suits, and kurtas.
                </p>
              </div>

              <button onClick={() => setShowProfileModal(true)} className="btn btn-primary btn-sm">
                + New Measurement Profile
              </button>
            </div>

            <div className="grid-3">
              {profiles.map((p) => (
                <div key={p._id} className="card" style={{ padding: 22, border: '1.5px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <h4 style={{ fontSize: 17, color: 'var(--ink)' }}>{p.label}</h4>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>For: {p.recipientName}</div>
                    </div>
                    {p.isDefault && <span className="tape-badge" style={{ fontSize: 10 }}>Default</span>}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 13, color: 'var(--ink-secondary)', marginBottom: 16 }}>
                    <div>Chest: <strong>{p.chest}"</strong></div>
                    <div>Waist: <strong>{p.waist}"</strong></div>
                    <div>Hip: <strong>{p.hip}"</strong></div>
                    <div>Shoulder: <strong>{p.shoulder}"</strong></div>
                    <div>Inseam: <strong>{p.inseam}"</strong></div>
                    <div>Sleeve: <strong>{p.sleeveLength}"</strong></div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border)', paddingTop: 10 }}>
                    <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Unit: {p.unit}</span>
                    <button
                      onClick={() => handleDeleteProfile(p._id)}
                      style={{ background: 'none', border: 'none', color: 'var(--danger)', fontSize: 12, cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: AT-HOME FITTING VISITS (SLIDE 12) */}
        {activeTab === 'appointments' && (
          <div>
            <h3 style={{ fontSize: 20, marginBottom: 16 }}>Scheduled Doorstep Measurement Visits</h3>
            {appointments.length === 0 ? (
              <div className="card" style={{ padding: 36, textAlign: 'center' }}>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 14 }}>No scheduled at-home fitting appointments.</p>
                <Link to="/tailors" className="btn btn-outline btn-sm">Schedule with a Tailor</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {appointments.map((app) => (
                  <div key={app._id} className="card" style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--ink)' }}>
                        📅 {app.date} &bull; {app.timeSlot}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                        Doorstep Address: {app.address?.street}, {app.address?.city} &bull; Phone: {app.address?.phone}
                      </div>
                    </div>
                    <span className="badge" style={{ background: '#DEF7EC', color: '#03543F' }}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* DISPUTE RESOLUTION MODAL (SLIDE 11) */}
      {disputeOrderId && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(24, 35, 48, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 20,
          }}
        >
          <div className="card" style={{ maxWidth: 480, width: '100%', padding: 28, position: 'relative' }}>
            <button
              onClick={() => setDisputeOrderId(null)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 18 }}
            >
              ✕
            </button>

            <div className="eyebrow">Slide 11 &bull; Mediation Guarantee</div>
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>Raise Order Dispute</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 18 }}>
              If you are unhappy with the fit, stitching, or finish, our platform will mediate directly with the tailor for free corrections or a prompt refund.
            </p>

            <form onSubmit={handleRaiseDispute}>
              <div className="field">
                <label>Reason for Dispute / Fit Issue</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe the issue in detail: e.g. shoulder is too tight by 1 inch, wrong collar style, or fabric flaw..."
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" onClick={() => setDisputeOrderId(null)} className="btn btn-outline" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" disabled={submittingDispute} className="btn btn-primary" style={{ flex: 1 }}>
                  {submittingDispute ? 'Submitting...' : 'Submit to Mediation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW PROFILE MODAL */}
      {showProfileModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(24, 35, 48, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 20,
          }}
        >
          <div className="card" style={{ maxWidth: 500, width: '100%', padding: 28, position: 'relative' }}>
            <button
              onClick={() => setShowProfileModal(false)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 18 }}
            >
              ✕
            </button>

            <h2 style={{ fontSize: 20, marginBottom: 14 }}>Create Saved Measurement Profile</h2>

            <form onSubmit={handleSaveProfile}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 12 }}>
                <div className="field">
                  <label>Profile Label</label>
                  <input type="text" required placeholder="e.g. Wedding Suit Fit" value={profileLabel} onChange={(e) => setProfileLabel(e.target.value)} />
                </div>
                <div className="field">
                  <label>Person</label>
                  <input type="text" required value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                <div className="field">
                  <label>Chest (")</label>
                  <input type="number" step="0.1" value={profileChest} onChange={(e) => setProfileChest(e.target.value)} />
                </div>
                <div className="field">
                  <label>Waist (")</label>
                  <input type="number" step="0.1" value={profileWaist} onChange={(e) => setProfileWaist(e.target.value)} />
                </div>
                <div className="field">
                  <label>Hip (")</label>
                  <input type="number" step="0.1" value={profileHip} onChange={(e) => setProfileHip(e.target.value)} />
                </div>
                <div className="field">
                  <label>Shoulder (")</label>
                  <input type="number" step="0.1" value={profileShoulder} onChange={(e) => setProfileShoulder(e.target.value)} />
                </div>
                <div className="field">
                  <label>Inseam (")</label>
                  <input type="number" step="0.1" value={profileInseam} onChange={(e) => setProfileInseam(e.target.value)} />
                </div>
                <div className="field">
                  <label>Sleeve (")</label>
                  <input type="number" step="0.1" value={profileSleeve} onChange={(e) => setProfileSleeve(e.target.value)} />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 10 }}>
                Save Fit Profile
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
