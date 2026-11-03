import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import TailorCard from '../components/TailorCard';
import { TRYON_FABRICS } from '../components/ARCameraTryOn';

const CATEGORIES = [
  { id: 'suits', icon: '🤵', title: "Suits & Blazers", sub: '2 & 3-Piece Bespoke', link: '/tailors?service=Suits' },
  { id: 'women', icon: '👗', title: "Women's Couture", sub: 'Blouses, Lehengas & Gowns', link: '/tailors?service=Couture' },
  { id: 'shirts', icon: '👔', title: "Shirts & Trousers", sub: 'Handcrafted Fits', link: '/tailors?service=Shirts' },
  { id: 'ethnic', icon: '🥻', title: "Kurta & Sherwani", sub: 'Festive & Weddings', link: '/tailors?service=Ethnic' },
  { id: 'alter', icon: '✂️', title: "Express Alterations", sub: 'Hemming & Tapering', link: '/alterations' },
  { id: 'fabrics', icon: '🧵', title: "Pure Fabrics", sub: 'Wool, Linen & Silk', link: '/fabrics' },
  { id: 'camera', icon: '🎥', title: "3D AR Try-On", sub: 'Lenskart Live Mirror', link: '/virtual-try-on' },
  { id: 'home', icon: '📏', title: "Doorstep Fitting", sub: 'Master Tailor At Home', link: '/tailors' },
];

const TESTIMONIALS = [
  {
    name: 'Vikramaditya Roy',
    city: 'Patna',
    garment: 'Bespoke 3-Piece Italian Wool Suit',
    rating: 5,
    comment: 'The 3D camera mirror let me see how the Peak Lapel looked on my frame before placing the order. The master tailor visited for trial, and the fit is 100% sharp.',
    avatar: 'VR',
  },
  {
    name: 'Ananya Sharma',
    city: 'Bhagalpur',
    garment: 'Handcrafted Tussar Silk Saree Blouse',
    rating: 5,
    comment: 'I tested the sweetheart neckline using the camera try-on feature! TailorConnect matched me with a verified specialist who delivered in 4 days.',
    avatar: 'AS',
  },
  {
    name: 'Rohan Mehra',
    city: 'Ranchi',
    garment: 'Irish Linen Handcrafted Shirts',
    rating: 5,
    comment: 'Saved my measurement profile once. Now I reorder custom fitted shirts with 1 click without ever leaving my desk. Flawless user experience!',
    avatar: 'RM',
  },
];

