import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import TailorCard from '../components/TailorCard';
import {
  ShirtIcon,
  ScissorsIcon,
  LayersIcon,
  CameraIcon,
  Cube3DIcon,
  Rotate360Icon,
  RulerIcon,
  BuildingIcon,
  ArrowRightIcon,
  CheckIcon,
} from '../components/Icons';

const CATEGORIES = [
  { id: 'suits', icon: ShirtIcon, title: 'Suits & Blazers', sub: 'Two & three-piece tailored cuts', link: '/tailors?service=Suits' },
  { id: 'women', icon: ScissorsIcon, title: "Women's Couture", sub: 'Blouses, lehengas & drapes', link: '/tailors?service=Couture' },
  { id: 'shirts', icon: ShirtIcon, title: 'Shirts & Trousers', sub: 'Custom collars & flat-front cuts', link: '/tailors?service=Shirts' },
  { id: 'camera', icon: CameraIcon, title: 'Live Camera Mirror', sub: 'Test silhouettes over webcam', link: '/virtual-try-on?mode=camera' },
  { id: 'arc', icon: Cube3DIcon, title: 'Spatial Try-On Arc', sub: 'visionOS optical garment scan', link: '/virtual-try-on?mode=arc' },
  { id: 'turntable', icon: Rotate360Icon, title: '360° Turntable', sub: 'Drag to rotate & recolour satin', link: '/virtual-try-on?mode=turntable' },
  { id: 'fabrics', icon: LayersIcon, title: 'Mill Fabrics', sub: 'Merino wool, linen & tussar silk', link: '/fabrics' },
  { id: 'bulk', icon: BuildingIcon, title: 'Corporate Uniforms', sub: 'Digitized team sizing & supply', link: '/corporate' },
];

const TESTIMONIALS = [
  {
    name: 'Vikramaditya Roy',
    city: 'Patna',
    garment: 'Three-Piece Merino Suit',
    comment: 'Previewing lapel proportions in the 3D try-on studio took all the guesswork out. The basted fitting at home nailed the shoulder pitch.',
    avatar: 'VR',
  },
  {
    name: 'Ananya Sharma',
    city: 'Bhagalpur',
    garment: 'Tussar Silk Couture Blouse',
    comment: 'Clean tracking from cutting to final finishing. The master tailor matched my saved sizing profile with zero sleeve adjustments needed.',
    avatar: 'AS',
  },
  {
    name: 'Rohan Mehra',
    city: 'Ranchi',
    garment: 'Irish Linen Dress Shirts',
    comment: 'Once my measurements were recorded on TailorConnect, reordering crisp summer shirts became a thirty-second workflow.',
    avatar: 'RM',
  },
];

