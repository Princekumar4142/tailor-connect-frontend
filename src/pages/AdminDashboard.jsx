import { useState, useEffect } from 'react';
import {
  getAdminOverview,
  getAdminTailors,
  verifyAdminTailor,
  getAdminOrders,
  resolveDispute,
  getAdminUsers,
  toggleAdminUser,
  getAdminFabrics,
  createAdminFabric,
  deleteAdminFabric,
  getAdminCorporate,
  updateAdminCorporate,
  getAdminAppointments,
} from '../api/endpoints';
import { CloseIcon } from '../components/Icons';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'tailors' | 'orders' | 'users' | 'fabrics' | 'corporate'
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [tailors, setTailors] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [users, setUsers] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [corporate, setCorporate] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // Dispute Resolution Modal
  const [resolveModalOrder, setResolveModalOrder] = useState(null);
  const [resolutionNote, setResolutionNote] = useState('');
  const [resolutionStatus, setResolutionStatus] = useState('Ready');

  // New Fabric Modal
  const [showFabricModal, setShowFabricModal] = useState(false);
  const [newFabric, setNewFabric] = useState({
    name: '',
    category: 'Silk',
    origin: 'Bhagalpur, Bihar',
    pricePerMeter: 750,
    gsm: 180,
    weave: 'Handloom Weave',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    stockMeters: 100,
  });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [ov, tl, ord, usr, fab, corp, app] = await Promise.all([
        getAdminOverview(),
        getAdminTailors(),
        getAdminOrders(orderStatusFilter),
        getAdminUsers(),
        getAdminFabrics(),
        getAdminCorporate(),
        getAdminAppointments(),
      ]);
      setStats(ov.data.stats || {});
      setTailors(tl.data.tailors || []);
      setOrders(ord.data.orders || []);
      setUsers(usr.data.users || []);
      setFabrics(fab.data.fabrics || []);
      setCorporate(corp.data.inquiries || []);
      setAppointments(app.data.appointments || []);
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [orderStatusFilter]);

  const handleVerifyTailor = async (tailorId, isVerified) => {
    try {
      await verifyAdminTailor(tailorId, { isVerified });
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating tailor verification');
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      await toggleAdminUser(userId);
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating user');
    }
  };

  const handleResolveSubmit = async (e) => {
    e.preventDefault();
    if (!resolveModalOrder) return;
    try {
      await resolveDispute(resolveModalOrder._id, {
        resolution: resolutionNote,
        newStatus: resolutionStatus,
      });
      setResolveModalOrder(null);
      setResolutionNote('');
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Error resolving dispute');
    }
  };

  const handleCreateFabric = async (e) => {
    e.preventDefault();
    try {
      await createAdminFabric({
        ...newFabric,
        pricePerMeter: Number(newFabric.pricePerMeter),
        gsm: Number(newFabric.gsm),
        stockMeters: Number(newFabric.stockMeters),
      });
      setShowFabricModal(false);
      setNewFabric({
        name: '',
        category: 'Silk',
        origin: 'Bhagalpur, Bihar',
        pricePerMeter: 750,
        gsm: 180,
        weave: 'Handloom Weave',
        description: '',
        imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
        stockMeters: 100,
      });
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating fabric');
    }
  };

  const handleDeleteFabric = async (id) => {
    if (!window.confirm('Delete this fabric from catalog?')) return;
    try {
      await deleteAdminFabric(id);
      loadAll();
    } catch (err) {
      alert('Failed to delete fabric');
    }
  };

  const handleCorporateStatus = async (id, status) => {
    try {
      await updateAdminCorporate(id, status);
      loadAll();
    } catch (err) {
      alert('Error updating inquiry status');
    }
  };

  return (
    <div style={{ background: '#F7F9FA', minHeight: '100vh', padding: '28px 0 72px' }}>
      <div className="container">
        {/* Header */}
        <div
          className="flex-between"
          style={{
            padding: '24px 28px',
            borderRadius: 10,
            background: '#002F34',
            color: '#FFFFFF',
            marginBottom: 24,
          }}
        >
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#23E5DB' }}>
              Phase 3 &bull; Platform Operations
            </span>
            <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(22px, 3vw, 30px)', marginTop: 4, marginBottom: 4 }}>
              TailorConnect Admin Console
            </h1>
            <p style={{ color: '#CBD5E1', fontSize: 13.5, margin: 0 }}>
              Approve master tailors, resolve fit disputes, monitor platform GMV &amp; 15% commission, and manage fabric inventory.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={loadAll} className="btn btn-primary btn-sm">
              Refresh Data
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="dash-tabs">
          {[
            { id: 'overview', label: 'Overview & KPIs' },
            { id: 'tailors', label: `Tailors (${tailors.length})` },
            { id: 'orders', label: `Orders & Disputes (${orders.length})` },
            { id: 'users', label: `Users (${users.length})` },
            { id: 'fabrics', label: `Fabrics (${fabrics.length})` },
            { id: 'corporate', label: `B2B & Visits (${corporate.length + appointments.length})` },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`btn btn-sm btn-pill ${active ? 'btn-primary' : 'btn-outline'}`}
                style={!active ? { background: '#FFFFFF', borderColor: '#D8DFE6' } : {}}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div style={{ padding: '60px 0', textAlign: 'center', color: '#5C7A7D' }}>Loading platform data…</div>
        ) : (
          <>
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div>
                <div className="grid-4" style={{ marginBottom: 24 }}>
                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>Total GMV</div>
                    <div className="num" style={{ fontSize: 26, fontWeight: 800, color: '#002F34', marginTop: 4 }}>
                      ₹{(stats.gmv || 0).toLocaleString('en-IN')}
                    </div>
                    <div style={{ fontSize: 12, color: '#5C7A7D' }}>{stats.totalOrders || 0} orders placed</div>
                  </div>

                  <div className="card" style={{ padding: 20, borderLeft: '4px solid #3A77FF' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#3A77FF', textTransform: 'uppercase' }}>15% Platform Revenue</div>
                    <div className="num" style={{ fontSize: 26, fontWeight: 800, color: '#002F34', marginTop: 4 }}>
                      ₹{(stats.commission15Pct || 0).toLocaleString('en-IN')}
                    </div>
                    <div style={{ fontSize: 12, color: '#5C7A7D' }}>Net commission</div>
                  </div>

                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>Master Tailors</div>
                    <div className="num" style={{ fontSize: 26, fontWeight: 800, color: '#16794F', marginTop: 4 }}>
                      {stats.verifiedTailors || 0} / {stats.totalTailors || 0}
                    </div>
                    <div style={{ fontSize: 12, color: '#B45309' }}>{stats.pendingTailors || 0} pending approval</div>
                  </div>

                  <div className="card" style={{ padding: 20, borderLeft: stats.openDisputes > 0 ? '4px solid #C53030' : '1px solid #D8DFE6' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>Open Disputes</div>
                    <div className="num" style={{ fontSize: 26, fontWeight: 800, color: stats.openDisputes > 0 ? '#C53030' : '#002F34', marginTop: 4 }}>
                      {stats.openDisputes || 0}
                    </div>
                    <div style={{ fontSize: 12, color: '#5C7A7D' }}>Requires admin mediation</div>
                  </div>
                </div>

                {/* Action Required Quick List */}
                <div className="grid-2">
                  <div className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: 17, marginBottom: 14 }}>Pending Tailor Verifications</h3>
                    {tailors.filter((t) => !t.isVerified).length === 0 ? (
                      <p style={{ fontSize: 13.5, color: '#5C7A7D', margin: 0 }}>All registered tailors are verified.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {tailors.filter((t) => !t.isVerified).map((t) => (
                          <div key={t._id} className="flex-between" style={{ padding: 12, background: '#F7F9FA', borderRadius: 6 }}>
                            <div>
                              <strong style={{ fontSize: 14 }}>{t.user?.name}</strong>
                              <div style={{ fontSize: 12, color: '#5C7A7D' }}>{t.location?.city || 'City N/A'} &bull; {t.user?.email}</div>
                            </div>
                            <button onClick={() => handleVerifyTailor(t._id, true)} className="btn btn-primary btn-sm">
                              Approve Tailor
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: 17, marginBottom: 14 }}>Active Fit Disputes</h3>
                    {orders.filter((o) => o.status === 'Disputed').length === 0 ? (
                      <p style={{ fontSize: 13.5, color: '#5C7A7D', margin: 0 }}>No unresolved disputes right now.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {orders.filter((o) => o.status === 'Disputed').map((o) => (
                          <div key={o._id} className="flex-between" style={{ padding: 12, background: '#FEF2F2', borderRadius: 6 }}>
                            <div>
                              <strong style={{ fontSize: 14 }}>{o.garmentType}</strong>
                              <div style={{ fontSize: 12, color: '#991B1B' }}>{o.dispute?.reason}</div>
                            </div>
                            <button onClick={() => setResolveModalOrder(o)} className="btn btn-secondary btn-sm">
                              Resolve
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: TAILORS VERIFICATION */}
            {activeTab === 'tailors' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {tailors.map((t) => (
                  <div key={t._id} className="card flex-between" style={{ padding: 18 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: 16, color: '#002F34' }}>{t.user?.name}</strong>
                        <span className={`badge ${t.isVerified ? 'badge--status-Ready' : 'badge--status-Pending'}`}>
                          {t.isVerified ? 'Verified Tailor' : 'Pending Verification'}
                        </span>
                      </div>
                      <div style={{ fontSize: 13, color: '#5C7A7D', marginTop: 4 }}>
                        {t.user?.email} &bull; {t.user?.phone} &bull; {t.location?.city || 'City N/A'} &bull; {t.experienceYears} yrs exp
                      </div>
                      <div style={{ fontSize: 12.5, color: '#2B4B4E', marginTop: 4 }}>
                        Services: {(t.servicesOffered || []).join(', ') || 'Not specified'}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => handleVerifyTailor(t._id, !t.isVerified)}
                        className={`btn btn-sm ${t.isVerified ? 'btn-outline' : 'btn-primary'}`}
                      >
                        {t.isVerified ? 'Revoke Badge' : 'Verify & Approve'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: ALL ORDERS & DISPUTES */}
            {activeTab === 'orders' && (
              <div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
                  {['All', 'Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered', 'Disputed'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setOrderStatusFilter(st)}
                      className="olx-chip"
                      style={{
                        background: orderStatusFilter === st ? '#002F34' : '#FFFFFF',
                        color: orderStatusFilter === st ? '#FFFFFF' : '#002F34',
                        borderColor: orderStatusFilter === st ? '#002F34' : '#D8DFE6',
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {orders.map((o) => (
                    <div key={o._id} className="card" style={{ padding: 18 }}>
                      <div className="flex-between" style={{ marginBottom: 8 }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <strong style={{ fontSize: 16 }}>{o.garmentType}</strong>
                            <span className={`badge badge--status-${o.status.replace(/\s+/g, '')}`}>{o.status}</span>
                          </div>
                          <div style={{ fontSize: 12.5, color: '#5C7A7D', marginTop: 3 }}>
                            Customer: <strong>{o.customer?.name}</strong> ({o.customer?.phone}) &bull; Tailor: <strong>{o.tailor?.user?.name || 'N/A'}</strong>
                          </div>
                        </div>
                        <div className="num" style={{ fontWeight: 700, fontSize: 17 }}>
                          ₹{o.price}
                        </div>
                      </div>

                      {o.dispute?.isDisputed && (
                        <div style={{ background: '#FEF2F2', color: '#991B1B', padding: 10, borderRadius: 6, fontSize: 13, marginBottom: 10 }}>
                          <strong>Dispute Reason:</strong> {o.dispute.reason}
                          {o.dispute.resolution && <div><strong>Resolution:</strong> {o.dispute.resolution}</div>}
                        </div>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                        {o.status === 'Disputed' && (
                          <button onClick={() => setResolveModalOrder(o)} className="btn btn-primary btn-sm">
                            Mediate &amp; Resolve Dispute
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: USERS */}
            {activeTab === 'users' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {users.map((u) => (
                  <div key={u._id} className="card flex-between" style={{ padding: 14 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 14.5 }}>{u.name}</strong>
                        <span className="badge" style={{ textTransform: 'uppercase' }}>{u.role}</span>
                        <span className={`badge ${u.isActive ? 'badge--status-Ready' : 'badge--status-Cancelled'}`}>
                          {u.isActive ? 'Active' : 'Suspended'}
                        </span>
                      </div>
                      <div style={{ fontSize: 12.5, color: '#5C7A7D', marginTop: 2 }}>
                        {u.email} &bull; {u.phone || 'No phone'}
                      </div>
                    </div>

                    {u.role !== 'admin' && (
                      <button
                        onClick={() => handleToggleUser(u._id)}
                        className="btn btn-outline btn-sm"
                      >
                        {u.isActive ? 'Suspend' : 'Activate'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: FABRICS CATALOG */}
            {activeTab === 'fabrics' && (
              <div>
                <div className="flex-between" style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: 18 }}>Mill Fabric Inventory</h3>
                  <button onClick={() => setShowFabricModal(true)} className="btn btn-primary btn-sm">
                    + Add Mill Fabric
                  </button>
                </div>

                <div className="grid-3">
                  {fabrics.map((f) => (
                    <div key={f._id} className="card" style={{ overflow: 'hidden' }}>
                      <img src={f.imageUrl} alt={f.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
                      <div style={{ padding: 16 }}>
                        <div className="flex-between" style={{ marginBottom: 6 }}>
                          <span className="badge">{f.category}</span>
                          <strong className="num">₹{f.pricePerMeter}/m</strong>
                        </div>
                        <h4 style={{ fontSize: 15, marginBottom: 4 }}>{f.name}</h4>
                        <div style={{ fontSize: 12, color: '#5C7A7D', marginBottom: 12 }}>
                          Origin: {f.origin} &bull; Stock: {f.stockMeters}m
                        </div>
                        <button onClick={() => handleDeleteFabric(f._id)} className="btn btn-outline btn-sm" style={{ width: '100%', color: '#C53030', borderColor: '#FECACA' }}>
                          Delete Fabric
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: CORPORATE & DOORSTEP VISITS */}
            {activeTab === 'corporate' && (
              <div className="grid-2">
                <div>
                  <h3 style={{ fontSize: 18, marginBottom: 14 }}>Corporate Bulk Inquiries ({corporate.length})</h3>
                  {corporate.length === 0 ? (
                    <div className="card" style={{ padding: 24, color: '#5C7A7D' }}>No corporate inquiries yet.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {corporate.map((c) => (
                        <div key={c._id} className="card" style={{ padding: 16 }}>
                          <div className="flex-between" style={{ marginBottom: 6 }}>
                            <strong>{c.companyName}</strong>
                            <select
                              value={c.status}
                              onChange={(e) => handleCorporateStatus(c._id, e.target.value)}
                              style={{ padding: '4px 8px', fontSize: 12, borderRadius: 4, border: '1px solid #C6D0D8' }}
                            >
                              {['Received', 'Reviewing', 'Quotation Sent', 'Contract Signed', 'Archived'].map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </div>
                          <div style={{ fontSize: 12.5, color: '#5C7A7D' }}>
                            {c.garmentType} &bull; {c.quantity} pcs &bull; {c.contactPerson} ({c.phone})
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 style={{ fontSize: 18, marginBottom: 14 }}>Doorstep Measurement Visits ({appointments.length})</h3>
                  {appointments.length === 0 ? (
                    <div className="card" style={{ padding: 24, color: '#5C7A7D' }}>No doorstep visits logged yet.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {appointments.map((a) => (
                        <div key={a._id} className="card" style={{ padding: 16 }}>
                          <div className="flex-between" style={{ marginBottom: 6 }}>
                            <strong>{a.customer?.name || 'Customer'}</strong>
                            <span className="badge badge--status-Accepted">{a.status}</span>
                          </div>
                          <div style={{ fontSize: 12.5, color: '#5C7A7D' }}>
                            {a.date} · {a.timeSlot} &bull; {a.address?.city} &bull; Tailor: {a.tailor?.user?.name || 'Unassigned'}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* MODAL: RESOLVE DISPUTE */}
        {resolveModalOrder && (
          <div className="modal-overlay">
            <div className="modal-card">
              <div className="flex-between" style={{ marginBottom: 14 }}>
                <h3 style={{ fontSize: 18 }}>Mediate Order Dispute</h3>
                <button onClick={() => setResolveModalOrder(null)} style={{ background: 'none' }}><CloseIcon size={18} /></button>
              </div>
              <p style={{ fontSize: 13, color: '#5C7A7D', marginBottom: 14 }}>
                Order: <strong>{resolveModalOrder.garmentType}</strong> &bull; Reason: "{resolveModalOrder.dispute?.reason}"
              </p>
              <form onSubmit={handleResolveSubmit}>
                <div className="field">
                  <label>Resolution Decision</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="e.g. Free doorstep re-fitting assigned to master tailor within 24 hours."
                    value={resolutionNote}
                    onChange={(e) => setResolutionNote(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Update Order Status</label>
                  <select value={resolutionStatus} onChange={(e) => setResolutionStatus(e.target.value)}>
                    <option value="Ready">Ready (Re-stitching Done)</option>
                    <option value="In Progress">In Progress (Alteration Assigned)</option>
                    <option value="Delivered">Delivered (Settled)</option>
                    <option value="Cancelled">Cancelled (Refund Approved)</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setResolveModalOrder(null)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" className="btn btn-primary btn-sm">Publish Resolution</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: NEW FABRIC */}
        {showFabricModal && (
          <div className="modal-overlay">
            <div className="modal-card">
              <div className="flex-between" style={{ marginBottom: 14 }}>
                <h3 style={{ fontSize: 18 }}>Add New Mill Fabric</h3>
                <button onClick={() => setShowFabricModal(false)} style={{ background: 'none' }}><CloseIcon size={18} /></button>
              </div>
              <form onSubmit={handleCreateFabric}>
                <div className="field">
                  <label>Fabric Name</label>
                  <input required value={newFabric.name} onChange={(e) => setNewFabric({ ...newFabric, name: e.target.value })} placeholder="e.g. Raymond Super 120s Worsted" />
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Category</label>
                    <select value={newFabric.category} onChange={(e) => setNewFabric({ ...newFabric, category: e.target.value })}>
                      {['Silk', 'Cotton', 'Linen', 'Wool', 'Brocade', 'Velvet', 'Blended'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Rate (₹ / meter)</label>
                    <input type="number" required value={newFabric.pricePerMeter} onChange={(e) => setNewFabric({ ...newFabric, pricePerMeter: e.target.value })} />
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Origin Mill</label>
                    <input value={newFabric.origin} onChange={(e) => setNewFabric({ ...newFabric, origin: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Stock (meters)</label>
                    <input type="number" value={newFabric.stockMeters} onChange={(e) => setNewFabric({ ...newFabric, stockMeters: e.target.value })} />
                  </div>
                </div>
                <div className="field">
                  <label>Description</label>
                  <textarea rows={2} value={newFabric.description} onChange={(e) => setNewFabric({ ...newFabric, description: e.target.value })} />
                </div>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setShowFabricModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                  <button type="submit" className="btn btn-primary btn-sm">Save Fabric</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