export default function Home() {
  const [featuredTailors, setFeaturedTailors] = useState([]);
  const [activeTab, setActiveTab] = useState('stitching'); // 'stitching' | 'alteration' | 'doorstep'
  const [selectedService, setSelectedService] = useState('Two-Piece Bespoke Suit');
  const [selectedCity, setSelectedCity] = useState('Patna');
  const [selectedFittingType, setSelectedFittingType] = useState('Home Visit');
  const navigate = useNavigate();

  // Interactive Live Customizer Card state
  const [selectedFabric, setSelectedFabric] = useState(TRYON_FABRICS[0]);
  const [selectedLapel, setSelectedLapel] = useState('Peak Lapel');

  useEffect(() => {
    getTailors()
      .then((res) => {
        setFeaturedTailors(res.data.tailors || []);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleQuickBook = (e) => {
    e.preventDefault();
    if (activeTab === 'alteration') {
      navigate('/alterations');
    } else {
      navigate(`/tailors?service=${encodeURIComponent(selectedService)}&city=${encodeURIComponent(selectedCity)}`);
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* HERO SECTION — Modern Responsive Atelier Header */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF6F0 100%)',
          borderBottom: '1px solid var(--border)',
          padding: '48px 0 64px',
          position: 'relative',
        }}
      >
        <div className="container">
          <div className="hero-grid">
            {/* Left Content Column */}
            <div>
              <div className="eyebrow">✨ India's Premier Bespoke Fitting App</div>
              <h1
                style={{
                  fontSize: 'clamp(32px, 4.2vw, 52px)',
                  lineHeight: 1.15,
                  color: 'var(--ink)',
                  marginTop: 10,
                  marginBottom: 16,
                  fontWeight: 700,
                }}
              >
                Crafted to fit you <span style={{ color: 'var(--thread)', fontStyle: 'italic' }}>flawlessly.</span>
              </h1>
              <p
                style={{
                  fontSize: 'clamp(15px, 2vw, 17px)',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.6,
                  maxWidth: 580,
                  marginBottom: 28,
                }}
              >
                Connect with certified master tailors, try outfits live on your webcam with our <strong>Lenskart-style 3D AR Mirror</strong>, or book a master craftsman for doorstep fitting sessions with 100% fit guarantee.
              </p>

              {/* Floating Quick Booking Widget */}
              <div
                className="card"
                style={{
                  padding: 24,
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1.5px solid var(--border-strong)',
                  background: '#FFFFFF',
                }}
              >
                {/* Tabs */}
                <div className="booking-tabs">
                  <button
                    onClick={() => setActiveTab('stitching')}
                    style={{
                      background: activeTab === 'stitching' ? 'var(--thread)' : 'transparent',
                      color: activeTab === 'stitching' ? '#FFFFFF' : 'var(--ink-secondary)',
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 13.5,
                      fontWeight: 700,
                      transition: 'all 0.2s',
                    }}
                  >
                    👔 Custom Tailoring
                  </button>
                  <button
                    onClick={() => setActiveTab('alteration')}
                    style={{
                      background: activeTab === 'alteration' ? 'var(--thread)' : 'transparent',
                      color: activeTab === 'alteration' ? '#FFFFFF' : 'var(--ink-secondary)',
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 13.5,
                      fontWeight: 700,
                      transition: 'all 0.2s',
                    }}
                  >
                    ✂️ Alteration &amp; Repair
                  </button>
                  <button
                    onClick={() => setActiveTab('doorstep')}
                    style={{
                      background: activeTab === 'doorstep' ? 'var(--thread)' : 'transparent',
                      color: activeTab === 'doorstep' ? '#FFFFFF' : 'var(--ink-secondary)',
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 13.5,
                      fontWeight: 700,
                      transition: 'all 0.2s',
                    }}
                  >
                    📏 Doorstep Visit
                  </button>
                </div>

                {/* Form fields */}
                <form onSubmit={handleQuickBook}>
                  <div className="booking-fields">
                    {/* Field 1: Garment */}
                    <div className="field" style={{ margin: 0 }}>
                      <label>Garment Type</label>
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        style={{ padding: '10px 12px' }}
                      >
                        <option value="Two-Piece Bespoke Suit">Two-Piece Bespoke Suit</option>
                        <option value="Royal Bandhgala / Jodhpuri">Royal Bandhgala / Jodhpuri</option>
                        <option value="Formal Tailored Shirt">Formal Tailored Shirt</option>
                        <option value="Kurta & Pajama">Silk Kurta &amp; Churidar</option>
                        <option value="Designer Saree Blouse">Designer Saree Blouse</option>
                        <option value="Bridal Lehenga">Bridal Lehenga Fitting</option>
                      </select>
                    </div>

                    {/* Field 2: City */}
                    <div className="field" style={{ margin: 0 }}>
                      <label>City / Location</label>
                      <select
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                        style={{ padding: '10px 12px' }}
                      >
                        <option value="Patna">📍 Patna</option>
                        <option value="Bhagalpur">📍 Bhagalpur</option>
                        <option value="Ranchi">📍 Ranchi</option>
                        <option value="Kolkata">📍 Kolkata</option>
                        <option value="New Delhi">📍 New Delhi</option>
                        <option value="Mumbai">📍 Mumbai</option>
                      </select>
                    </div>

                    {/* Field 3: Fitting Option */}
                    <div className="field" style={{ margin: 0 }}>
                      <label>Fitting Option</label>
                      <select
                        value={selectedFittingType}
                        onChange={(e) => setSelectedFittingType(e.target.value)}
                        style={{ padding: '10px 12px' }}
                      >
                        <option value="Home Visit">🏠 Doorstep Master Tailor</option>
                        <option value="Boutique Visit">🏬 Visit Tailor Boutique</option>
                        <option value="Digital Measurements">📏 Digital 9-Point Guide</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="booking-actions">
                    <button
                      type="submit"
                      className="btn btn-primary btn-pill btn-lg"
                      style={{ boxShadow: '0 4px 16px var(--thread-glow)' }}
                    >
                      <span>🔍 Find Tailors &amp; Book Fitting</span>
                    </button>
                    <Link to="/virtual-try-on" className="btn btn-outline btn-pill btn-lg" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span>🎥</span>
                      <span>Open 3D Camera Try-On</span>
                    </Link>
                  </div>
                </form>

                {/* Trust Badges */}
                <div className="trust-badges" style={{ marginTop: 18, paddingTop: 14, borderTop: '1px dashed var(--border)', fontSize: 12.5, color: 'var(--ink-muted)' }}>
                  <span>✓ 100% Fit Guarantee</span>
                  <span>✓ Basted Trial Fitting</span>
                  <span>✓ 48h Express Delivery</span>
                  <span>✓ Verified Master Craftsmen</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Visual Card: 3D AR Teaser */}
            <div>
              <div
                className="card"
                style={{
                  background: '#FFFFFF',
                  borderRadius: 'var(--radius-xl)',
                  padding: '24px 20px',
                  border: '1.5px solid var(--border)',
                  boxShadow: 'var(--shadow-float)',
                  position: 'relative',
                }}
              >
                {/* Floating Top Pill */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span
                    style={{
                      background: 'rgba(239, 68, 68, 0.12)',
                      color: '#DC2626',
                      border: '1px solid #F87171',
                      padding: '3px 10px',
                      borderRadius: 99,
                      fontSize: 11.5,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#DC2626' }} />
                    Lenskart 3D Try-On
                  </span>
                  <Link to="/virtual-try-on" style={{ fontSize: 13, fontWeight: 700, color: 'var(--thread)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span>Launch Camera</span>
                    <span>&rarr;</span>
                  </Link>
                </div>

                {/* Garment Visual Box */}
                <div
                  style={{
                    background: 'radial-gradient(circle at 50% 40%, #FAF6F0 0%, #EDE5D8 100%)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px 16px',
                    textAlign: 'center',
                    position: 'relative',
                    border: '1px solid var(--border)',
                    marginBottom: 18,
                  }}
                >
                  {/* Silhouette Visual */}
                  <div
                    style={{
                      width: 140,
                      height: 175,
                      margin: '0 auto',
                      borderRadius: '18px',
                      background: selectedFabric.hex,
                      boxShadow: '0 14px 28px rgba(0,0,0,0.25)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      transition: 'background 0.3s ease',
                      position: 'relative',
                    }}
                  >
                    <span style={{ fontSize: 40 }}>🧥</span>
                    <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>
                      {selectedLapel}
                    </span>
                    <span style={{ fontSize: 9.5, opacity: 0.85 }}>
                      Bespoke Cut
                    </span>

                    {/* Floating tape tag */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -10,
                        background: 'var(--brass)',
                        color: '#FFFFFF',
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 99,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                      }}
                    >
                      Fit: 99.4%
                    </div>
                  </div>

                  <div style={{ marginTop: 20, fontSize: 14.5, fontWeight: 700, color: 'var(--ink)' }}>
                    Two-Piece Handcrafted Suit
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                    Selected Fabric: <strong>{selectedFabric.name}</strong>
                  </div>
                </div>

                {/* Fabric Swatch Selectors */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', color: 'var(--ink-muted)', display: 'block', marginBottom: 8 }}>
                    Quick Fabric Texture Swap
                  </label>
                  <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
                    {TRYON_FABRICS.slice(0, 5).map((swatch) => (
                      <button
                        key={swatch.id}
                        onClick={() => setSelectedFabric(swatch)}
                        title={swatch.name}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: swatch.hex,
                          border: selectedFabric.id === swatch.id ? '3px solid var(--thread)' : '2px solid #FFFFFF',
                          boxShadow: selectedFabric.id === swatch.id ? '0 0 0 2px var(--thread-glow)' : '0 2px 4px rgba(0,0,0,0.1)',
                          cursor: 'pointer',
                          flexShrink: 0,
                          transition: 'transform 0.15s',
                          transform: selectedFabric.id === swatch.id ? 'scale(1.12)' : 'scale(1)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Price quote and Customizer Link */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: 14,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <div>
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Starting Price</span>
                    <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--thread)' }}>₹2,450</div>
                  </div>
                  <Link to="/virtual-try-on" className="btn btn-primary btn-sm btn-pill" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>🎥 Try on Me Now</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED SPOTLIGHT: LENSKART-STYLE 3D CAMERA TRY-ON BANNER */}
      <section className="section-tight" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, #1C1917 0%, #2A241C 100%)',
              color: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(28px, 4vw, 44px)',
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr',
              gap: 32,
              alignItems: 'center',
              boxShadow: 'var(--shadow-float)',
            }}
            className="cta-banner-grid"
          >
            <div>
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--thread) 0%, #D45B28 100%)',
                  color: '#FFFFFF',
                  fontSize: 11.5,
                  fontWeight: 800,
                  padding: '4px 12px',
                  borderRadius: 99,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>🎥</span>
                <span>Exclusive Feature</span>
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(26px, 3.2vw, 38px)', marginTop: 14, marginBottom: 14, fontWeight: 700 }}>
                Try Before You Stitch: Lenskart-Style 3D Live Camera Mirror
              </h2>
              <p style={{ color: '#E7E1D8', fontSize: 15.5, lineHeight: 1.6, marginBottom: 24, maxWidth: 540 }}>
                No more guessing how a blazer cut, royal bandhgala, or silk kurta looks on you. Turn on your webcam or upload a photo to see real-time drape, change fabrics instantly, take snapshots, and book your master tailor fitting.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/virtual-try-on" className="btn btn-primary btn-pill btn-lg" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>📹 Launch Live Camera Try-On</span>
                </Link>
                <Link to="/tailors" className="btn btn-outline btn-pill btn-lg" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}>
                  Browse Master Tailors
                </Link>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'var(--radius-lg)',
                padding: 24,
                border: '1px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>📱</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>Works On Any Phone &amp; Laptop</div>
                    <div style={{ fontSize: 12.5, color: '#C8C2B8' }}>Live browser AR with zero app installation required</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>📸</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>Instant High-Res Photo Capture</div>
                    <div style={{ fontSize: 12.5, color: '#C8C2B8' }}>Download your fitted look &amp; share with family or friends</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>✨</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>1-Click Stitch Handoff</div>
                    <div style={{ fontSize: 12.5, color: '#C8C2B8' }}>Passes exact fabric, lapel &amp; sizing directly to your tailor</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION — Responsive Grid */}
      <section className="section" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 650, margin: '0 auto 40px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Tailoring Services &amp; Styles</div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 12 }}>
              Explore Bespoke Categories
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5 }}>
              From formal Italian wool suits to bridal blouses and instant alterations, select your desired service to discover verified master tailors.
            </p>
          </div>

          <div className="category-grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                className="category-card"
                style={{ textDecoration: 'none' }}
              >
                <div className="category-icon-circle">{cat.icon}</div>
                <div>
                  <h4 style={{ fontSize: 14, color: 'var(--ink)', marginBottom: 4, fontWeight: 700 }}>{cat.title}</h4>
                  <span style={{ fontSize: 11.5, color: 'var(--ink-muted)', lineHeight: 1.3, display: 'block' }}>{cat.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="section" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 650, margin: '0 auto 44px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Simple &amp; Guaranteed</div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 12 }}>
              How Custom Fitting Works
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5 }}>
              Get handcrafted garments delivered to your doorstep in three easy steps with full platform backing and trial sessions.
            </p>
          </div>

          <div className="grid-3">
            {/* Step 1 */}
            <div
              className="card"
              style={{
                padding: 28,
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border)',
                background: '#FFFFFF',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'var(--thread-light)',
                  color: 'var(--thread)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 18,
                  marginBottom: 16,
                  border: '1.5px dashed var(--thread)',
                }}
              >
                01
              </div>
              <h3 style={{ fontSize: 18, marginBottom: 8, fontWeight: 700 }}>Try on Camera &amp; Pick Style</h3>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Use our 3D AR Mirror to see fabrics on your webcam, or browse verified artisans by ratings, turnaround times, and garment specialty.
              </p>
            </div>

            {/* Step 2 */}
            <div
              className="card"
              style={{
                padding: 28,
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border)',
                background: '#FFFFFF',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'var(--brass-light)',
                  color: 'var(--brass-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 18,
                  marginBottom: 16,
                  border: '1.5px dashed var(--brass)',
                }}
              >
                02
              </div>
              <h3 style={{ fontSize: 18, marginBottom: 8, fontWeight: 700 }}>Doorstep or Digital Fitting</h3>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Schedule a master tailor to visit your residence with measuring tapes and fabric swatches, or enter your measurements online.
              </p>
            </div>

            {/* Step 3 */}
            <div
              className="card"
              style={{
                padding: 28,
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border)',
                background: '#FFFFFF',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'var(--success-bg)',
                  color: 'var(--success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 18,
                  marginBottom: 16,
                  border: '1.5px dashed var(--success)',
                }}
              >
                03
              </div>
              <h3 style={{ fontSize: 18, marginBottom: 8, fontWeight: 700 }}>Trial Session &amp; Delivery</h3>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Try the basted fitting before final hand-finish. Enjoy 100% fit satisfaction with free alterations if it is not completely flawless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED MASTER TAILORS SHOWCASE */}
      <section className="section" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 14 }}>
            <div>
              <div className="eyebrow">Verified Bespoke Artisans</div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                Top-Rated Tailors Near You
              </h2>
            </div>
            <Link to="/tailors" className="btn btn-outline btn-pill">
              View All 150+ Tailors &rarr;
            </Link>
          </div>

          <div className="grid-3">
            {featuredTailors.slice(0, 3).map((tailor) => (
              <TailorCard key={tailor._id} tailor={tailor} />
            ))}
            {featuredTailors.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', color: 'var(--ink-muted)' }}>
                Loading verified master tailors...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="section" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 40px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Real Fit Experiences</div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 12 }}>
              Loved by Discerning Clients
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5 }}>
              See how bespoke tailoring and live 3D try-on delivered unmatched fit satisfaction.
            </p>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card"
                style={{
                  padding: 24,
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1.5px solid var(--border)',
                  background: '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', gap: 4, color: 'var(--brass)', fontSize: 16, marginBottom: 12 }}>
                  {'★'.repeat(t.rating)}
                </div>
                <p style={{ fontSize: 14, color: 'var(--ink)', lineHeight: 1.6, flex: 1, marginBottom: 18 }}>
                  "{t.comment}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'var(--thread-light)',
                      color: 'var(--thread)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13.5,
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{t.garment} &bull; {t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
