import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import TailorCard from '../components/TailorCard';

const CATEGORIES = [
  { id: 'suits', icon: '🤵', title: "Suits & Blazers", sub: '2-Piece & 3-Piece Bespoke', link: '/tailors?service=Suits' },
  { id: 'women', icon: '👗', title: "Women's Couture", sub: 'Blouses, Lehengas & Gowns', link: '/tailors?service=Couture' },
  { id: 'shirts', icon: '👔', title: "Shirts & Trousers", sub: 'Formal & Casual Handcrafted', link: '/tailors?service=Shirts' },
  { id: 'ethnic', icon: '🥻', title: "Kurta & Sherwani", sub: 'Festive & Wedding Ensembles', link: '/tailors?service=Ethnic' },
  { id: 'alter', icon: '✂️', title: "Express Alterations", sub: 'Hemming, Tapering & Fitting', link: '/alterations' },
  { id: 'fabrics', icon: '🧵', title: "Pure Fabrics", sub: 'Italian Wool, Linen & Silk', link: '/fabrics' },
  { id: 'home', icon: '📏', title: "Doorstep Fitting", sub: 'Master Tailor At Your Home', link: '/tailors' },
  { id: 'bulk', icon: '🏢', title: "Corporate & Bulk", sub: 'Hotels, Offices & Uniforms', link: '/corporate' },
];

const FABRIC_SWATCHES = [
  { name: 'Italian Navy Wool', color: '#1B2A4A', hex: '#1B2A4A' },
  { name: 'Pure Tussar Silk Gold', color: '#C8963E', hex: '#C8963E' },
  { name: 'Irish Oatmeal Linen', color: '#D4C5B0', hex: '#D4C5B0' },
  { name: 'Oxford Sky Cotton', color: '#7E9BB8', hex: '#7E9BB8' },
  { name: 'Burgundy Velvet', color: '#6A1A24', hex: '#6A1A24' },
];

