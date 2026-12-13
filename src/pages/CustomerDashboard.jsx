import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getMyOrders,
  raiseDispute,
  reorderOrder,
  getMeasurementProfiles,
  saveMeasurementProfile,
  deleteMeasurementProfile,
  getMyAppointments,
  addTailorReview,
  createRazorpayOrderApi,
  verifyRazorpayPaymentApi,
} from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { ScissorsIcon, CameraIcon, RulerIcon, CalendarIcon, CheckIcon, CloseIcon, HeartIcon } from '../components/Icons';

const STAGES = ['Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered'];

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');

  const [orders, setOrders] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [disputeOrderId, setDisputeOrderId] = useState(null);
  const [disputeReason, setDisputeReason] = useState('');
  const [submittingDispute, setSubmittingDispute] = useState(false);

  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [payingOrderId, setPayingOrderId] = useState(null);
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
      alert('Dispute raised. TailorConnect mediation team has been assigned.');
      setDisputeOrderId(null);
      setDisputeReason('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to raise dispute');
    } finally {
      setSubmittingDispute(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewTarget?.tailor?._id) return;
    setSubmittingReview(true);
    try {
      await addTailorReview(reviewTarget.tailor._id, {
        rating: reviewRating,
        comment: reviewComment.trim() || 'Great custom stitching and fit!',
        order: reviewTarget._id,
      });
      alert('Thank you! Your verified review has been published.');
      setReviewTarget(null);
      setReviewRating(5);
      setReviewComment('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleReorder = async (orderId) => {
    if (!window.confirm('Place an instant 1-click reorder using the same measurements and specifications?')) return;
    try {
      await reorderOrder(orderId);
      alert('Reorder placed successfully.');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error processing reorder');
    }
  };

  const handlePayNowRazorpay = async (order) => {
    if (!window.Razorpay) {
      alert('Razorpay checkout is loading. Please try again in a second.');
      return;
    }
    setPayingOrderId(order._id);
    try {
      const { data: rzpInit } = await createRazorpayOrderApi({ orderId: order._id });
      const rzp = new window.Razorpay({
        key: rzpInit.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: rzpInit.amount,
        currency: rzpInit.currency || 'INR',
        name: 'TailorConnect',
        description: `${order.garmentType || 'Custom Outfit'}`,
        order_id: rzpInit.razorpayOrderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || '',
        },
        theme: { color: '#5B2E8A' },
        handler: async (response) => {
          await verifyRazorpayPaymentApi({ ...response, orderId: order._id });
          setPayingOrderId(null);
          loadData();
        },
        modal: {
          ondismiss: () => setPayingOrderId(null),
        },
      });
      rzp.open();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not initialize Razorpay checkout');
      setPayingOrderId(null);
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
          className="flex-between"
          style={{
            padding: 'clamp(22px, 3vw, 32px)',
            borderRadius: 'var(--radius-md)',
            background: '#3A1E58',
            color: '#FFFFFF',
            marginBottom: 24,
          }}
        >
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#CBBF81' }}>
              Client Account
            </span>
            <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(22px, 3vw, 32px)', marginTop: 6, marginBottom: 6, fontWeight: 700 }}>
              Welcome back, {user?.name || 'Customer'}
            </h1>
            <p style={{ color: '#D1DCE0', fontSize: 14, margin: 0 }}>
              Track active stitching stages, manage saved sizing profiles, and view doorstep fittings.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/tailors" className="btn btn-primary btn-pill">
              <ScissorsIcon size={15} />
              <span>New Commission</span>
            </Link>
            <Link to="/saved" className="btn btn-outline btn-pill" style={{ background: 'transparent', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.35)' }}>
              <HeartIcon size={15} />
              <span>Saved Designs</span>
            </Link>
            <Link to="/virtual-try-on" className="btn btn-outline btn-pill" style={{ background: 'transparent', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.35)' }}>
              <CameraIcon size={15} />
              <span>3D Try-On</span>
            </Link>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="dash-tabs">
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'orders' ? '#5B2E8A' : 'transparent',
              color: activeTab === 'orders' ? '#FFFFFF' : 'var(--ink-secondary)',
              fontWeight: 600,
              fontSize: 13.5,
            }}
          >
            Orders &amp; Progress ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('measurements')}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'measurements' ? '#5B2E8A' : 'transparent',
              color: activeTab === 'measurements' ? '#FFFFFF' : 'var(--ink-secondary)',
              fontWeight: 600,
              fontSize: 13.5,
            }}
          >
            Measurements ({profiles.length})
          </button>

          <button
            onClick={() => setActiveTab('appointments')}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'appointments' ? '#5B2E8A' : 'transparent',
              color: activeTab === 'appointments' ? '#FFFFFF' : 'var(--ink-secondary)',
              fontWeight: 600,
              fontSize: 13.5,
            }}
          >
            Doorstep Visits ({appointments.length})
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' }}>Loading orders…</div>
            ) : orders.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
                <h3 style={{ fontSize: 19, marginBottom: 8 }}>No orders yet</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20, fontSize: 14 }}>
                  Explore verified master tailors in your city to commission your first fitted garment.
                </p>
                <Link to="/tailors" className="btn btn-primary btn-pill">
                  Explore Master Tailors
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {orders.map((order) => {
                  const currentIdx = STAGES.indexOf(order.status);
                  return (
                    <div key={order._id} className="card" style={{ padding: 24, borderRadius: 'var(--radius-lg)', background: '#FFFFFF' }}>
                      <div className="flex-between" style={{ alignItems: 'flex-start', marginBottom: 18 }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                            <h3 style={{ fontSize: 17.5, fontWeight: 600 }}>
                              {order.garmentType || order.serviceType || 'Custom Bespoke Outfit'}
                            </h3>
                            <span className={`badge badge--status-${order.status.replace(/\s+/g, '')}`}>{order.status}</span>
                          </div>
                          <div className="num" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                            Order #{order._id.slice(-6).toUpperCase()} &bull; Tailor: <strong>{order.tailor?.user?.name || 'Master Tailor'}</strong> &bull; {new Date(order.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: 10.5, color: 'var(--ink-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total</span>
                          <div className="num" style={{ fontSize: 19, fontWeight: 700, color: '#3A1E58' }}>
                            ₹{order.price || order.totalAmount || 0}
                          </div>
                          <span
                            style={{
                              display: 'inline-block',
                              marginTop: 4,
                              padding: '2px 8px',
                              borderRadius: 99,
                              fontSize: 10.5,
                              fontWeight: 700,
                              background: order.payment?.status === 'paid' ? '#DCFCE7' : '#FEF3C7',
                              color: order.payment?.status === 'paid' ? '#166534' : '#92400E',
                            }}
                          >
                            {order.payment?.status === 'paid'
                              ? 'Paid Online (Razorpay)'
                              : order.payment?.method === 'razorpay'
                              ? 'Payment Pending'
                              : 'Pay on Delivery'}
                          </span>
                        </div>
                      </div>

                      {/* Stage Timeline */}
                      <div
                        style={{
                          background: 'var(--bg)',
                          borderRadius: 'var(--radius-md)',
                          padding: '18px 16px',
                          marginBottom: 18,
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)', marginBottom: 14 }}>
                          Tailoring Stage
                        </div>

                        <div className="progress-stages">
                          {STAGES.map((stage, idx) => {
                            const isDone = currentIdx >= idx;
                            const isCurrent = currentIdx === idx;
                            return (
                              <div key={stage} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div
                                  style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: '50%',
                                    background: isDone ? '#5B2E8A' : '#FFFFFF',
                                    color: isDone ? '#FFFFFF' : 'var(--ink-muted)',
                                    border: isDone ? '1.5px solid #5B2E8A' : '1.5px solid var(--border-strong)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 12,
                                    fontWeight: 600,
                                    marginBottom: 6,
                                  }}
                                >
                                  {isDone ? <CheckIcon size={13} /> : idx + 1}
                                </div>
                                <span style={{ fontSize: 11.5, fontWeight: isCurrent ? 600 : 500, color: isCurrent ? 'var(--ink)' : 'var(--ink-muted)' }}>
                                  {stage}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {order.referenceImages?.length > 0 && (
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                          {order.referenceImages.map((src, i) => (
                            <a key={i} href={src} target="_blank" rel="noopener noreferrer">
                              <img
                                src={src}
                                alt={`Attachment ${i + 1}`}
                                style={{ width: 54, height: 54, objectFit: 'cover', borderRadius: 8, border: '1px solid #DFD9EA' }}
                              />
                            </a>
                          ))}
                        </div>
                      )}

                      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                        {order.payment?.status !== 'paid' && order.status !== 'Cancelled' && (
                          <button
                            type="button"
                            onClick={() => handlePayNowRazorpay(order)}
                            disabled={payingOrderId === order._id}
                            className="btn btn-primary btn-sm btn-pill"
                          >
                            {payingOrderId === order._id ? 'Opening Checkout...' : `Pay ₹${order.price} via Razorpay`}
                          </button>
                        )}
                        {order.status === 'Delivered' && order.tailor?._id && (
                          <button
                            onClick={() => {
                              setReviewTarget(order);
                              setReviewRating(5);
                              setReviewComment('');
                            }}
                            className="btn btn-primary btn-sm btn-pill"
                          >
                            Rate Tailor &amp; Fit
                          </button>
                        )}
                        <button onClick={() => handleReorder(order._id)} className="btn btn-outline btn-sm btn-pill">
                          1-Click Reorder
                        </button>
                        <button onClick={() => setDisputeOrderId(order._id)} className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }}>
                          Request Alteration / Mediation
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
            <div className="flex-between" style={{ marginBottom: 24 }}>
              <div>
                <h3 style={{ fontSize: 19, fontWeight: 600 }}>Saved Measurement Profiles</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: 13.5, margin: 0 }}>
                  Reuse exact anatomical sizes across commissions.
                </p>
              </div>
              <button onClick={() => setShowProfileModal(true)} className="btn btn-primary btn-pill btn-sm">
                + Add Profile
              </button>
            </div>

            {profiles.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'inline-flex', color: 'var(--ink-muted)', marginBottom: 10 }}><RulerIcon size={28} /></div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>No profiles saved</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20, fontSize: 14 }}>
                  Save your body measurements once to enable instant reorders.
                </p>
                <button onClick={() => setShowProfileModal(true)} className="btn btn-primary btn-pill">
                  Add Measurements
                </button>
              </div>
            ) : (
              <div className="grid-3">
                {profiles.map((p) => (
                  <div key={p._id} className="card" style={{ padding: 22, borderRadius: 'var(--radius-md)', background: '#FFFFFF' }}>
                    <div className="flex-between" style={{ alignItems: 'flex-start', marginBottom: 14 }}>
                      <div>
                        <h4 style={{ fontSize: 16, fontWeight: 600 }}>{p.label || 'Standard Fit'}</h4>
                        <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>For: {p.recipientName || 'Self'}</span>
                      </div>
                      <button onClick={() => handleDeleteProfile(p._id)} style={{ color: 'var(--danger)', fontSize: 12, fontWeight: 600, background: 'none' }}>
                        Remove
                      </button>
                    </div>

                    <div className="form-grid-2 num" style={{ fontSize: 13, background: 'var(--bg)', padding: 14, borderRadius: 'var(--radius-sm)' }}>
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
              <h3 style={{ fontSize: 19, fontWeight: 600 }}>Doorstep Fitting Appointments</h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: 13.5, margin: 0 }}>
                Master tailor visits for measurements and trial checks.
              </p>
            </div>

            {appointments.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'inline-flex', color: 'var(--ink-muted)', marginBottom: 10 }}><CalendarIcon size={28} /></div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>No appointments scheduled</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20, fontSize: 14 }}>
                  Book a master tailor to visit your residence with swatch kits.
                </p>
                <Link to="/tailors" className="btn btn-primary btn-pill">
                  Schedule Visit
                </Link>
              </div>
            ) : (
              <div className="grid-2">
                {appointments.map((app) => (
                  <div key={app._id} className="card" style={{ padding: 22, borderRadius: 'var(--radius-md)', background: '#FFFFFF' }}>
                    <div className="flex-between" style={{ alignItems: 'flex-start', marginBottom: 14 }}>
                      <div>
                        <h4 style={{ fontSize: 16, fontWeight: 600 }}>Doorstep Measurement Visit</h4>
                        <span style={{ fontSize: 13, color: 'var(--brass)', fontWeight: 600 }}>
                          Tailor: {app.tailor?.user?.name || 'Master Craftsman'}
                        </span>
                      </div>
                      <span className="badge badge--status-Accepted">{app.status || 'Confirmed'}</span>
                    </div>

                    <div className="num" style={{ fontSize: 13.5, color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div><strong>Date:</strong> {app.date ? new Date(app.date).toLocaleDateString() : 'Scheduled'}</div>
                      <div><strong>Slot:</strong> {app.timeSlot || '10:00 AM - 12:00 PM'}</div>
                      <div><strong>Address:</strong> {app.address?.street}, {app.address?.city}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Modal: New Measurement Profile */}
        {showProfileModal && (
          <div className="modal-overlay">
            <div className="modal-card">
              <div className="flex-between" style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600 }}>Add Measurement Profile</h3>
                <button onClick={() => setShowProfileModal(false)} style={{ background: 'none', padding: 4 }}><CloseIcon size={18} /></button>
              </div>

              <form onSubmit={handleSaveProfile}>
                <div className="form-grid-2" style={{ marginBottom: 8 }}>
                  <div className="field">
                    <label>Profile Label</label>
                    <input type="text" placeholder="e.g. Formal Suit Fit" value={profileLabel} onChange={(e) => setProfileLabel(e.target.value)} required />
                  </div>
                  <div className="field">
                    <label>Recipient</label>
                    <input type="text" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
                  </div>
                </div>

                <div className="form-grid-3" style={{ marginBottom: 18 }}>
                  <div className="field"><label>Chest (in)</label><input type="number" value={profileChest} onChange={(e) => setProfileChest(e.target.value)} /></div>
                  <div className="field"><label>Waist (in)</label><input type="number" value={profileWaist} onChange={(e) => setProfileWaist(e.target.value)} /></div>
                  <div className="field"><label>Hip (in)</label><input type="number" value={profileHip} onChange={(e) => setProfileHip(e.target.value)} /></div>
                  <div className="field"><label>Shoulder</label><input type="number" value={profileShoulder} onChange={(e) => setProfileShoulder(e.target.value)} /></div>
                  <div className="field"><label>Inseam</label><input type="number" value={profileInseam} onChange={(e) => setProfileInseam(e.target.value)} /></div>
                  <div className="field"><label>Sleeve</label><input type="number" value={profileSleeve} onChange={(e) => setProfileSleeve(e.target.value)} /></div>
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setShowProfileModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" className="btn btn-primary btn-sm btn-pill">Save Profile</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Verified Tailor Rating */}
        {reviewTarget && (
          <div className="modal-overlay">
            <div className="modal-card">
              <div className="flex-between" style={{ marginBottom: 12 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Rate Your Fitting &amp; Tailor</h3>
                <button type="button" onClick={() => setReviewTarget(null)} style={{ background: 'none', padding: 4 }}><CloseIcon size={18} /></button>
              </div>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 13.5, marginBottom: 16 }}>
                Share how well <strong>{reviewTarget.tailor?.user?.name || 'the master tailor'}</strong> crafted your <strong>{reviewTarget.garmentType}</strong>.
              </p>

              <form onSubmit={handleSubmitReview}>
                <div className="field">
                  <label>Star Rating</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="btn btn-sm btn-pill"
                        style={{
                          background: reviewRating >= star ? '#FFCE32' : '#F1F5F9',
                          color: '#002F34',
                          borderColor: reviewRating >= star ? '#F59E0B' : '#D8DFE6',
                          fontWeight: 700,
                        }}
                      >
                        {star} ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label>Review Comment</label>
                  <textarea
                    rows={3}
                    placeholder="Comment on shoulder drape, stitching cleanliness, and delivery timing..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setReviewTarget(null)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" disabled={submittingReview} className="btn btn-primary btn-sm btn-pill">
                    {submittingReview ? 'Submitting...' : 'Publish Review'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Dispute */}
        {disputeOrderId && (
          <div className="modal-overlay">
            <div className="modal-card">
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Request Adjustment or Mediation</h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 13.5, marginBottom: 18 }}>
                Under the 100% Fit Guarantee, our team coordinates complimentary adjustments or refunds if your fit is off.
              </p>

              <form onSubmit={handleRaiseDispute}>
                <div className="field">
                  <label>Fit or Finish Notes</label>
                  <textarea rows={4} placeholder="Describe sleeve, shoulder, or waist adjustments needed…" value={disputeReason} onChange={(e) => setDisputeReason(e.target.value)} required />
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setDisputeOrderId(null)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" disabled={submittingDispute} className="btn btn-primary btn-sm btn-pill">
                    {submittingDispute ? 'Submitting…' : 'Submit Request'}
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
