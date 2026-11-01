import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getTailors } from '../api/endpoints';

const SERVICES = [
  {
    num: '01',
    title: 'Dispute Resolution & Guarantee',
    desc: 'Our platform mediates directly if you are unhappy with the fit or finish, providing free alterations or prompt refunds.',
    icon: '⚖️',
    link: '/dashboard',
    cta: 'Learn more',
  },
  {
    num: '02',
    title: 'Easy Reorders',
    desc: 'Save your exact body measurements and style preferences once. Reorder your favorite fits in one click without remeasuring.',
    icon: '🔁',
    link: '/dashboard',
    cta: 'View Profiles',
  },
  {
    num: '03',
    title: 'Quick Turnaround Network',
    desc: 'Connecting you with certified local and freelance tailors cuts down turnaround from weeks to days, with priority express stitching.',
    icon: '⚡',
    link: '/tailors',
    cta: 'Find Tailors',
  },
  {
    num: '04',
    title: 'One-Stop Sartorial Solution',
    desc: 'No more hopping between fabric bazaars, tailor shops, and alteration kiosks. Source fabrics, design outfits, and alter clothes in one place.',
    icon: '🎯',
    link: '/fabrics',
    cta: 'Explore All',
  },
];

const ADDITIONAL_SERVICES = [
  {
    icon: '📏',
    title: 'Digital Measurements & Home Visits',
    desc: 'Input measurements through our guided 9-point digital diagram or schedule a master tailor to visit your doorstep with fabric swatches.',
    tag: 'Doorstep Service',
    link: '/virtual-try-on',
  },
  {
    icon: '🎨',
    title: 'Ready-Made Design Templates',
    desc: 'Need inspiration? Browse pre-curated designer silhouettes for blazers, bandhgalas, bridal blouses, lehengas, and formal trousers.',
    tag: 'Lookbook',
    link: '/virtual-try-on',
  },
  {
    icon: '🧵',
    title: 'Fabric Sourcing Marketplace',
    desc: 'Don’t have unstitched cloth? Order genuine Bhagalpuri Tussar Silk, Italian Merino Wool, Irish Linen, and Egyptian Cotton with our meter calculator.',
    tag: 'Direct Sourcing',
    link: '/fabrics',
  },
  {
    icon: '✂️',
    title: 'Precision Alteration Services',
    desc: 'Modify existing garments for a sharper fit — hem pants, taper trousers, adjust waists, and replace zippers with express home pickup.',
    tag: '24-48h Delivery',
    link: '/alterations',
  },
];

const GOALS = [
  {
    num: 'Goal #1',
    title: 'Increase Sales & Women\'s Fashion',
    desc: 'Increase platform revenue by 15% within 6 months by expanding tailor listings and prioritizing personalized women\'s couture (blouses, lehengas, suits).',
    badge: '15% Growth Target',
  },
  {
    num: 'Goal #2',
    title: '95%+ Customer Satisfaction Rating',
    desc: 'Deliver exceptional fit accuracy through 5-point quality assurance, digital measurement profiles, and platform-backed mediation.',
    badge: 'Quality First',
  },
  {
    num: 'Goal #3',
    title: 'Empower India\'s 10M+ Local Tailors',
    desc: 'Provide freelance artisans with digital storefronts, automated invoicing, bulk client acquisition, and steady year-round income.',
    badge: 'Artisan Empowerment',
  },
];