const TESTIMONIALS = [
  {
    name: 'Vikramaditya Roy',
    city: 'Patna',
    garment: 'Bespoke 3-Piece Suit in Merino Wool',
    rating: 5,
    comment: 'The shoulder drape and chest canvas fit like a dream. The master tailor visited my residence for measurements, and the trial fitting was flawless.',
    avatar: 'VR',
  },
  {
    name: 'Ananya Sharma',
    city: 'Bhagalpur',
    garment: 'Hand-Embroidered Silk Blouse & Lehenga',
    rating: 5,
    comment: 'Finding a reliable tailor for bridal blouses used to be stressful. TailorConnect matched me with a specialist who delivered in 4 days!',
    avatar: 'AS',
  },
  {
    name: 'Rohan Mehra',
    city: 'Ranchi',
    garment: 'Italian Linen Shirts (Set of 3)',
    rating: 5,
    comment: 'Saved my measurement profile once. Now I reorder custom fitted shirts with 1 click without ever leaving my desk.',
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
  const [selectedSwatch, setSelectedSwatch] = useState(FABRIC_SWATCHES[0]);
  const [selectedLapel, setSelectedLapel] = useState('Peak Lapel');
  const [selectedButtons, setSelectedButtons] = useState('2-Button Classic');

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
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* HERO SECTION — Figma Tailor Booking Header */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF6F0 100%)',
          borderBottom: '1px solid var(--border)',
          padding: '60px 0 76px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.25fr 0.95fr',
              gap: 48,
              alignItems: 'center',
            }}
          >
            {/* Left Content Column */}
            <div>
              <div className="eyebrow">✨ Bespoke Tailoring &amp; Custom Fitting App</div>
              <h1
                style={{
                  fontSize: 'clamp(36px, 4.3vw, 54px)',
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
                  fontSize: '17px',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.6,
                  maxWidth: 580,
                  marginBottom: 32,
                }}
              >
                Connect with certified master artisans, schedule doorstep measurement visits, or customize handcrafted garments with our digital fitting studio and <strong>100% fit perfection guarantee</strong>.
              </p>

              {/* Floating Quick Booking Widget (Figma Style) */}
              <div
                className="card"
                style={{
                  padding: 24,
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1.5px solid var(--border-strong)',
                  background: '#FFFFFF',
                }}
              >
                {/* Tabs */}
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginBottom: 20,
                    borderBottom: '1px solid var(--border)',
                    paddingBottom: 14,
                  }}
                >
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
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                      gap: 14,
                      marginBottom: 18,
                    }}
                  >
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
                      </select>
                    </div>

                    {/* Field 3: Fitting Type */}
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
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <button
                      type="submit"
                      className="btn btn-primary btn-pill btn-lg"
                      style={{ flex: 1, boxShadow: '0 4px 16px var(--thread-glow)' }}
                    >
                      <span>🔍 Find Tailors &amp; Book Fitting</span>
                    </button>
                    <Link to="/virtual-try-on" className="btn btn-outline btn-pill btn-lg">
                      🎨 3D Customizer
                    </Link>
                  </div>
                </form>

                {/* Trust Badges */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 18,
                    paddingTop: 14,
                    borderTop: '1px dashed var(--border)',
                    fontSize: 12.5,
                    color: 'var(--ink-muted)',
                    flexWrap: 'wrap',
                    gap: 10,
                  }}
                >
                  <span>✓ 100% Fit Guarantee</span>
                  <span>✓ Doorstep Trial Fitting</span>
                  <span>✓ 48h Express Turnaround</span>
                  <span>✓ Verified Master Craftsmen</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Visual Card */}
            <div>
              <div
                className="card"
                style={{
                  background: '#FFFFFF',
                  borderRadius: 'var(--radius-xl)',
                  padding: 28,
                  border: '1.5px solid var(--border)',
                  boxShadow: 'var(--shadow-float)',
                  position: 'relative',
                }}
              >
                {/* Floating Top Pill */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <span className="tape-badge">Interactive Fitting Studio</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--thread)' }}>Live Configuration</span>
                </div>

                {/* Garment Visual Box */}
                <div
                  style={{
                    background: 'var(--bg)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '30px 20px',
                    textAlign: 'center',
                    position: 'relative',
                    border: '1px solid var(--border)',
                    marginBottom: 20,
                  }}
                >
                  {/* Silhouette SVG Graphic */}
                  <div
                    style={{
                      width: 140,
                      height: 170,
                      margin: '0 auto',
                      borderRadius: '16px',
                      background: selectedSwatch.color,
                      boxShadow: '0 12px 28px rgba(0,0,0,0.22)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      transition: 'background 0.3s ease',
                      position: 'relative',
                    }}
                  >
                    <span style={{ fontSize: 36 }}>🧥</span>
                    <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>
                      {selectedLapel}
                    </span>
                    <span style={{ fontSize: 9.5, opacity: 0.85 }}>
                      {selectedButtons}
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
                      Bespoke Fit
                    </div>
                  </div>

                  <div style={{ marginTop: 22, fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>
                    Two-Piece Handcrafted Suit
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                    Selected Fabric: <strong>{selectedSwatch.name}</strong>
                  </div>
                </div>

                {/* Fabric Swatch Selectors */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', display: 'block', marginBottom: 8 }}>
                    Select Fabric Swatch
                  </label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {FABRIC_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.name}
                        onClick={() => setSelectedSwatch(swatch)}
                        title={swatch.name}
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: '50%',
                          background: swatch.color,
                          border: selectedSwatch.name === swatch.name ? '3px solid var(--thread)' : '2px solid #FFFFFF',
                          boxShadow: selectedSwatch.name === swatch.name ? '0 0 0 2px var(--thread-glow), 0 2px 6px rgba(0,0,0,0.15)' : '0 2px 5px rgba(0,0,0,0.1)',
                          cursor: 'pointer',
                          transition: 'transform 0.15s',
                          transform: selectedSwatch.name === swatch.name ? 'scale(1.12)' : 'scale(1)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Style Customizer Options */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Lapel</label>
                    <select
                      value={selectedLapel}
                      onChange={(e) => setSelectedLapel(e.target.value)}
                      style={{ width: '100%', padding: '6px 8px', fontSize: 12.5, borderRadius: 'var(--radius-xs)', border: '1px solid var(--border)' }}
                    >
                      <option value="Peak Lapel">Peak Lapel</option>
                      <option value="Notch Lapel">Notch Lapel</option>
                      <option value="Shawl Lapel">Shawl Lapel</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Buttons</label>
                    <select
                      value={selectedButtons}
                      onChange={(e) => setSelectedButtons(e.target.value)}
                      style={{ width: '100%', padding: '6px 8px', fontSize: 12.5, borderRadius: 'var(--radius-xs)', border: '1px solid var(--border)' }}
                    >
                      <option value="2-Button Classic">2-Button Classic</option>
                      <option value="1-Button Modern">1-Button Modern</option>
                      <option value="Double Breasted">Double Breasted</option>
                    </select>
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
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Estimated Cost</span>
                    <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--thread)' }}>₹2,450</div>
                  </div>
                  <Link to="/virtual-try-on" className="btn btn-outline btn-sm btn-pill">
                    Open Full Studio &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION — Figma Circular/Rounded Cards */}
      <section className="section" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 650, margin: '0 auto 44px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Tailoring Services &amp; Styles</div>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', marginBottom: 12 }}>
              Explore Bespoke Categories
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5 }}>
              From formal Italian wool suits to bridal blouses and instant alterations, select your desired service to discover verified master tailors.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
              gap: 16,
            }}
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                className="category-card"
                style={{ textDecoration: 'none' }}
              >
                <div className="category-icon-circle">{cat.icon}</div>
                <div>
                  <h4 style={{ fontSize: 14.5, color: 'var(--ink)', marginBottom: 4, fontWeight: 700 }}>{cat.title}</h4>
                  <span style={{ fontSize: 11.5, color: 'var(--ink-muted)', lineHeight: 1.3, display: 'block' }}>{cat.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION — Figma 3-Step Flow */}
      <section className="section" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 650, margin: '0 auto 48px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Simple &amp; Guaranteed</div>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', marginBottom: 12 }}>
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
                padding: 32,
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border)',
                background: '#FFFFFF',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: 'var(--thread-light)',
                  color: 'var(--thread)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 20,
                  marginBottom: 20,
                  border: '1.5px dashed var(--thread)',
                }}
              >
                01
              </div>
              <h3 style={{ fontSize: 20, marginBottom: 10, fontWeight: 700 }}>Choose Style &amp; Tailor</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Browse certified master tailors by ratings, distance, and garment specialty. Select your favorite fabrics from our marketplace or provide your own unstitched material.
              </p>
            </div>

            {/* Step 2 */}
            <div
              className="card"
              style={{
                padding: 32,
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border)',
                background: '#FFFFFF',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: 'var(--brass-light)',
                  color: 'var(--brass-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 20,
                  marginBottom: 20,
                  border: '1.5px dashed var(--brass)',
                }}
              >
                02
              </div>
              <h3 style={{ fontSize: 20, marginBottom: 10, fontWeight: 700 }}>Doorstep or Digital Fitting</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Schedule a master tailor to visit your doorstep with a measuring tape and fabric swatches, or input your 9 anatomical measurements with our guided diagram.
              </p>
            </div>

            {/* Step 3 */}
            <div
              className="card"
              style={{
                padding: 32,
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border)',
                background: '#FFFFFF',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: 'var(--success-bg)',
                  color: 'var(--success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 20,
                  marginBottom: 20,
                  border: '1.5px dashed var(--success)',
                }}
              >
                03
              </div>
              <h3 style={{ fontSize: 20, marginBottom: 10, fontWeight: 700 }}>Trial Fitting &amp; Hand-Delivery</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Enjoy a trial fitting session before final finishing. If any minor alteration is required, our tailor adjusts it for free until you are 100% satisfied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED MASTER TAILORS SHOWCASE */}
      <section className="section" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow">Verified Bespoke Artisans</div>
              <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)' }}>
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

      {/* DOORSTEP MEASUREMENT BANNER */}
      <section className="section-tight" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, #1C1917 0%, #2A241C 100%)',
              color: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: '48px 40px',
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr',
              gap: 36,
              alignItems: 'center',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            <div>
              <span
                style={{
                  background: 'var(--brass)',
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: 99,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Doorstep Bespoke Service
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(28px, 3.2vw, 38px)', marginTop: 14, marginBottom: 14 }}>
                Don't know your exact measurements?
              </h2>
              <p style={{ color: '#E7E1D8', fontSize: 16, lineHeight: 1.6, marginBottom: 26, maxWidth: 520 }}>
                Book a master tailor to visit your home or office with measuring tape, styling portfolios, and luxury fabric swatches. We measure you with laser precision.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/tailors" className="btn btn-primary btn-pill btn-lg">
                  Schedule Home Visit
                </Link>
                <Link to="/virtual-try-on" className="btn btn-outline btn-pill btn-lg" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}>
                  Take Self Measurements
                </Link>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                borderRadius: 'var(--radius-lg)',
                padding: 24,
                border: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>📏</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>12-Point Anatomical Measurement</div>
                    <div style={{ fontSize: 12.5, color: '#C8C2B8' }}>Chest, shoulder, sleeve, waist, rise &amp; drape analysis</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>💼</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>Fabric Swatches Briefcase</div>
                    <div style={{ fontSize: 12.5, color: '#C8C2B8' }}>Feel raw Tussar Silk, Irish Linen &amp; Italian Merino Wool in person</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>🔒</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>Free Trial &amp; Fit Guarantee</div>
                    <div style={{ fontSize: 12.5, color: '#C8C2B8' }}>Complimentary doorstep trial fitting before final finish</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 44px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Real Fit Experiences</div>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', marginBottom: 12 }}>
              Loved by Discerning Clients
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5 }}>
              See how bespoke tailoring through TailorConnect delivered unmatched confidence and fit perfection.
            </p>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card"
                style={{
                  padding: 28,
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1.5px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', gap: 4, color: 'var(--brass)', fontSize: 16, marginBottom: 14 }}>
                  {'★'.repeat(t.rating)}
                </div>
                <p style={{ fontSize: 14.5, color: 'var(--ink)', lineHeight: 1.6, flex: 1, marginBottom: 20 }}>
                  "{t.comment}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      background: 'var(--thread-light)',
                      color: 'var(--thread)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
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