export default function Home() {
  const [featuredTailors, setFeaturedTailors] = useState([]);
  const [activeTab, setActiveTab] = useState('stitching');
  const [selectedService, setSelectedService] = useState('Two-Piece Bespoke Suit');
  const [selectedCity, setSelectedCity] = useState('Patna');
  const [selectedFittingType, setSelectedFittingType] = useState('Home Visit');
  const navigate = useNavigate();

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
      {/* HERO SECTION */}
      <section
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid var(--border)',
          padding: '52px 0 68px',
        }}
      >
        <div className="container">
          <div className="hero-grid">
            {/* Left: Editorial Copy & Commission Form */}
            <div>
              <div className="eyebrow">Bespoke Tailoring &amp; Spatial Try-On</div>
              <h1
                style={{
                  fontSize: 'clamp(34px, 4.4vw, 54px)',
                  lineHeight: 1.08,
                  color: 'var(--ink)',
                  marginTop: 8,
                  marginBottom: 16,
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                }}
              >
                Tailored to your exact posture.
              </h1>
              <p
                style={{
                  fontSize: 'clamp(15px, 1.8vw, 17px)',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.6,
                  maxWidth: 540,
                  marginBottom: 28,
                }}
              >
                Commission master tailors online, test cuts in real time with our 3D spatial try-on &amp; 360° turntable labs, and get fitted at your doorstep.
              </p>

              {/* Quick Commission Card */}
              <div
                className="card"
                style={{
                  padding: 22,
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border-strong)',
                  background: '#FFFFFF',
                }}
              >
                <div className="booking-tabs">
                  {[
                    { id: 'stitching', label: 'Custom Tailoring' },
                    { id: 'alteration', label: 'Alterations' },
                    { id: 'doorstep', label: 'Doorstep Visit' },
                  ].map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                          background: active ? '#0D0F14' : 'transparent',
                          color: active ? '#FFFFFF' : 'var(--ink-muted)',
                          padding: '7px 15px',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: 13,
                          fontWeight: 600,
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleQuickBook}>
                  <div className="booking-fields">
                    <div className="field" style={{ margin: 0 }}>
                      <label>Garment</label>
                      <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                        <option value="Two-Piece Bespoke Suit">Two-Piece Bespoke Suit</option>
                        <option value="Royal Bandhgala / Jodhpuri">Bandhgala / Jodhpuri</option>
                        <option value="Formal Tailored Shirt">Formal Tailored Shirt</option>
                        <option value="Kurta & Pajama">Silk Kurta Set</option>
                        <option value="Designer Saree Blouse">Couture Saree Blouse</option>
                        <option value="Bridal Lehenga">Bridal Lehenga Fitting</option>
                      </select>
                    </div>

                    <div className="field" style={{ margin: 0 }}>
                      <label>City</label>
                      <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                        <option value="Patna">Patna</option>
                        <option value="Bhagalpur">Bhagalpur</option>
                        <option value="Ranchi">Ranchi</option>
                        <option value="Kolkata">Kolkata</option>
                        <option value="New Delhi">New Delhi</option>
                        <option value="Mumbai">Mumbai</option>
                      </select>
                    </div>

                    <div className="field" style={{ margin: 0 }}>
                      <label>Fitting Mode</label>
                      <select value={selectedFittingType} onChange={(e) => setSelectedFittingType(e.target.value)}>
                        <option value="Home Visit">Doorstep Tailor Visit</option>
                        <option value="Boutique Visit">Atelier Visit</option>
                        <option value="Digital Measurements">Digital 9-Point Profile</option>
                      </select>
                    </div>
                  </div>

                  <div className="booking-actions">
                    <button type="submit" className="btn btn-primary btn-pill btn-lg">
                      <span>Find Master Tailors</span>
                      <ArrowRightIcon size={15} />
                    </button>
                    <Link to="/virtual-try-on" className="btn btn-outline btn-pill btn-lg">
                      <CameraIcon size={16} />
                      <span>Open 3D Try-On</span>
                    </Link>
                  </div>
                </form>

                <div className="trust-badges" style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckIcon size={12} /> 100% Fit Guarantee</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckIcon size={12} /> Basted Trial Included</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckIcon size={12} /> 48h Express Options</span>
                </div>
              </div>
            </div>

            {/* Right: Spatial Studio Cards Preview (VirtualFit + VELLUM) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Card 1: VirtualFit Spatial Try-On Arc */}
              <div
                style={{
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-lg)',
                  background: '#E9E4DC',
                  position: 'relative',
                  minHeight: 248,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: 24,
                  backgroundImage:
                    'linear-gradient(120deg, rgba(13,15,20,0.68) 0%, rgba(13,15,20,0.35) 65%, rgba(13,15,20,0.5) 100%), url("https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_080623_c94c85a3-23d5-4a0c-afff-41be1b5b8191.png&w=2400&q=85")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  color: '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.4)',
                      padding: '4px 12px',
                      borderRadius: 99,
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    VirtualFit Spatial Arc
                  </span>
                  <Cube3DIcon size={20} />
                </div>

                <div>
                  <h3 style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 600, marginBottom: 6 }}>
                    Optical Scan Garment Try-On
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13.5, margin: '0 0 16px', maxWidth: 380 }}>
                    Flick through frosted-glass garments on a 3D arc and reveal fits via a live optical scan sweep.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Link to="/virtual-try-on?mode=arc" className="btn btn-sm btn-pill" style={{ background: '#FFFFFF', color: '#0D0F14' }}>
                      Launch Interactive Arc
                    </Link>
                    <a
                      href="/virtualfit.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-pill"
                      style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.35)' }}
                    >
                      Fullscreen
                    </a>
                  </div>
                </div>
              </div>

              {/* Card 2: VELLUM 360° WebGL Turntable */}
              <div
                style={{
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: 'var(--shadow-lg)',
                  background: '#1A1140',
                  position: 'relative',
                  minHeight: 220,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: 24,
                  backgroundImage:
                    'linear-gradient(115deg, rgba(26,17,64,0.88) 0%, rgba(26,17,64,0.52) 60%, rgba(42,27,85,0.72) 100%), url("https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_065300_cb932189-e1a5-4fdf-8f5c-d6a4a7a76edb.png&w=480&q=70")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 25%',
                  color: '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.16)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      padding: '4px 12px',
                      borderRadius: 99,
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    VELLUM · 360° WebGL
                  </span>
                  <Rotate360Icon size={20} />
                </div>

                <div>
                  <h3 style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 600, marginBottom: 6 }}>
                    360° Light-Ring Turntable &amp; Live Recolour
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 13.5, margin: '0 0 16px', maxWidth: 400 }}>
                    Drag anywhere to turn 360°, swap satin shades in WebGL shader space, and throw floating glass cards.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Link to="/virtual-try-on?mode=turntable" className="btn btn-sm btn-pill" style={{ background: '#FFFFFF', color: '#2A1B55' }}>
                      Open 360° Turntable
                    </Link>
                    <a
                      href="/vellum.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-pill"
                      style={{ background: 'rgba(255,255,255,0.14)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)' }}
                    >
                      Fullscreen
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: 32 }}>
            <div>
              <div className="eyebrow">Services &amp; Capabilities</div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>Explore the Studio</h2>
            </div>
            <Link to="/tailors" className="btn btn-outline btn-sm btn-pill">
              Browse Directory
            </Link>
          </div>

          <div className="category-grid">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.id} to={cat.link} className="category-card">
                  <div className="category-icon-circle">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 14.5, color: 'var(--ink)', marginBottom: 4, fontWeight: 600 }}>{cat.title}</h4>
                    <span style={{ fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.4, display: 'block' }}>{cat.sub}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ maxWidth: 560, marginBottom: 40 }}>
            <div className="eyebrow">Commission Workflow</div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 10 }}>
              Three steps from scan to final press.
            </h2>
          </div>

          <div className="grid-3">
            {[
              {
                num: '01',
                title: 'Preview in 3D or Webcam',
                desc: 'Test silhouettes via live camera AR, the VirtualFit spatial arc, or 360° turntable recolouring before commissioning.',
              },
              {
                num: '02',
                title: 'Doorstep or Saved Sizing',
                desc: 'Have a master cutter take 12-point anatomical measurements at your address, or reuse your saved profile in one click.',
              },
              {
                num: '03',
                title: 'Basted Trial & Guarantee',
                desc: 'Review fit during trial assembly. Any lapel, waist, or sleeve refinement is completed at zero extra charge.',
              },
            ].map((step) => (
              <div
                key={step.num}
                style={{
                  padding: 28,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                }}
              >
                <div className="num" style={{ fontSize: 13, fontWeight: 700, color: 'var(--brass)', marginBottom: 14, letterSpacing: '0.06em' }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 8, fontWeight: 600 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TAILORS */}
      <section className="section" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: 32 }}>
            <div>
              <div className="eyebrow">Verified Craftsmen</div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>Featured Master Tailors</h2>
            </div>
            <Link to="/tailors" className="btn btn-outline btn-pill btn-sm">
              View All Tailors &rarr;
            </Link>
          </div>

          <div className="grid-3">
            {featuredTailors.slice(0, 3).map((tailor) => (
              <TailorCard key={tailor._id} tailor={tailor} />
            ))}
            {featuredTailors.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', color: 'var(--ink-muted)' }}>
                Loading verified master tailors…
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LIVE CAMERA TRY-ON & DOORSTEP BANNER */}
      <section className="section-tight" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div
            className="cta-banner-grid"
            style={{
              background: '#0D0F14',
              color: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(28px, 4vw, 48px)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            <div>
              <span
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#E5E7EB',
                  fontSize: 11,
                  fontWeight: 600,
                  padding: '4px 12px',
                  borderRadius: 99,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                Webcam AR &amp; Doorstep Visits
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(26px, 3.2vw, 36px)', marginTop: 14, marginBottom: 12, fontWeight: 600 }}>
                Check silhouettes on camera, or invite a master tailor over.
              </h2>
              <p style={{ color: '#9CA3AF', fontSize: 15.5, lineHeight: 1.6, marginBottom: 24, maxWidth: 520 }}>
                Test blazers, bandhgalas, kurtas, and shirts live through your camera with shoulder calibration, then confirm measurements with an in-person cloth swatch kit.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/virtual-try-on?mode=camera" className="btn btn-pill btn-lg" style={{ background: '#FFFFFF', color: '#0D0F14' }}>
                  <CameraIcon size={16} />
                  <span>Open Camera Try-On</span>
                </Link>
                <Link to="/tailors" className="btn btn-outline btn-pill btn-lg" style={{ background: 'transparent', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}>
                  Schedule Doorstep Fitting
                </Link>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-lg)',
                padding: 24,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ color: '#E5E7EB', marginTop: 2 }}><CameraIcon size={18} /></div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>Real-Time Webcam Overlay</div>
                  <div style={{ fontSize: 12.5, color: '#9CA3AF' }}>Works directly in mobile &amp; desktop browsers with instant snapshot capture</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ color: '#E5E7EB', marginTop: 2 }}><RulerIcon size={18} /></div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>12-Point Anatomical Recording</div>
                  <div style={{ fontSize: 12.5, color: '#9CA3AF' }}>Shoulder pitch, armhole depth, chest drape &amp; trouser rise saved to profile</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ color: '#E5E7EB', marginTop: 2 }}><LayersIcon size={18} /></div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>Certified Mill Swatch Delivery</div>
                  <div style={{ fontSize: 12.5, color: '#9CA3AF' }}>Inspect superfine wool, Bhagalpuri silk &amp; linen weights in natural light</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT NOTES */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ maxWidth: 540, marginBottom: 36 }}>
            <div className="eyebrow">Client Notes</div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>Recent Commission Reviews</h2>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card"
                style={{
                  padding: 26,
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#FFFFFF',
                }}
              >
                <p style={{ fontSize: 14.5, color: 'var(--ink)', lineHeight: 1.65, flex: 1, marginBottom: 20 }}>
                  "{t.comment}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      background: '#0D0F14',
                      color: '#FFFFFF',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 12.5,
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{t.name}</div>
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