export default function Home() {
  const [featuredTailors, setFeaturedTailors] = useState([]);
  const [searchCity, setSearchCity] = useState('');
  const [searchService, setSearchService] = useState('');
  const navigate = useNavigate();

  // Quick try-on interactive preview state on homepage
  const [previewGarment, setPreviewGarment] = useState('suit');
  const [previewColor, setPreviewColor] = useState('#1B2A4A');

  useEffect(() => {
    getTailors()
      .then((res) => {
        setFeaturedTailors(res.data.tailors.slice(0, 3));
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.set('city', searchCity);
    if (searchService) params.set('service', searchService);
    navigate(`/tailors?${params.toString()}`);
  };

  return (
    <div>
      {/* HERO SECTION — Clean Light Atelier Aesthetic */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F5 100%)',
          borderBottom: '1px solid var(--border)',
          padding: '64px 0 72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.95fr',
              gap: 48,
              alignItems: 'center',
            }}
          >
            {/* Left Content */}
            <div>
              <div className="eyebrow">Tailor Onboarding &amp; Service Platform</div>
              <h1
                style={{
                  fontSize: 'clamp(38px, 4.4vw, 56px)',
                  lineHeight: 1.15,
                  color: 'var(--ink)',
                  marginTop: 12,
                  marginBottom: 18,
                }}
              >
                Custom tailoring at your fingertips.
              </h1>
              <p
                style={{
                  fontSize: '17px',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.6,
                  maxWidth: 560,
                  marginBottom: 28,
                }}
              >
                ThreadCraft connects freelance master tailors and local boutiques with customers who desire custom-fitted clothing and precision alterations. Design from home, source pure fabrics, and track every single stitch.
              </p>

              {/* Quick Search Card */}
              <form
                onSubmit={handleSearch}
                className="card"
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  boxShadow: 'var(--shadow-md)',
                  marginBottom: 24,
                  border: '1.5px solid var(--border-strong)',
                }}
              >
                <div style={{ flex: 1, minWidth: 160 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                    City / Location
                  </label>
                  <select
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    style={{ width: '100%', border: 'none', padding: '6px 0', fontSize: 14.5, fontWeight: 600, color: 'var(--ink)', outline: 'none', background: 'transparent' }}
                  >
                    <option value="">All Cities (Patna, Bhagalpur...)</option>
                    <option value="Bhagalpur">Bhagalpur</option>
                    <option value="Patna">Patna</option>
                    <option value="Ranchi">Ranchi</option>
                  </select>
                </div>

                <div style={{ width: 1, height: 36, background: 'var(--border)' }} />

                <div style={{ flex: 1, minWidth: 180 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                    Service Needed
                  </label>
                  <select
                    value={searchService}
                    onChange={(e) => setSearchService(e.target.value)}
                    style={{ width: '100%', border: 'none', padding: '6px 0', fontSize: 14.5, fontWeight: 600, color: 'var(--ink)', outline: 'none', background: 'transparent' }}
                  >
                    <option value="">All Services</option>
                    <option value="Custom Stitching">Custom Stitching</option>
                    <option value="Suits & Blazers">Suits &amp; Blazers</option>
                    <option value="Women Clothing">Women's Ethnic &amp; Blouses</option>
                    <option value="Alterations">Alterations &amp; Hemming</option>
                    <option value="Fabric Sourcing">Fabric Sourcing</option>
                    <option value="Home Measurements">At-Home Measurements</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                  Find Tailor 🔍
                </button>
              </form>

              {/* Deck Motto Pill */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <span className="tape-badge">
                  📍 Presented by: Pratik &amp; Team
                </span>
                <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                  Empowering 50+ regional artisans &bull; 15% transparent platform fee
                </span>
              </div>
            </div>

            {/* Right Showcase Image Card */}
            <div style={{ position: 'relative' }}>
              <div
                className="card"
                style={{
                  overflow: 'hidden',
                  borderRadius: 'var(--radius-lg)',
                  border: '1.5px solid var(--border)',
                  boxShadow: 'var(--shadow-lg)',
                  position: 'relative',
                  background: '#FFFFFF',
                }}
              >
                <img
                  src="/images/atelier_hero.jpg"
                  alt="ThreadCraft Master Tailor Workshop"
                  style={{
                    width: '100%',
                    height: 380,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '16px 20px',
                    background: 'linear-gradient(to top, rgba(255,255,255,0.96) 60%, rgba(255,255,255,0.7) 90%, transparent 100%)',
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>
                      Traditional Craftsmanship &bull; Digital Speed
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      Hand-basted canvas, pure weaves &amp; millimeter precision
                    </div>
                  </div>
                  <Link to="/virtual-try-on" className="btn btn-brass btn-sm">
                    Try 3D Customizer ↗
                  </Link>
                </div>
              </div>

              {/* Floating Badge */}
              <div
                className="card"
                style={{
                  position: 'absolute',
                  top: 20,
                  right: -16,
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  boxShadow: 'var(--shadow-md)',
                  background: '#FFFFFF',
                  borderRadius: 'var(--radius-pill)',
                  border: '1.5px solid var(--brass-border)',
                }}
              >
                <span style={{ fontSize: 20 }}>✨</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)' }}>Doorstep Fitting</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Master tailors at your home</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PITCH DECK MARKET STATS BANNER (Slides 6 & 7) */}
      <section style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)', padding: '28px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 24,
              textAlign: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: 'var(--ink)' }}>
                ₹42,400 Cr
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                Indian Tailoring Market Size (2025)
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: 'var(--thread)' }}>
                40%
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                Local Consumers Prefer Tailor-Made
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: 'var(--brass-dark)' }}>
                15%
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                Fair Platform Commission Model
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: 'var(--navy)' }}>
                95%+
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }}>
                Customer Satisfaction Target
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIAL APP FEATURES (Slide 10) — Virtual Try-On & Smart Suggestions */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
            <div className="eyebrow">Slide 10 &bull; Modern Technology Integration</div>
            <h2 style={{ fontSize: 34, marginTop: 8 }}>Special App Features</h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: 16 }}>
              Cutting-edge digital tools that let customers visualize designs and receive intelligent recommendations before committing to stitch.
            </p>
          </div>

          <div className="grid-2">
            {/* Feature 1: Virtual Try-On Studio */}
            <div className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 32 }}>🪄</div>
                  <div>
                    <h3 style={{ fontSize: 22 }}>Virtual Try-On</h3>
                    <div style={{ fontSize: 13, color: 'var(--thread)', fontWeight: 600 }}>Interactive 3D Garment Customizer</div>
                  </div>
                </div>
                <span className="tape-badge">Live Working Tool</span>
              </div>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 15, marginBottom: 20 }}>
                Use our interactive customizer to preview silhouettes, swap pure fabrics (wool, silk, linen), adjust collars and lapels, and see how your design will look before placing an order.
              </p>

              {/* Mini interactive preview widget inside card */}
              <div
                style={{
                  background: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '16px',
                  marginBottom: 20,
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>Interactive Teaser:</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      onClick={() => setPreviewGarment('suit')}
                      className={`btn btn-sm ${previewGarment === 'suit' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Bespoke Suit
                    </button>
                    <button
                      onClick={() => setPreviewGarment('kurta')}
                      className={`btn btn-sm ${previewGarment === 'kurta' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Silk Kurta
                    </button>
                    <button
                      onClick={() => setPreviewGarment('blouse')}
                      className={`btn btn-sm ${previewGarment === 'blouse' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Bridal Blouse
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Fabric Tint:</span>
                  {[
                    { name: 'Navy', hex: '#1B2A4A' },
                    { name: 'Crimson', hex: '#8B1E2B' },
                    { name: 'Gold Raw Silk', hex: '#C59A3E' },
                    { name: 'Emerald', hex: '#1B4D3E' },
                  ].map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setPreviewColor(c.hex)}
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: '50%',
                        backgroundColor: c.hex,
                        border: previewColor === c.hex ? '3px solid var(--ink)' : '1px solid rgba(0,0,0,0.2)',
                        cursor: 'pointer',
                      }}
                      title={c.name}
                    />
                  ))}
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)', marginLeft: 'auto' }}>
                    Previewing in Studio
                  </span>
                </div>
              </div>

              <Link to="/virtual-try-on" className="btn btn-primary" style={{ width: '100%' }}>
                Open Virtual Try-On Studio ↗
              </Link>
            </div>

            {/* Feature 2: Smart Suggestions Engine */}
            <div className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 32 }}>💡</div>
                  <div>
                    <h3 style={{ fontSize: 22 }}>Smart Suggestions</h3>
                    <div style={{ fontSize: 13, color: 'var(--brass-dark)', fontWeight: 600 }}>Artisan Style Advisor</div>
                  </div>
                </div>
                <span className="tape-badge">Recommendation Engine</span>
              </div>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 15, marginBottom: 20 }}>
                Recommend styles based on current wedding &amp; seasonal trends, body silhouette, fit preferences, or past purchase history. Pairs you with the master tailor most experienced in that exact cut.
              </p>

              <div
                style={{
                  background: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '16px',
                  marginBottom: 20,
                  border: '1px solid var(--border)',
                  fontSize: 13.5,
                }}
              >
                <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>
                  Tailored Quiz Filters:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <span className="badge">💍 Wedding &amp; Reception</span>
                  <span className="badge">👔 Corporate Boardroom</span>
                  <span className="badge">🪔 Festive Ethnic</span>
                  <span className="badge">☀️ Summer Breathable Linen</span>
                  <span className="badge">⏳ Athletic / Broad Fit</span>
                </div>
              </div>

              <Link to="/smart-suggestions" className="btn btn-secondary" style={{ width: '100%' }}>
                Take the Smart Style Quiz ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUR 4 CORE SERVICES (Slide 11) */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 44, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow">Slide 11 &bull; 24/7 Platform Guarantees</div>
              <h2 style={{ fontSize: 34, marginTop: 8 }}>Our Services</h2>
            </div>
            <p style={{ color: 'var(--ink-muted)', maxWidth: 460, margin: 0, fontSize: 15 }}>
              ThreadCraft removes all risks and friction traditionally associated with unorganized tailor shops.
            </p>
          </div>

          <div className="grid-2">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="card card-lift"
                style={{
                  padding: 28,
                  display: 'flex',
                  gap: 20,
                  border: '1.5px solid var(--border)',
                }}
              >
                <div className="tape-mark tape-mark--thread" style={{ fontSize: 16, width: 44, height: 44 }}>
                  {s.num}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 20 }}>{s.icon}</span>
                    <h3 style={{ fontSize: 19 }}>{s.title}</h3>
                  </div>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: 14.5, lineHeight: 1.6, marginBottom: 14 }}>
                    {s.desc}
                  </p>
                  <Link to={s.link} style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--thread)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {s.cta} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL SERVICES (Slide 12) — Measurements, Templates, Fabric, Alterations */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 44px' }}>
            <div className="eyebrow">Slide 12 &bull; Comprehensive Tailoring Ecosystem</div>
            <h2 style={{ fontSize: 34, marginTop: 8 }}>Additional Services</h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: 15.5 }}>
              Everything needed to complete an outfit from measurement tape to final hemline.
            </p>
          </div>

          <div className="grid-4">
            {ADDITIONAL_SERVICES.map((a) => (
              <div
                key={a.title}
                className="card card-lift"
                style={{
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1.5px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <span style={{ fontSize: 32 }}>{a.icon}</span>
                  <span className="tape-badge" style={{ fontSize: 11 }}>{a.tag}</span>
                </div>
                <h3 style={{ fontSize: 17.5, marginBottom: 8, color: 'var(--ink)' }}>{a.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.55, flex: 1, marginBottom: 18 }}>
                  {a.desc}
                </p>
                <Link to={a.link} className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }}>
                  Explore &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & MISSION / VISION (Slides 3 & 4) */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: 48,
              alignItems: 'center',
            }}
          >
            <div>
              <div className="eyebrow">Slide 3 &bull; About the Company</div>
              <h2 style={{ fontSize: 34, marginTop: 8, marginBottom: 18 }}>
                A Tailor Onboarding and Service Platform.
              </h2>
              <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.65, marginBottom: 16 }}>
                <strong>ThreadCraft</strong> is a mobile and web-based application that connects freelance and local tailors with customers who need custom clothing and alteration services.
              </p>
              <p style={{ color: 'var(--ink-muted)', fontSize: 15, lineHeight: 1.65 }}>
                It provides a seamless, digital-first platform for tailors to showcase their skills, receive orders, and manage their work while empowering customers to design clothes from the comfort of their homes and order fabric or unstitched cloth directly to the tailor.
              </p>

              <hr className="stitch-rule stitch-rule--thread" />

              {/* Slide 4 Mission and Vision Cards */}
              <div className="grid-2">
                <div style={{ background: 'var(--bg)', padding: 18, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--thread)', marginBottom: 6 }}>
                    🎯 Our Mission
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    <strong>Customer Focus:</strong> deliver exceptional experiences and build long-term relationships.<br />
                    <strong>Sustainability:</strong> operate in a socially responsible and environmentally sustainable manner.
                  </div>
                </div>

                <div style={{ background: 'var(--bg)', padding: 18, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--brass-dark)', marginBottom: 6 }}>
                    👁️ Our Vision
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    <strong>Clear:</strong> easy to understand and communicate.<br />
                    <strong>Customer Engagement:</strong> prioritize customer feedback to continually refine our solutions.
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 5 Goals Card */}
            <div className="card" style={{ padding: 32, border: '1.5px solid var(--border)', background: 'var(--bg)' }}>
              <div className="eyebrow">Slide 5 &bull; Roadmap</div>
              <h3 style={{ fontSize: 24, marginBottom: 20 }}>Our Strategic Goals</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {GOALS.map((g) => (
                  <div key={g.num} style={{ display: 'flex', gap: 14 }}>
                    <div className="tape-mark" style={{ width: 34, height: 34, fontSize: 13 }}>
                      {g.num.replace('Goal #', '')}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>{g.title}</span>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.5, margin: 0 }}>
                        {g.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px dashed var(--border-strong)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Motto: Custom tailoring at your fingertips</span>
                <Link to="/market-insights" className="btn btn-outline btn-sm">
                  View Full Deck Analytics &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TAILORS SHOWCASE (Slide 9 Tailor Profile) */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow">Slide 9 &bull; Verified Master Artisans</div>
              <h2 style={{ fontSize: 34, marginTop: 8 }}>Featured Master Tailors</h2>
            </div>
            <Link to="/tailors" className="btn btn-outline">
              View All Tailors ({featuredTailors.length > 0 ? '50+ Registered' : 'Loading...'}) &rarr;
            </Link>
          </div>

          <div className="grid-3">
            {featuredTailors.map((t) => (
              <div
                key={t._id}
                className="card card-lift"
                style={{
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1.5px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontSize: 19, color: 'var(--ink)' }}>{t.user?.name}</h3>
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                      📍 {t.location?.city || 'Bhagalpur'}, {t.location?.state || 'Bihar'}
                    </div>
                  </div>
                  <span className="tape-badge">★ {t.ratingAverage || 4.8} ({t.ratingCount || 12})</span>
                </div>

                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5, flex: 1, marginBottom: 16 }}>
                  {t.professionalSummary?.slice(0, 110)}...
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {t.specialties?.slice(0, 3).map((s) => (
                    <span key={s} className="badge" style={{ fontSize: 11 }}>{s}</span>
                  ))}
                </div>

                <div style={{ paddingTop: 14, borderTop: '1px dashed var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', display: 'block' }}>Stitching from</span>
                    <strong style={{ fontSize: 16, color: 'var(--thread)' }}>₹{t.pricing?.customStitchingStartsAt || 550}</strong>
                  </div>
                  <Link to={`/tailors/${t._id}`} className="btn btn-primary btn-sm">
                    View Full Profile &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section
        className="section"
        style={{
          background: 'linear-gradient(180deg, #FAF8F5 0%, #F3EFE8 100%)',
          textAlign: 'center',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <img src="/images/logo.png" alt="Logo" style={{ width: 36, height: 36, objectFit: 'contain' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>
              Thread<span style={{ color: 'var(--thread)' }}>Craft</span>
            </span>
          </div>
          <h2 style={{ fontSize: 36, marginBottom: 14 }}>Ready for your custom fitted outfit?</h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16.5, lineHeight: 1.6, marginBottom: 30 }}>
            Input digital measurements or book a master tailor to visit your home. Track every step from fabric cutting to final doorstep delivery.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/tailors" className="btn btn-primary btn-lg">
              Find Master Tailors Near You ✂️
            </Link>
            <Link to="/virtual-try-on" className="btn btn-outline btn-lg">
              Launch Virtual Customizer ✨
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
