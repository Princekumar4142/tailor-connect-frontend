import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import { TAILOR_ITEMS } from '../data/tailorItems';
import { getSavedSlugs, toggleSavedSlug } from '../utils/savedItems';
import TailorCard from '../components/TailorCard';
import {
  CameraIcon,
  ScissorsIcon,
  RulerIcon,
  CalendarIcon,
  MapPinIcon,
  Cube3DIcon,
  ChevronRightIcon,
  HeartIcon,
} from '../components/Icons';

const HERO_DEPARTMENTS = [
  {
    id: 'suits',
    title: 'Suits & Blazers',
    subtitle: 'From ₹2,450 · Full Canvas',
    filter: "Men's Tailoring",
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'bridal',
    title: 'Bridal & Blouses',
    subtitle: 'From ₹750 · Zardozi Cut',
    filter: "Women's Couture",
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'ethnic',
    title: 'Sherwani & Kurta',
    subtitle: 'From ₹750 · Wedding Wear',
    filter: 'Ethnic & Wedding',
    img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
  },
];

const QUICK_SERVICES = [
  { id: 'alter', title: 'Express Alterations', sub: '24h Fit Fix', to: '/alterations', Icon: ScissorsIcon },
  { id: 'fabrics', title: 'Pure Mill Fabrics', sub: 'Raymond · Silk · Linen', to: '/fabrics', Icon: Cube3DIcon },
  { id: 'doorstep', title: 'Doorstep Fitting', sub: 'Tailor Visits Home', to: '/tailors', Icon: MapPinIcon },
  { id: 'advisor', title: 'Style Advisor', sub: 'Occasion Outfit Match', to: '/smart-suggestions', Icon: RulerIcon },
  { id: 'corporate', title: 'Corporate Uniforms', sub: 'B2B Team Contracts', to: '/corporate', Icon: CalendarIcon },
];

const ITEM_FILTERS = ['All Items', "Men's Tailoring", "Women's Couture", 'Ethnic & Wedding', 'Alterations & Uniforms'];

