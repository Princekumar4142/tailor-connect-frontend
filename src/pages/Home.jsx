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

const PICKER_ITEMS = [
  { id: 'suits', label: 'Suits & Blazers', filter: "Men's Tailoring", img: '/garments/navy-suit.png' },
  { id: 'bridal', label: 'Bridal & Blouses', filter: "Women's Couture", img: '/garments/bridal-blouse.png' },
  { id: 'sherwani', label: 'Sherwani & Kurta', filter: 'Ethnic & Wedding', img: '/garments/sherwani.png' },
  { id: 'shirts', label: 'Formal Shirts', filter: "Men's Tailoring", img: '/garments/oxford-shirt.png' },
  { id: 'bandhgala', label: 'Bandhgala Coats', filter: 'Ethnic & Wedding', img: '/garments/bandhgala.png' },
];

const UTILITY_LINKS = [
  { id: 'alter', label: 'Express Alterations', sub: '24h Fit Fix', to: '/alterations', Icon: ScissorsIcon },
  { id: 'fabrics', label: 'Mill Fabric Store', sub: 'Raymond · Silk · Linen', to: '/fabrics', Icon: Cube3DIcon },
  { id: 'doorstep', label: 'Doorstep Fitting', sub: 'Home Measurements', to: '/tailors', Icon: MapPinIcon },
  { id: 'advisor', label: 'Style Advisor', sub: 'Event Outfit Match', to: '/smart-suggestions', Icon: RulerIcon },
  { id: 'corporate', label: 'Corporate Bulk', sub: 'Uniform Contracts', to: '/corporate', Icon: CalendarIcon },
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
      {/* SECTION 1: BRIGHT URBAN-ATELIER HERO SHOWCASE */}
      <section style={{ padding: '28px 0 26px', background: '#FFFFFF', borderBottom: '1px solid #EEF2F5' }}>
        <div className="container">
          <div className="atelier-hero">
            {/* LEFT: Editorial Headline + Urban Company Style Interactive Selector */}
            <div>
              <h1
                style={{
                  fontSize: 'clamp(28px, 3vw, 40px)',
                  fontWeight: 700,
                  color: '#0F172A',
                  lineHeight: 1.14,
                  letterSpacing: '-0.025em',
                  marginBottom: 18,
                }}
              >
                Master tailoring &amp; 3D fit at your doorstep
              </h1>

              <div className="atelier-picker-card">
                <div style={{ fontSize: 14.5, fontWeight: 600, color: '#334155', marginBottom: 14 }}>
                  What are you looking to stitch today?
                </div>

                <div className="atelier-mini-grid">
                  {PICKER_ITEMS.map((item) => {
                    const active = selectedFilter === item.filter;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedFilter(item.filter);
                          setShowAll(true);
                          document.getElementById('tailor-items-grid')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`atelier-mini-tile ${active ? 'is-active' : ''}`}
                      >
                        <img src={item.img} alt={item.label} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  <Link to="/virtual-try-on?mode=arc" className="atelier-mini-tile" style={{ background: '#F0F5FF', borderColor: '#DCE6FF' }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: '#0F172A',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <CameraIcon size={21} />
                    </div>
                    <span style={{ color: '#1D4ED8' }}>3D Photo Try-On</span>
                  </Link>
                </div>

                <div
                  style={{
                    marginTop: 14,
                    paddingTop: 14,
                    borderTop: '1px solid #F1F5F9',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 10,
                  }}
                >
                  <Link
                    to="/virtual-try-on?mode=camera"
                    className="btn btn-sm"
                    style={{
                      background: '#0F172A',
                      color: '#FFFFFF',
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontWeight: 600,
                      fontSize: 12.5,
                    }}
                  >
                    Upload Photo &amp; Try 16 Outfits
                  </Link>
                  <Link
                    to="/tailors"
                    className="btn btn-outline btn-sm"
                    style={{
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontWeight: 600,
                      fontSize: 12.5,
                      borderColor: '#CBD5E1',
                      color: '#0F172A',
                    }}
                  >
                    Book Home Measurement
                  </Link>
                </div>
              </div>

              <div
                className="num"
                style={{
                  marginTop: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  flexWrap: 'wrap',
                  fontSize: 12.5,
                  color: '#475569',
                  fontWeight: 500,
                }}
              >
                <span><strong style={{ color: '#0F172A' }}>4.8 ★</strong> Verified Master Tailors</span>
                <span><strong style={{ color: '#0F172A' }}>4 Hrs</strong> Doorstep Visit</span>
                <span><strong style={{ color: '#16794F' }}>7-Day</strong> Free Fit Guarantee</span>
              </div>
            </div>

            {/* RIGHT: Clean Uncluttered Editorial Photography Collage */}
            <div className="atelier-collage">
              <Link to="/item/two-three-piece-bespoke-suit" className="atelier-photo-tile is-tall" title="Explore Bespoke Suits">
                <img
                  src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1000&auto=format&fit=crop&q=85"
                  alt="Bespoke suit craftsmanship"
                />
              </Link>
              <Link to="/item/bridal-zardozi-saree-blouse" className="atelier-photo-tile" title="Explore Bridal Couture">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&auto=format&fit=crop&q=85"
                  alt="Indian bridal couture embroidery"
                />
              </Link>
              <Link to="/item/formal-tailored-dress-shirt" className="atelier-photo-tile" title="Explore Formal Shirts">
                <img
                  src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&auto=format&fit=crop&q=85"
                  alt="Custom cotton dress shirts"
                />
              </Link>
            </div>
          </div>

          {/* Minimal Hairline Quick Utility Bar */}
          <div className="atelier-utility-row">
            {UTILITY_LINKS.map(({ id, label, sub, to, Icon }) => (
              <Link key={id} to={to} className="atelier-utility-link">
                <span style={{ color: '#64748B', display: 'inline-flex' }}>
                  <Icon size={17} />
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{label}</div>
                  <div style={{ fontSize: 11, color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {sub}
                  </div>
                </div>
                <span style={{ color: '#94A3B8' }}>
                  <ChevronRightIcon size={13} />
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
