import { useState, useEffect } from 'react';
import {
  getMyOrders,
  updateOrderStatus,
  getMyTailorProfile,
  updateMyTailorProfile,
  getMyAppointments,
  updateAppointmentStatus,
  uploadImageApi,
} from '../api/endpoints';
import { UploadIcon } from '../components/Icons';

const ORDER_STATUS_FLOW = ['Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered'];

export default function TailorDashboard() {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'appointments' | 'profile' | 'earnings'
  const [orders, setOrders] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [tailor, setTailor] = useState(null);
  const [loading, setLoading] = useState(true);

  // Profile Editor state
  const [summary, setSummary] = useState('');
  const [experience, setExperience] = useState(0);
  const [customStitchingRate, setCustomStitchingRate] = useState(550);
  const [alterationsRate, setAlterationsRate] = useState(120);
  const [hours, setHours] = useState('');
  const [address, setAddress] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [specialtiesText, setSpecialtiesText] = useState('');
  const [equipmentText, setEquipmentText] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');

  // Portfolio Work Uploader (Cloudinary)
  const [portfolioTitle, setPortfolioTitle] = useState('');
  const [portfolioCat, setPortfolioCat] = useState('Suits & Blazers');
  const [portfolioDesc, setPortfolioDesc] = useState('');
  const [uploadingWork, setUploadingWork] = useState(false);

  const handleUploadPortfolioWork = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !tailor) return;
    setUploadingWork(true);
    setProfileMsg('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'tailor-connect/portfolio');
      const { data: upRes } = await uploadImageApi(formData);
      if (!upRes?.url) throw new Error('Image upload returned empty URL');

      const nextWork = {
        title: portfolioTitle.trim() || file.name.replace(/\.[^.]+$/, ''),
        category: portfolioCat,
        imageUrl: upRes.url,
        description: portfolioDesc.trim() || 'Custom stitched in our master workshop.',
      };
      const updatedPortfolio = [nextWork, ...(tailor.portfolio || [])];
      await updateMyTailorProfile({
        portfolio: updatedPortfolio,
        portfolioImages: updatedPortfolio.map((p) => p.imageUrl),
      });
      setPortfolioTitle('');
      setPortfolioDesc('');
      setProfileMsg('New stitched work published to your live portfolio!');
      loadDashboard();
    } catch (err) {
      setProfileMsg(err.response?.data?.message || 'Error uploading portfolio work');
    } finally {
      setUploadingWork(false);
      e.target.value = '';
    }
  };

  const loadDashboard = () => {
    setLoading(true);
    Promise.all([getMyOrders(), getMyTailorProfile(), getMyAppointments()])
      .then(([ordRes, tailRes, appRes]) => {
        setOrders(ordRes.data.orders || []);
        setAppointments(appRes.data.appointments || []);
        const t = tailRes.data.tailor;
        setTailor(t);
        if (t) {
          setSummary(t.professionalSummary || '');
          setExperience(t.experienceYears || 0);
          setCustomStitchingRate(t.pricing?.customStitchingStartsAt || 550);
          setAlterationsRate(t.pricing?.alterationsStartAt || 120);
          setHours(t.operatingHours || '9:30 AM - 8:30 PM (Mon-Sat)');
          setAddress(t.workshopAddress || '');
          setSkillsText(t.skills?.join(', ') || '');
          setSpecialtiesText(t.specialties?.join(', ') || '');
          setEquipmentText(t.equipment?.join(', ') || '');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, {
        status: newStatus,
        note: `Order status updated to ${newStatus} by tailor`,
      });
      loadDashboard();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    }
  };

  const handleAppointmentUpdate = async (appId, newStatus) => {
    try {
      await updateAppointmentStatus(appId, newStatus);
      loadDashboard();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update appointment');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg('');
    try {
      await updateMyTailorProfile({
        professionalSummary: summary,
        experienceYears: Number(experience),
        pricing: {
          customStitchingStartsAt: Number(customStitchingRate),
          alterationsStartAt: Number(alterationsRate),
          consultationFee: 0,
        },
        operatingHours: hours,
        workshopAddress: address,
        skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
        specialties: specialtiesText.split(',').map((s) => s.trim()).filter(Boolean),
        equipment: equipmentText.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setProfileMsg('Workshop profile updated successfully!');
      loadDashboard();
    } catch (err) {
      setProfileMsg(err.response?.data?.message || 'Error updating profile');
    } finally {
      setSavingProfile(false);
    }
  };

  // Financial calculations (Slide 6: 15% commission)
  const totalGross = orders.reduce((acc, o) => acc + (o.price || 0), 0);
  const platformCommission = Math.round(totalGross * 0.15);
  const netEarnings = totalGross - platformCommission;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="eyebrow">Artisan Workshop Portal</div>
            <h1 style={{ fontSize: 32, marginTop: 4 }}>Workshop: {tailor?.user?.name || 'Master Tailor'}</h1>
            <p style={{ color: 'var(--ink-muted)', fontSize: 14.5, margin: 0 }}>
              Manage customer commissions, fulfill garment milestones, and maintain your artisan profile credentials.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className="tape-badge">★ {tailor?.ratingAverage?.toFixed(1) || '4.8'} Rating</span>
            <span className="badge" style={{ background: '#DEF7EC', color: '#03543F' }}>Active &amp; Verified</span>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="dash-tabs">
          <button
            onClick={() => setActiveTab('orders')}
            className={`btn btn-sm btn-pill ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
          >
            Production Queue ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`btn btn-sm btn-pill ${activeTab === 'appointments' ? 'btn-primary' : 'btn-outline'}`}
          >
            Doorstep Visits ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`btn btn-sm btn-pill ${activeTab === 'profile' ? 'btn-primary' : 'btn-outline'}`}
          >
            Workshop Profile Editor
          </button>
          <button
            onClick={() => setActiveTab('earnings')}
            className={`btn btn-sm btn-pill ${activeTab === 'earnings' ? 'btn-primary' : 'btn-outline'}`}
          >
            Earnings &amp; 15% Ledger
          </button>
        </div>

        {/* TAB 1: ORDERS QUEUE */}
        {activeTab === 'orders' && (
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' }}>Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>🧵</div>
                <h3 style={{ fontSize: 20 }}>No active orders in production queue</h3>
                <p style={{ color: 'var(--ink-muted)' }}>New customer orders in your city will appear here automatically.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {orders.map((order) => {
                  const currentIdx = ORDER_STATUS_FLOW.indexOf(order.status);
                  const nextStatus = currentIdx >= 0 && currentIdx < ORDER_STATUS_FLOW.length - 1 ? ORDER_STATUS_FLOW[currentIdx + 1] : null;

                  return (
                    <div
                      key={order._id}
                      className="card"
                      style={{
                        padding: 24,
                        border: '1.5px solid var(--border)',
                        background: '#FFFFFF',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <h3 style={{ fontSize: 18, color: 'var(--ink)' }}>{order.garmentType}</h3>
                            <span className={`badge badge--status-${order.status}`}>{order.status}</span>
                            {order.orderType === 'Alteration' && (
                              <span className="tape-badge" style={{ fontSize: 11 }}>Alteration</span>
                            )}
                          </div>
                          <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                            Order #{order._id.slice(-6).toUpperCase()} &bull; Customer: <strong>{order.customer?.name}</strong> (📞 {order.customer?.phone})
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div className="num" style={{ fontSize: 18, fontWeight: 700, color: '#3A1E58' }}>
                            ₹{order.price}
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                            Your Net: ₹{Math.round(order.price * 0.85)} (15% platform fee)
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
                            {order.payment?.status === 'paid' ? 'Paid via Razorpay' : 'Pay on Delivery'}
                          </span>
                        </div>
                      </div>

                      {/* Measurements or Alteration Items Summary */}
                      <div style={{ background: 'var(--bg)', padding: 14, borderRadius: 8, fontSize: 13, marginBottom: 16 }}>
                        {order.measurements && (
                          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                            <span>Chest: <strong>{order.measurements.chest}"</strong></span>
                            <span>Waist: <strong>{order.measurements.waist}"</strong></span>
                            <span>Hip: <strong>{order.measurements.hip}"</strong></span>
                            <span>Shoulder: <strong>{order.measurements.shoulder}"</strong></span>
                            <span>Inseam: <strong>{order.measurements.inseam}"</strong></span>
                            <span>Sleeve: <strong>{order.measurements.sleeveLength}"</strong></span>
                          </div>
                        )}
                        {order.alterationItems?.length > 0 && (
                          <div>
                            <strong>Modifications requested:</strong>
                            <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>
                              {order.alterationItems.map((alt, idx) => (
                                <li key={idx}>{alt.alterationType}: {alt.notes || 'As requested'} (₹{alt.charge})</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {order.description && (
                          <div style={{ marginTop: 6, color: 'var(--ink-secondary)' }}>
                            <strong>Customer Notes:</strong> {order.description}
                          </div>
                        )}
                        {order.dispute?.isDisputed && (
                          <div style={{ color: 'var(--danger)', marginTop: 8, fontWeight: 600 }}>
                            Dispute Raised: "{order.dispute.reason}" — Platform Mediation In Progress
                          </div>
                        )}
                        {order.referenceImages?.length > 0 && (
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
                            {order.referenceImages.map((src, i) => (
                              <a key={i} href={src} target="_blank" rel="noopener noreferrer">
                                <img
                                  src={src}
                                  alt={`Ref ${i + 1}`}
                                  style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 6, border: '1px solid #DFD9EA' }}
                                />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Status Action Buttons */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                          Status: <strong>{order.status}</strong>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                          {nextStatus && (
                            <button
                              onClick={() => handleStatusUpdate(order._id, nextStatus)}
                              className="btn btn-primary btn-sm"
                            >
                              Move to: {nextStatus} &rarr;
                            </button>
                          )}
                          {order.status === 'Delivered' && (
                            <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>
                              ✓ Completed &amp; Paid
                            </span>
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

        {/* TAB 2: DOORSTEP MEASUREMENT VISITS */}
        {activeTab === 'appointments' && (
          <div>
            {appointments.length === 0 ? (
              <div className="card" style={{ padding: 48, textAlign: 'center' }}>
                <h3 style={{ fontSize: 18 }}>No doorstep measurement visits booked</h3>
                <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
                  When customers request an at-home measurement visit, their address and time slot will appear here.
                </p>
              </div>
            ) : (
              <div className="grid-2">
                {appointments.map((app) => (
                  <div key={app._id} className="card" style={{ padding: 20 }}>
                    <div className="flex-between" style={{ marginBottom: 10 }}>
                      <div>
                        <strong style={{ fontSize: 16 }}>{app.customer?.name || 'Customer'}</strong>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{app.customer?.phone}</div>
                      </div>
                      <span className="badge badge--status-Accepted">{app.status}</span>
                    </div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>
                      <div><strong>Date:</strong> {app.date} ({app.timeSlot})</div>
                      <div><strong>Address:</strong> {app.address?.street}, {app.address?.city}</div>
                      {app.notes && <div><strong>Notes:</strong> {app.notes}</div>}
                    </div>
                    {app.status !== 'Completed' && app.status !== 'Cancelled' && (
                      <button onClick={() => handleAppointmentUpdate(app._id, 'Completed')} className="btn btn-primary btn-sm">
                        Mark Visit Completed
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROFILE EDITOR */}
        {activeTab === 'profile' && (
          <div className="card" style={{ padding: 32, maxWidth: 840, border: '1px solid var(--border)' }}>
            <div className="eyebrow">Workshop Storefront</div>
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>Edit Public Artisan Credentials</h2>

            {profileMsg && (
              <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: 12, borderRadius: 6, marginBottom: 18, fontWeight: 600 }}>
                {profileMsg}
              </div>
            )}

            <form onSubmit={handleSaveProfile}>
              <div className="field">
                <label>Professional Summary</label>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Summarize your years of experience, craft heritage, and signature fits..."
                />
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label>Custom Stitching Base Rate (₹)</label>
                  <input
                    type="number"
                    value={customStitchingRate}
                    onChange={(e) => setCustomStitchingRate(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Alterations Base Rate (₹)</label>
                  <input
                    type="number"
                    value={alterationsRate}
                    onChange={(e) => setAlterationsRate(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label>Experience (Years)</label>
                  <input
                    type="number"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Operating Hours</label>
                  <input
                    type="text"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    placeholder="9:30 AM - 8:30 PM (Mon-Sat)"
                  />
                </div>
              </div>

              <div className="field">
                <label>Workshop Street Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Shop #14, Sujaganj Market, Bhagalpur"
                />
              </div>

              <div className="field">
                <label>Skills &amp; Techniques (comma-separated)</label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="Hand Canvas Interlining, Sleeve Head Shaping, Zardozi Embroidery"
                />
              </div>

              <div className="field">
                <label>Signature Garment Specialties (comma-separated)</label>
                <input
                  type="text"
                  value={specialtiesText}
                  onChange={(e) => setSpecialtiesText(e.target.value)}
                  placeholder="Suits, Sherwanis, Blazers, Bridal Blouses"
                />
              </div>

              <div className="field">
                <label>Equipment &amp; Atelier Machinery (comma-separated)</label>
                <input
                  type="text"
                  value={equipmentText}
                  onChange={(e) => setEquipmentText(e.target.value)}
                  placeholder="Juki DDL-8700 Industrial, Brother Innov-is embroidery, Singer Heavy Duty"
                />
              </div>

              <button type="submit" disabled={savingProfile} className="btn btn-primary btn-pill btn-lg" style={{ marginTop: 10 }}>
                {savingProfile ? 'Saving…' : 'Update Workshop Profile'}
              </button>
            </form>

            {/* Cloudinary Stitched Work Portfolio Manager */}
            <div style={{ marginTop: 30, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
              <div className="eyebrow">Public Work Showcase</div>
              <h3 style={{ fontSize: 19, marginBottom: 10, color: '#3A1E58' }}>Add Stitched Work Photo (Cloudinary)</h3>
              <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 14 }}>
                Upload real photos of outfits crafted in your workshop. These appear immediately on your public profile &amp; nearby tailor cards.
              </p>

              <div className="form-grid-2">
                <div className="field">
                  <label>Outfit / Creation Title</label>
                  <input
                    type="text"
                    value={portfolioTitle}
                    onChange={(e) => setPortfolioTitle(e.target.value)}
                    placeholder="e.g. Royal Silk Ivory Sherwani"
                  />
                </div>
                <div className="field">
                  <label>Category</label>
                  <select value={portfolioCat} onChange={(e) => setPortfolioCat(e.target.value)}>
                    <option value="Suits & Blazers">Suits &amp; Blazers</option>
                    <option value="Wedding Wear">Wedding Wear</option>
                    <option value="Women Clothing">Women Clothing</option>
                    <option value="Custom Stitching">Custom Stitching</option>
                    <option value="Alterations">Alterations</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label>Craftsmanship Details</label>
                <input
                  type="text"
                  value={portfolioDesc}
                  onChange={(e) => setPortfolioDesc(e.target.value)}
                  placeholder="e.g. Hand-basted chest canvas finished with horn buttons"
                />
              </div>

              <label className="btn btn-outline btn-pill" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <UploadIcon size={15} />
                <span>{uploadingWork ? 'Uploading to Cloudinary...' : 'Upload Stitched Work Photo'}</span>
                <input type="file" accept="image/*" onChange={handleUploadPortfolioWork} disabled={uploadingWork} style={{ display: 'none' }} />
              </label>

              {tailor?.portfolio?.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginTop: 18 }}>
                  {tailor.portfolio.map((item, idx) => (
                    <div key={idx} style={{ border: '1px solid #DFD9EA', borderRadius: 8, overflow: 'hidden', background: '#FAF8F4' }}>
                      <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: 110, objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
                      <div style={{ padding: 8 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#3A1E58', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: 10.5, color: '#61636D' }}>{item.category}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: REVENUE & COMMISSION LEDGER */}
        {activeTab === 'earnings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="card" style={{ padding: 28, border: '1px solid var(--border)' }}>
              <div className="eyebrow">Revenue Breakdown</div>
              <h2 style={{ fontSize: 22, marginBottom: 18 }}>Monthly Workshop Earnings</h2>

              <div className="grid-3" style={{ marginBottom: 24 }}>
                <div style={{ background: 'var(--bg)', padding: 20, borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-muted)' }}>GROSS ORDERS FULFILLED</div>
                  <div className="num" style={{ fontSize: 26, fontWeight: 700, color: 'var(--ink)' }}>₹{totalGross.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{orders.length} total orders</div>
                </div>

                <div style={{ background: 'var(--brass-light)', padding: 20, borderRadius: 8, border: '1px solid var(--brass-border)' }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--brass)' }}>PLATFORM COMMISSION (15%)</div>
                  <div className="num" style={{ fontSize: 26, fontWeight: 700, color: 'var(--ink)' }}>-₹{platformCommission.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: 'var(--brass)' }}>Standard platform fee</div>
                </div>

                <div style={{ background: 'var(--bg-subtle)', padding: 20, borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>NET PAYOUT TO WORKSHOP</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--success)' }}>₹{netEarnings.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Transferred to verified bank account</div>
                </div>
              </div>

              <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                <strong>TailorConnect Platform Benefits:</strong> The 15% commission covers customer acquisition, 3D try-on conversion tools, door-to-door logistics, and dispute mediation protection.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