export default function Home() {
  const [tailors, setTailors] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('All Items');
  const [savedList, setSavedList] = useState(getSavedSlugs);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const syncSaved = () => setSavedList(getSavedSlugs());
    window.addEventListener('tc-saved-change', syncSaved);
    window.addEventListener('storage', syncSaved);
    return () => {
      window.removeEventListener('tc-saved-change', syncSaved);
      window.removeEventListener('storage', syncSaved);
    };
  }, []);

  useEffect(() => {
    getTailors()
      .then((res) => {
        setTailors(res.data.tailors || []);
      })
      .catch((err) => console.error(err));
  }, []);

  const toggleSave = (e, slug) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedList(toggleSavedSlug(slug));
  };

  const filteredItems =
    selectedFilter === 'All Items'
      ? TAILOR_ITEMS
      : TAILOR_ITEMS.filter((item) => item.category === selectedFilter);

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 12);

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      {/* SECTION 1: EDITORIAL BESPOKE ATELIER HERO + ARCHITECTURAL SERVICE RIBBON */}
      <section style={{ padding: '20px 0 26px', background: '#F7F9FA', borderBottom: '1px solid #E5EAEE' }}>
        <div className="container">
          <div className="hero-bento">
            {/* Left Flagship Atelier Showcase */}
            <div className="hero-spotlight">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&auto=format&fit=crop&q=85"
                alt="Master bespoke suit tailoring"
                className="hero-spotlight-bg"
              />
              <div className="hero-spotlight-scrim" />

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#23E5DB', textTransform: 'uppercase', marginBottom: 12 }}>
                  Bespoke Tailoring &amp; AI 3D Fitting &bull; India
                </div>
                <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(26px, 2.9vw, 38px)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.025em', maxWidth: 440, marginBottom: 12 }}>
                  Custom-Stitched To Your Exact Fit. Previewed First.
                </h1>
                <p style={{ color: '#CBD5E1', fontSize: 14.5, lineHeight: 1.55, maxWidth: 420, margin: '0 0 22px' }}>
                  Upload your portrait photo to try 16 bespoke silhouettes on yourself before booking a verified master tailor to your home.
                </p>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-pill" style={{ padding: '11px 22px', fontSize: 13.5 }}>
                    <CameraIcon size={16} />
                    <span>Upload Photo &amp; Try 3D</span>
                  </Link>
                  <Link
                    to="/tailors"
                    className="btn btn-pill"
                    style={{
                      background: 'rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.28)',
                      padding: '11px 20px',
                      fontSize: 13.5,
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    Browse Master Tailors
                  </Link>
                </div>
              </div>

              <div
                className="num"
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  gap: 24,
                  flexWrap: 'wrap',
                  paddingTop: 18,
                  marginTop: 22,
                  borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                }}
              >
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.1 }}>16+ Outfits</div>
                  <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Live on Your Photo</div>
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.1 }}>4-Hour Visit</div>
                  <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Doorstep Measurement</div>
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#23E5DB', lineHeight: 1.1 }}>7-Day Guarantee</div>
                  <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Free Fit Alteration</div>
                </div>
              </div>
            </div>

            {/* Right 2x2 Photography Department Tiles */}
            <div className="hero-dept-grid">
              {HERO_DEPARTMENTS.map((dept) => {
                const isActive = selectedFilter === dept.filter;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => {
                      setSelectedFilter(dept.filter);
                      setShowAll(true);
                      document.getElementById('tailor-items-grid')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hero-dept-card"
                    style={isActive ? { border: '2px solid #3A77FF' } : undefined}
                  >
                    <img src={dept.img} alt={dept.title} className="dept-bg" />
                    <div className="hero-dept-scrim" />
                    <div style={{ position: 'relative', zIndex: 2 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>{dept.title}</div>
                      <div className="num" style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 3 }}>{dept.subtitle}</div>
                    </div>
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 2,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.16)',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <ChevronRightIcon size={14} />
                    </div>
                  </button>
                );
              })}

              {/* 4th Tile: Spatial 3D Photo Try-On Showcase */}
              <Link
                to="/virtual-try-on?mode=arc"
                className="hero-dept-card"
                style={{ background: 'linear-gradient(135deg, #0B192C 0%, #152E4A 100%)' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 12,
                    right: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    pointerEvents: 'none',
                  }}
                >
                  <img
                    src="/garments/navy-suit.png"
                    alt=""
                    style={{ width: 64, height: 64, objectFit: 'contain', filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.45))' }}
                  />
                  <img
                    src="/garments/bridal-blouse.png"
                    alt=""
                    style={{ width: 58, height: 58, objectFit: 'contain', marginLeft: -18, filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.45))' }}
                  />
                </div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#23E5DB', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>
                    Interactive Studio
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>Spatial Photo Closet</div>
                  <div style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 3 }}>Swap 16 Outfits Live</div>
                </div>
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: '#3A77FF',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ChevronRightIcon size={14} />
                </div>
              </Link>
            </div>
          </div>

          {/* Sleek 5-Service Architectural Utility Ribbon */}
          <div className="service-ribbon">
            {QUICK_SERVICES.map(({ id, title, sub, to, Icon }) => (
              <Link key={id} to={to} className="service-pill">
                <div className="service-pill-icon">
                  <Icon size={16} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#002F34', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {title}
                  </div>
                  <div style={{ fontSize: 11, color: '#5C7A7D', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {sub}
                  </div>
                </div>
                <span style={{ color: '#94A3B8', flexShrink: 0 }}>
                  <ChevronRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: ALL TAILORED GARMENT ITEMS ("Fresh recommendations") */}
      <section id="tailor-items-grid" style={{ padding: '16px 0 44px', background: '#FFFFFF' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 22, fontWeight: 500, color: '#002F34' }}>
              Fresh recommendations &mdash; Custom Tailoring Items
            </h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {ITEM_FILTERS.map((cat) => {
                const active = selectedFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className="olx-chip"
                    style={{
                      background: active ? '#3A77FF' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#002F34',
                      borderColor: active ? '#3A77FF' : '#D8DFE6',
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid-4">
            {visibleItems.map((item) => {
              const isSaved = savedList.includes(item.slug);
              return (
                <div key={item.slug} className={`olx-card ${item.featured ? 'is-featured' : ''}`}>
                  <div className="olx-card-media">
                    <Link to={`/item/${item.slug}`} style={{ display: 'block', width: '100%', height: '100%' }}>
                      <img src={item.images[0]} alt={item.title} loading="lazy" />
                    </Link>

                    <button
                      type="button"
                      className={`olx-heart-btn ${isSaved ? 'saved' : ''}`}
                      onClick={(e) => toggleSave(e, item.slug)}
                      aria-label="Save item"
                    >
                      <HeartIcon size={18} filled={isSaved} />
                    </button>

                    {item.featured && <span className="olx-featured-tag">FEATURED</span>}
                  </div>

                  <Link to={`/item/${item.slug}`} className="olx-card-body">
                    <div className="num" style={{ fontSize: 19, fontWeight: 700, color: '#002F34', lineHeight: 1.2, marginBottom: 4 }}>
                      ₹ {item.startingPrice.toLocaleString('en-IN')}
                    </div>

                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: '#002F34',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginBottom: 4,
                      }}
                    >
                      {item.title}
                    </div>

                    <div
                      style={{
                        fontSize: 12,
                        color: '#5C7A7D',
                        marginBottom: 12,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.fabricMetersRequired > 0 ? `${item.fabricMetersRequired}m cloth · ` : ''}
                      {item.turnaroundDays} Days Turnaround
                    </div>

                    <div
                      className="num"
                      style={{
                        marginTop: 'auto',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 10.5,
                        fontWeight: 500,
                        color: '#5C7A7D',
                        textTransform: 'uppercase',
                      }}
                    >
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '68%' }}>
                        {item.location}
                      </span>
                      <span>{item.dateLabel}</span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {filteredItems.length > 12 && (
            <div style={{ textAlign: 'center', marginTop: 28 }}>
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="btn btn-outline"
                style={{ borderWidth: 2, borderRadius: 4, padding: '11px 26px', fontWeight: 700 }}
              >
                {showAll ? 'Show less' : `Load more (${filteredItems.length - 12} more items)`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: VERIFIED MASTER TAILORS */}
      {tailors.length > 0 && (
        <section style={{ padding: '32px 0 44px', background: '#F7F9FA', borderTop: '1px solid #E5EAEE' }}>
          <div className="container">
            <div className="flex-between" style={{ marginBottom: 18 }}>
              <h2 style={{ fontSize: 20, fontWeight: 600, color: '#002F34' }}>
                Verified Master Tailors
              </h2>
              <Link to="/tailors" style={{ fontSize: 13.5, fontWeight: 700, color: '#3A77FF' }}>
                View all tailors &rsaquo;
              </Link>
            </div>

            <div className="grid-4">
              {tailors.slice(0, 4).map((t, idx) => (
                <TailorCard key={t._id} tailor={t} featured={idx < 2} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: STARTUP HOW IT WORKS & 3D PHOTO TRY-ON STRIP */}
      <section style={{ background: '#FFFFFF', borderTop: '1px solid #E5EAEE', padding: '36px 0' }}>
        <div className="container">
          <div className="grid-3" style={{ gap: 16, marginBottom: 28 }}>
            <div style={{ padding: 18, borderRadius: 10, background: '#F7F9FA', border: '1px solid #E5EAEE' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#3A77FF', textTransform: 'uppercase', marginBottom: 4 }}>Step 1 · Try Before Stitching</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>Upload Your Photo in 3D Closet</div>
              <p style={{ margin: 0, fontSize: 13, color: '#5C7A7D', lineHeight: 1.5 }}>
                Preview 16+ tailored suits, bandhgalas, kurtas &amp; bridal blouses directly on your body before paying.
              </p>
            </div>
            <div style={{ padding: 18, borderRadius: 10, background: '#F7F9FA', border: '1px solid #E5EAEE' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#3A77FF', textTransform: 'uppercase', marginBottom: 4 }}>Step 2 · Precision Measurements</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>Master Tailor Visits Your Doorstep</div>
              <p style={{ margin: 0, fontSize: 13, color: '#5C7A7D', lineHeight: 1.5 }}>
                Verified tailor visits with physical fabric swatch books and measuring tape for a zero-guesswork cut.
              </p>
            </div>
            <div style={{ padding: 18, borderRadius: 10, background: '#F7F9FA', border: '1px solid #E5EAEE' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#16794F', textTransform: 'uppercase', marginBottom: 4 }}>Step 3 · Fit Protection</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>7-Day Free Fit Alteration Guarantee</div>
              <p style={{ margin: 0, fontSize: 13, color: '#5C7A7D', lineHeight: 1.5 }}>
                Every stitch order includes doorstep delivery, real-time tracking, and complimentary fit adjustments.
              </p>
            </div>
          </div>

          <div className="flex-between" style={{ gap: 20, paddingTop: 12, borderTop: '1px solid #E5EAEE' }}>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>
                Upload your photo &amp; swap 16 bespoke outfits live
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#5C7A7D' }}>
                AI Pose Tracking aligns collars, shoulders &amp; sleeves seamlessly in Portrait Upload, Live Camera, or Spatial Try-On.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-sm">
                Upload Photo / Camera Fit
              </Link>
              <Link to="/virtual-try-on?mode=arc" className="btn btn-outline btn-sm">
                Spatial Photo Closet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
