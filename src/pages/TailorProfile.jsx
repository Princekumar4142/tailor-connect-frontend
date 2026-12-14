import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getTailorById, addTailorReview, bookAppointment } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useLocationGeo } from '../context/LocationContext';
import { MapPinIcon, ScissorsIcon, CheckIcon, CameraIcon, CloseIcon } from '../components/Icons';

export default function TailorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { coords } = useLocationGeo();

  const [tailor, setTailor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // At-Home Visit Modal
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [visitSlot, setVisitSlot] = useState('10:00 AM - 12:00 PM');
  const [visitPhone, setVisitPhone] = useState(user?.phone || '');
  const [visitStreet, setVisitStreet] = useState('');
  const [visitCity, setVisitCity] = useState('');
  const [visitSuccess, setVisitSuccess] = useState('');

  // Review Form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  // Portfolio image zoom
  const [activeImage, setActiveImage] = useState(null);

  const fetchProfile = () => {
    const params = coords?.lat && coords?.lng ? { lat: coords.lat, lng: coords.lng } : undefined;
    getTailorById(id, params)
      .then((res) => {
        setTailor(res.data.tailor);
        setReviews(res.data.reviews || []);
        if (res.data.tailor?.location?.city) setVisitCity(res.data.tailor.location.city);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load tailor profile');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProfile();
  }, [id, coords?.lat, coords?.lng]);

  const requireCustomerAuth = (dest) => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(dest)}`);
      return false;
    }
    if (user.role !== 'customer') {
      alert('Only Customer accounts can place tailoring orders or book home visits. Please sign in with a Customer account.');
      return false;
    }
    return true;
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`/tailors/${id}`)}`);
      return;
    }
    if (!reviewComment.trim()) return;
    setSubmittingReview(true);
    setReviewMsg('');
    try {
      await addTailorReview(id, { rating: reviewRating, comment: reviewComment });
      setReviewMsg('Thank you! Your verified review has been published.');
      setReviewComment('');
      fetchProfile();
    } catch (err) {
      setReviewMsg(err.response?.data?.message || 'Error submitting review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleBookVisit = async (e) => {
    e.preventDefault();
    if (!requireCustomerAuth(`/tailors/${id}`)) return;
    try {
      await bookAppointment({
        tailor: tailor._id,
        date: visitDate,
        timeSlot: visitSlot,
        address: {
          street: visitStreet,
          city: visitCity,
          pincode: '800001',
          phone: visitPhone,
        },
        notes: `At-home measurement appointment with ${tailor.user?.name}`,
      });
      setVisitSuccess('Appointment confirmed! The tailor will visit your address at the selected time.');
      setTimeout(() => {
        setShowVisitModal(false);
        setVisitSuccess('');
      }, 2500);
    } catch (err) {
      alert(err.response?.data?.message || 'Could not schedule appointment. Please ensure you are logged in as a customer.');
    }
  };

  if (loading) {
    return (
      <div className="container section" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div style={{ display: 'inline-flex', width: 52, height: 52, borderRadius: '50%', background: '#FEF2F2', color: '#DC2626', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
          <ScissorsIcon size={24} />
        </div>
        <p style={{ color: 'var(--ink-muted)' }}>Loading master tailor portfolio...</p>
      </div>
    );
  }

  if (error || !tailor) {
    return (
      <div className="container section">
        <div className="card" style={{ padding: 36, textAlign: 'center' }}>
          <h2 style={{ color: 'var(--danger)', marginBottom: 12 }}>Tailor Not Found</h2>
          <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>{error || 'This profile is unavailable.'}</p>
          <Link to="/tailors" className="btn btn-primary">Back to Tailor Directory</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingBottom: 64 }}>
      {/* HEADER HERO */}
      <section style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #991B1B 0%, #DC2626 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {(tailor.user?.name || 'M').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h1 style={{ fontSize: 'clamp(24px, 3vw, 30px)', color: '#991B1B', margin: 0 }}>{tailor.user?.name}</h1>
                  {tailor.isVerified && (
                    <span className="badge badge--status-Ready">
                      Verified Master Tailor
                    </span>
                  )}
                  {typeof tailor.distanceKm === 'number' && (
                    <span
                      className="num"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        background: '#FEF2F2',
                        color: '#DC2626',
                        border: '1px solid #FECACA',
                        borderRadius: 9999,
                        padding: '3px 10px',
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      <MapPinIcon size={12} />
                      <span>{tailor.distanceKm} km away</span>
                    </span>
                  )}
                </div>

                <div className="num" style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, fontSize: 13.5, color: 'var(--ink-muted)', flexWrap: 'wrap' }}>
                  <span>{tailor.workshopAddress || `${tailor.location?.city}, ${tailor.location?.state}`}</span>
                  <span>&bull;</span>
                  <span><strong>{tailor.turnaroundDays || 4} Days</strong> turnaround</span>
                  <span>&bull;</span>
                  <span>{tailor.experienceYears} Yrs Exp ({tailor.completedOrdersCount || 180}+ Stitched)</span>
                  <span style={{ color: '#991B1B', fontWeight: 700 }}>
                    ★ {tailor.ratingAverage?.toFixed(1) || '4.8'} ({tailor.ratingCount || 0})
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              {tailor.atHomeVisitAvailable && (
                <button
                  type="button"
                  onClick={() => {
                    if (requireCustomerAuth(`/tailors/${tailor._id}`)) setShowVisitModal(true);
                  }}
                  className="btn btn-outline btn-pill"
                >
                  Book Doorstep Visit
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (requireCustomerAuth(`/order/new/${tailor._id}`)) {
                    navigate(`/order/new/${tailor._id}`);
                  }
                }}
                className="btn btn-primary btn-pill"
              >
                {user ? 'Commission Order' : 'Sign In to Order'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: 36 }}>
        <div className="profile-grid">
          {/* LEFT COLUMN: 8 Slide 9 Elements */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* 1. Stitched Work & Portfolio Showcase (Top Priority for Inspection) */}
            {tailor.portfolio?.length > 0 && (
              <div className="card" style={{ padding: 28 }}>
                <div className="eyebrow">Stitched Work Showcase</div>
                <div className="flex-between" style={{ marginBottom: 14 }}>
                  <h2 style={{ fontSize: 20, margin: 0, color: '#991B1B' }}>
                    Master Portfolio &amp; Completed Stitches ({tailor.portfolio.length})
                  </h2>
                  <span style={{ fontSize: 12, color: '#DC2626', fontWeight: 600 }}>Click any outfit to inspect &amp; try in 3D</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
                  {tailor.portfolio.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveImage(item)}
                      style={{
                        cursor: 'pointer',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        border: '1px solid #FECACA',
                        background: '#FFFFFF',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      }}
                    >
                      <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', background: '#FEF2F2' }}>
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
                        />
                      </div>
                      <div style={{ padding: 14 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#DC2626', textTransform: 'uppercase', marginBottom: 4 }}>
                          {item.category}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: '#141726', marginBottom: 4 }}>{item.title}</div>
                        <p style={{ margin: 0, fontSize: 12, color: '#4B566B', lineHeight: 1.45 }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Professional Summary */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Master Artisan Bio</div>
              <h2 style={{ fontSize: 20, marginBottom: 12, color: '#991B1B' }}>Professional Summary</h2>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.65 }}>
                {tailor.professionalSummary || 'Experienced custom tailor offering bespoke menswear, ethnic wear, and alterations with precision craftsmanship.'}
              </p>
              {tailor.operatingHours && (
                <div style={{ marginTop: 14, fontSize: 13.5, color: 'var(--ink-muted)' }}>
                  <strong>Operating Hours:</strong> {tailor.operatingHours}
                </div>
              )}
            </div>

            {/* 3. Services Offered & Rates */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Bespoke Services &amp; Rates</div>
              <h2 style={{ fontSize: 20, marginBottom: 16, color: '#991B1B' }}>Services Offered</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
                {tailor.servicesOffered?.map((s) => (
                  <div
                    key={s}
                    style={{
                      background: '#FAF8F4',
                      border: '1px solid #FDE2E2',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <span style={{ color: '#DC2626', display: 'flex' }}><CheckIcon size={15} /></span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#141726' }}>{s}</span>
                  </div>
                ))}
              </div>

              {/* Pricing breakdown */}
              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  background: '#FAF8F4',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #FDE2E2',
                  display: 'flex',
                  justifyContent: 'space-around',
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 12, color: '#DC2626', fontWeight: 700 }}>Custom Stitching Starts At</div>
                  <div className="num" style={{ fontSize: 20, fontWeight: 700, color: '#991B1B' }}>₹{tailor.pricing?.customStitchingStartsAt || 550}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: '#DC2626', fontWeight: 700 }}>Alterations Start At</div>
                  <div className="num" style={{ fontSize: 20, fontWeight: 700, color: '#991B1B' }}>₹{tailor.pricing?.alterationsStartAt || 120}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: '#DC2626', fontWeight: 700 }}>Home Visit Consultation</div>
                  <div className="num" style={{ fontSize: 20, fontWeight: 700, color: '#991B1B' }}>
                    {tailor.pricing?.consultationFee ? `₹${tailor.pricing.consultationFee}` : 'Free with Order'}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Skills and Expertise */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Skills &amp; Techniques</div>
              <h2 style={{ fontSize: 20, marginBottom: 14, color: '#991B1B' }}>Skills and Expertise</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {tailor.skills?.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      background: '#FEF2F2',
                      border: '1px solid #FECACA',
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#991B1B',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <ScissorsIcon size={13} />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>

              {tailor.specialties?.length > 0 && (
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
                    Signature Garment Specialties
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {tailor.specialties.map((spec) => (
                      <span key={spec} className="tape-badge">
                        ★ {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 5. Education, Training & Certifications */}
            <div className="grid-2">
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Training &amp; Credentials</div>
                <h3 style={{ fontSize: 18, marginBottom: 12, color: '#991B1B' }}>Education &amp; Training</h3>
                {tailor.education?.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {tailor.education.map((edu, idx) => (
                      <div key={idx} style={{ fontSize: 13.5 }}>
                        <strong style={{ color: 'var(--ink)', display: 'block' }}>{edu.title}</strong>
                        <span style={{ color: 'var(--ink-muted)' }}>{edu.institution} ({edu.year})</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>
                    Trained in traditional bespoke cutting &amp; garment construction lineage.
                  </p>
                )}
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Verification</div>
                <h3 style={{ fontSize: 18, marginBottom: 12, color: '#991B1B' }}>Certifications &amp; Awards</h3>
                {tailor.certifications?.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {tailor.certifications.map((cert, idx) => (
                      <div key={idx} style={{ fontSize: 13.5 }}>
                        <strong style={{ color: '#DC2626', display: 'block' }}>{cert.title}</strong>
                        <span style={{ color: 'var(--ink-muted)' }}>{cert.issuedBy} ({cert.year})</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>
                    Certified by TailorConnect Quality Assurance Standards.
                  </p>
                )}
              </div>
            </div>

            {/* 6. Equipment and Machinery */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Atelier Machinery &amp; Tools</div>
              <h2 style={{ fontSize: 20, marginBottom: 14, color: '#991B1B' }}>Equipment &amp; Atelier Machinery</h2>
              {tailor.equipment?.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
                  {tailor.equipment.map((eq, i) => (
                    <div
                      key={i}
                      style={{
                        background: '#FAF8F4',
                        border: '1px solid #FDE2E2',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 13,
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {eq}
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
                  Industrial lockstitch machinery, computerized embroidery, and high-pressure steam pressing.
                </p>
              )}
            </div>

            {/* 7. Testimonials & Verified Reviews */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Lookbook &amp; Portfolios</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h2 style={{ fontSize: 20 }}>Customer Testimonials ({reviews.length})</h2>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--brass-dark)' }}>
                  ★ {tailor.ratingAverage?.toFixed(1) || '4.8'} out of 5
                </div>
              </div>

              {/* Review list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
                {reviews.length === 0 ? (
                  <p style={{ color: 'var(--ink-muted)', fontStyle: 'italic', fontSize: 14 }}>
                    No reviews yet. Be the first to review after ordering!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev._id}
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        padding: 16,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <strong style={{ fontSize: 14, color: 'var(--ink)' }}>
                          {rev.customer?.name || 'Verified Customer'}
                        </strong>
                        <span style={{ color: 'var(--brass-dark)', fontWeight: 700, fontSize: 13 }}>
                          {'★'.repeat(rev.rating)}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                        "{rev.comment}"
                      </p>
                      <div style={{ fontSize: 11, color: 'var(--ink-muted)', marginTop: 8 }}>
                        {new Date(rev.createdAt).toLocaleDateString()} &bull; Verified Order
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Review Submission Form */}
              <div style={{ borderTop: '1px dashed var(--border)', paddingTop: 20 }}>
                <h3 style={{ fontSize: 16, marginBottom: 12 }}>Leave a Verified Review</h3>
                {user ? (
                  <form onSubmit={handleReviewSubmit}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 12 }}>
                      <label style={{ fontSize: 13, fontWeight: 700 }}>Your Rating:</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid var(--border)' }}
                      >
                        <option value={5}>★★★★★ (5 - Outstanding)</option>
                        <option value={4}>★★★★☆ (4 - Very Good)</option>
                        <option value={3}>★★★☆☆ (3 - Average)</option>
                        <option value={2}>★★☆☆☆ (2 - Needs Improvement)</option>
                        <option value={1}>★☆☆☆☆ (1 - Poor)</option>
                      </select>
                    </div>

                    <div className="field">
                      <textarea
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your experience regarding fit, stitch quality, and delivery punctuality..."
                        required
                      />
                    </div>

                    {reviewMsg && (
                      <div style={{ color: 'var(--thread)', fontSize: 13.5, marginBottom: 10 }}>
                        {reviewMsg}
                      </div>
                    )}

                    <button type="submit" disabled={submittingReview} className="btn btn-secondary btn-sm">
                      {submittingReview ? 'Submitting...' : 'Post Testimonial'}
                    </button>
                  </form>
                ) : (
                  <p style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>
                    Please <Link to="/login" style={{ color: 'var(--thread)', fontWeight: 600 }}>log in</Link> to submit a review for this tailor.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR: Contact Information (Slide 9 Section 1) & Booking */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Contact Information Card */}
            <div className="card" style={{ padding: 24, position: 'sticky', top: 86 }}>
              <div className="eyebrow">Workshop &amp; Contact</div>
              <h3 style={{ fontSize: 18, marginBottom: 14, color: '#991B1B' }}>Contact Information</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, marginBottom: 20 }}>
                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 11.5, fontWeight: 700 }}>WORKSHOP PHONE</span>
                  <a href={`tel:${tailor.user?.phone || '6201670460'}`} style={{ fontWeight: 600, color: '#141726' }}>
                    +91 {tailor.user?.phone || '6201670460'}
                  </a>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 11.5, fontWeight: 700 }}>DIRECT EMAIL</span>
                  <a href={`mailto:${tailor.user?.email}`} style={{ fontWeight: 600, color: '#DC2626' }}>
                    {tailor.user?.email}
                  </a>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 11.5, fontWeight: 700 }}>WORKSHOP LOCATION</span>
                  <span style={{ color: '#141726', lineHeight: 1.4 }}>
                    {tailor.workshopAddress || `${tailor.location?.city}, ${tailor.location?.state}`}
                  </span>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 11.5, fontWeight: 700 }}>PLATFORM MEDIATION</span>
                  <span style={{ color: 'var(--success)', fontWeight: 600 }}>
                    Protected by TailorConnect 7-Day Fit Guarantee
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => {
                    if (requireCustomerAuth(`/order/new/${tailor._id}`)) {
                      navigate(`/order/new/${tailor._id}`);
                    }
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  {user ? 'Place Custom Order' : 'Sign In to Place Order'}
                </button>

                {tailor.atHomeVisitAvailable && (
                  <button
                    type="button"
                    onClick={() => {
                      if (requireCustomerAuth(`/tailors/${tailor._id}`)) setShowVisitModal(true);
                    }}
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                  >
                    Book Home Fitting Visit
                  </button>
                )}

                <Link to="/virtual-try-on?mode=camera" className="btn btn-ghost" style={{ width: '100%', textAlign: 'center', fontSize: 13, color: '#DC2626' }}>
                  <CameraIcon size={14} />
                  <span>Try Similar Outfits in 3D First</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AT-HOME VISIT BOOKING MODAL */}
      {showVisitModal && (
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
              onClick={() => setShowVisitModal(false)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 20 }}
            >
              ✕
            </button>

            <div className="eyebrow">Doorstep Fitting</div>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>Schedule At-Home Measurement</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 20 }}>
              A certified technician or {tailor.user?.name} will visit your residence with measuring tapes, collar guides, and fabric swatches.
            </p>

            {visitSuccess ? (
              <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: 16, borderRadius: 8, textAlign: 'center', fontWeight: 600 }}>
                {visitSuccess}
              </div>
            ) : (
              <form onSubmit={handleBookVisit}>
                <div className="field">
                  <label>Preferred Visit Date</label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="field">
                  <label>Time Slot</label>
                  <select value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)}>
                    <option value="10:00 AM - 12:00 PM">Morning (10:00 AM - 12:00 PM)</option>
                    <option value="02:00 PM - 04:00 PM">Afternoon (02:00 PM - 04:00 PM)</option>
                    <option value="05:00 PM - 07:30 PM">Evening (05:00 PM - 07:30 PM)</option>
                  </select>
                </div>

                <div className="field">
                  <label>Doorstep Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Flat / House No, Apartment, Street name"
                    value={visitStreet}
                    onChange={(e) => setVisitStreet(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label>City</label>
                    <input type="text" value={visitCity} onChange={(e) => setVisitCity(e.target.value)} required />
                  </div>
                  <div className="field">
                    <label>Phone Number</label>
                    <input type="tel" value={visitPhone} onChange={(e) => setVisitPhone(e.target.value)} required />
                  </div>
                </div>

                <div style={{ background: 'var(--bg-subtle)', padding: 12, borderRadius: 6, fontSize: 12, color: 'var(--ink-secondary)', marginBottom: 16 }}>
                  Doorstep visit is complimentary with your custom stitching order.
                </div>

                <button type="submit" className="btn btn-primary btn-pill" style={{ width: '100%' }}>
                  Confirm Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PORTFOLIO IMAGE MODAL */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(20, 14, 34, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card"
            style={{ maxWidth: 620, width: '100%', overflow: 'hidden', borderRadius: 14, position: 'relative' }}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close work preview"
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.94)',
                color: '#991B1B',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              }}
            >
              <CloseIcon size={16} />
            </button>
            <img src={activeImage.imageUrl} alt={activeImage.title} style={{ width: '100%', maxHeight: 420, objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
            <div style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 10, flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: 18, margin: 0, color: '#991B1B' }}>{activeImage.title}</h3>
                <span className="tape-badge">{activeImage.category}</span>
              </div>
              <p style={{ color: '#4B566B', fontSize: 14, lineHeight: 1.55, marginBottom: 16 }}>
                {activeImage.description}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (requireCustomerAuth(`/order/new/${tailor._id}`)) {
                      navigate(`/order/new/${tailor._id}`);
                    }
                  }}
                  className="btn btn-primary btn-sm"
                >
                  <ScissorsIcon size={14} />
                  <span>Get This Stitched By {tailor.user?.name?.split(' ')[0]}</span>
                </button>
                <Link to="/virtual-try-on?mode=camera" className="btn btn-outline btn-sm">
                  <CameraIcon size={14} />
                  <span>Try Outfit in 3D</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
