import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTailorById, addTailorReview, bookAppointment } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

export default function TailorProfile() {
  const { id } = useParams();
  const { user } = useAuth();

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
    getTailorById(id)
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
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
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
        <div style={{ fontSize: 28, marginBottom: 12 }}>🧵</div>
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
                  background: '#0D0F14',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                {(tailor.user?.name || 'M').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h1 style={{ fontSize: 'clamp(24px, 3vw, 30px)', color: 'var(--ink)' }}>{tailor.user?.name}</h1>
                  {tailor.isVerified && (
                    <span className="badge badge--status-Ready">
                      Verified Master Tailor
                    </span>
                  )}
                </div>

                <div className="num" style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6, fontSize: 13.5, color: 'var(--ink-muted)', flexWrap: 'wrap' }}>
                  <span>{tailor.workshopAddress || `${tailor.location?.city}, ${tailor.location?.state}`}</span>
                  <span>&bull;</span>
                  <span><strong>{tailor.turnaroundDays || 4} Days</strong> turnaround</span>
                  <span>&bull;</span>
                  <span>{tailor.experienceYears} Yrs Experience</span>
                  <span style={{ color: 'var(--ink)', fontWeight: 600 }}>
                    {tailor.ratingAverage?.toFixed(1) || '4.8'}★ ({tailor.ratingCount || 0})
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              {tailor.atHomeVisitAvailable && (
                <button onClick={() => setShowVisitModal(true)} className="btn btn-outline btn-pill">
                  Book Doorstep Visit
                </button>
              )}
              <Link to={`/order/new/${tailor._id}`} className="btn btn-primary btn-pill">
                Commission Order
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: 36 }}>
        <div className="profile-grid">
          {/* LEFT COLUMN: 8 Slide 9 Elements */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* 1. Professional Summary */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Master Artisan Bio</div>
              <h2 style={{ fontSize: 20, marginBottom: 12 }}>Professional Summary</h2>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.65 }}>
                {tailor.professionalSummary || 'Experienced custom tailor offering bespoke menswear, ethnic wear, and alterations with precision craftsmanship.'}
              </p>
              {tailor.operatingHours && (
                <div style={{ marginTop: 14, fontSize: 13.5, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>🕒 <strong>Operating Hours:</strong> {tailor.operatingHours}</span>
                </div>
              )}
            </div>

            {/* 2. Services Offered & Rates */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Bespoke Services &amp; Rates</div>
              <h2 style={{ fontSize: 20, marginBottom: 16 }}>Services Offered</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
                {tailor.servicesOffered?.map((s) => (
                  <div
                    key={s}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <span style={{ color: 'var(--thread)', fontSize: 16 }}>✔</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{s}</span>
                  </div>
                ))}
              </div>

              {/* Pricing breakdown */}
              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  background: 'var(--brass-light)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--brass-border)',
                  display: 'flex',
                  justifyContent: 'space-around',
                  textAlign: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 12, color: 'var(--brass-dark)', fontWeight: 700 }}>Custom Stitching Starts At</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>₹{tailor.pricing?.customStitchingStartsAt || 550}</div>
                </div>
                <div style={{ width: 1, background: 'var(--brass-border)' }} />
                <div>
                  <div style={{ fontSize: 12, color: 'var(--brass-dark)', fontWeight: 700 }}>Alterations Start At</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>₹{tailor.pricing?.alterationsStartAt || 120}</div>
                </div>
                <div style={{ width: 1, background: 'var(--brass-border)' }} />
                <div>
                  <div style={{ fontSize: 12, color: 'var(--brass-dark)', fontWeight: 700 }}>Home Visit Consultation</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>
                    {tailor.pricing?.consultationFee ? `₹${tailor.pricing.consultationFee}` : 'Free with Order'}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Skills and Expertise */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Skills &amp; Techniques</div>
              <h2 style={{ fontSize: 20, marginBottom: 14 }}>Skills and Expertise</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {tailor.skills?.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 13,
                      fontWeight: 600,
                      color: 'var(--ink)',
                    }}
                  >
                    🧵 {skill}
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

            {/* 4. Education, Training & Certifications */}
            <div className="grid-2">
              {/* Education & Training */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Turnaround Commitment</div>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>Education &amp; Training</h3>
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

              {/* Certifications and Awards */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Payment &amp; Guarantee</div>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>Certifications &amp; Awards</h3>
                {tailor.certifications?.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {tailor.certifications.map((cert, idx) => (
                      <div key={idx} style={{ fontSize: 13.5 }}>
                        <strong style={{ color: 'var(--brass-dark)', display: 'block' }}>{cert.title}</strong>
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

            {/* 5. Equipment and Software */}
            <div className="card" style={{ padding: 28 }}>
              <div className="eyebrow">Atelier Machinery &amp; Tools</div>
              <h2 style={{ fontSize: 20, marginBottom: 14 }}>Equipment &amp; Atelier Machinery</h2>
              {tailor.equipment?.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
                  {tailor.equipment.map((eq, i) => (
                    <div
                      key={i}
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--border)',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 13,
                        color: 'var(--ink-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span>⚙️</span>
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
                  Industrial lockstitch machinery, computerized embroidery, and high-pressure steam pressing.
                </p>
              )}
            </div>

            {/* 6. Portfolio Showcase */}
            {tailor.portfolio?.length > 0 && (
              <div className="card" style={{ padding: 28 }}>
                <h2 style={{ fontSize: 20, marginBottom: 14 }}>Master Portfolio &amp; Completed Stitches</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
                  {tailor.portfolio.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveImage(item)}
                      style={{
                        cursor: 'pointer',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        background: '#FFFFFF',
                      }}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        style={{ width: '100%', height: 160, objectFit: 'cover' }}
                      />
                      <div style={{ padding: 12 }}>
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--ink)' }}>{item.title}</div>
                        <div style={{ fontSize: 12, color: 'var(--thread)', marginTop: 2 }}>{item.category}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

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
            <div className="card" style={{ padding: 24, position: 'sticky', top: 90 }}>
              <div className="eyebrow">Workshop &amp; Contact</div>
              <h3 style={{ fontSize: 18, marginBottom: 14 }}>Contact Information</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, marginBottom: 20 }}>
                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 12, fontWeight: 700 }}>WORKSHOP PHONE</span>
                  <a href={`tel:${tailor.user?.phone || '6201670460'}`} style={{ fontWeight: 600, color: 'var(--ink)' }}>
                    📞 {tailor.user?.phone || '6201670460'}
                  </a>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 12, fontWeight: 700 }}>DIRECT EMAIL</span>
                  <a href={`mailto:${tailor.user?.email}`} style={{ fontWeight: 600, color: 'var(--thread)' }}>
                    ✉️ {tailor.user?.email}
                  </a>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 12, fontWeight: 700 }}>WORKSHOP LOCATION</span>
                    <span style={{ color: 'var(--ink)', lineHeight: 1.4 }}>
                      {tailor.workshopAddress || `${tailor.location?.city}, ${tailor.location?.state}`}
                    </span>
                  </div>

                  <div>
                    <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: 12, fontWeight: 700 }}>PLATFORM MEDIATION</span>
                    <span style={{ color: 'var(--success)', fontWeight: 600 }}>
                      Protected by TailorConnect 7-Day Fit Guarantee
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to={`/order/new/${tailor._id}`} className="btn btn-primary" style={{ width: '100%' }}>
                    Place Custom Order
                  </Link>

                  {tailor.atHomeVisitAvailable && (
                    <button onClick={() => setShowVisitModal(true)} className="btn btn-outline" style={{ width: '100%' }}>
                      Book Home Fitting Visit
                    </button>
                  )}

                <Link to="/virtual-try-on" className="btn btn-ghost" style={{ width: '100%', textAlign: 'center', fontSize: 13 }}>
                  ✨ Open Virtual Try-On First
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
            background: 'rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card"
            style={{ maxWidth: 640, width: '100%', overflow: 'hidden', borderRadius: 12 }}
          >
            <img src={activeImage.imageUrl} alt={activeImage.title} style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3 style={{ fontSize: 18 }}>{activeImage.title}</h3>
                <span className="tape-badge">{activeImage.category}</span>
              </div>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 14, margin: 0 }}>
                {activeImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
