import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import { TAILOR_ITEMS } from '../data/tailorItems';
import { getSavedSlugs, toggleSavedSlug } from '../utils/savedItems';
import TailorCard from '../components/TailorCard';
import { CameraIcon, HeartIcon } from '../components/Icons';

const HERO_OUTFITS = [
  {
    id: 'suit',
    shortLabel: 'Suit',
    title: '3-Piece Bespoke Suit',
    slug: 'two-three-piece-bespoke-suit',
    garmentId: 'suit',
    price: 2450,
    days: 5,
    cutout: '/garments/navy-suit.png',
  },
  {
    id: 'blouse',
    shortLabel: 'Blouse',
    title: 'Bridal Zardozi Blouse',
    slug: 'bridal-zardozi-saree-blouse',
    garmentId: 'blouse',
    price: 750,
    days: 3,
    cutout: '/garments/bridal-blouse.png',
  },
  {
    id: 'sherwani',
    shortLabel: 'Sherwani',
    title: 'Royal Wedding Sherwani',
    slug: 'royal-wedding-sherwani',
    garmentId: 'bandhgala',
    price: 3200,
    days: 7,
    cutout: '/garments/sherwani.png',
  },
  {
    id: 'shirt',
    shortLabel: 'Shirt',
    title: 'Executive Cotton Shirt',
    slug: 'formal-tailored-dress-shirt',
    garmentId: 'shirt',
    price: 480,
    days: 3,
    cutout: '/garments/oxford-shirt.png',
  },
];

const STUDIO_TRAY_ITEMS = [
  { id: 'suit', name: 'Bespoke Navy Suit', price: '₹2,450', img: '/garments/navy-suit.png' },
  { id: 'blouse', name: 'Bridal Silk Blouse', price: '₹750', img: '/garments/bridal-blouse.png' },
  { id: 'sherwani', name: 'Wedding Sherwani', price: '₹3,200', img: '/garments/sherwani.png' },
  { id: 'bandhgala', name: 'Jodhpuri Bandhgala', price: '₹1,950', img: '/garments/bandhgala.png' },
  { id: 'kurta', name: 'Handloom Silk Kurta', price: '₹750', img: '/garments/silk-kurta.png' },
  { id: 'blazer', name: 'Linen Ivory Blazer', price: '₹1,650', img: '/garments/ivory-blazer.png' },
];

const ITEM_FILTERS = ['All', "Men's Tailoring", "Women's Couture", 'Ethnic & Wedding', 'Alterations & Uniforms'];

export default function Home() {
  const [activeOutfitId, setActiveOutfitId] = useState('suit');
  const [tailors, setTailors] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [savedList, setSavedList] = useState(getSavedSlugs);
  const [showAll, setShowAll] = useState(false);

  const activeOutfit = HERO_OUTFITS.find((o) => o.id === activeOutfitId) || HERO_OUTFITS[0];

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
      .then((res) => setTailors(res.data.tailors || []))
      .catch((err) => console.error(err));
  }, []);

  const toggleSave = (e, slug) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedList(toggleSavedSlug(slug));
  };

  const filteredItems =
    selectedFilter === 'All'
      ? TAILOR_ITEMS
      : TAILOR_ITEMS.filter((item) => item.category === selectedFilter);

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 8);

  return (
    <div style={{ background: '#FFFFFF' }}>
      {/* SECTION 1: ARCHITECTURAL EDITORIAL HERO */}
      <section className="tc-hero">
        <div className="container">
          <div className="tc-hero-grid">
            {/* Left Copy */}
            <div>
              <div className="tc-hero-kicker">
                <span className="tc-live-dot" />
                <span>Custom Tailoring &middot; Live 3D Photo Try-On</span>
              </div>

              <h1 className="tc-hero-title">
                Stop guessing the fit.
                <br />
                Try it on before it&rsquo;s stitched.
              </h1>

              <p className="tc-hero-sub">
                Upload a photo to preview 16+ tailored suits, sherwanis &amp; bridal blouses on yourself live. When you love the look, a verified master tailor measures you at home and delivers in 3&ndash;5 days.
              </p>

              <div className="tc-hero-ctas">
                <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-lg btn-pill">
                  <CameraIcon size={17} />
                  <span>Try 16 Outfits on Your Photo</span>
                </Link>
                <Link to="/tailors" className="btn btn-outline btn-lg btn-pill">
                  <span>Find a Master Tailor</span>
                </Link>
              </div>

              <div className="tc-hero-metrics num">
                <div>
                  <div className="tc-hero-metric-val">16+ Styles</div>
                  <div className="tc-hero-metric-lbl">Live Photo &amp; Camera 3D</div>
                </div>
                <div>
                  <div className="tc-hero-metric-val">Doorstep Fit</div>
                  <div className="tc-hero-metric-lbl">Swatches &amp; Measurements</div>
                </div>
                <div>
                  <div className="tc-hero-metric-val">7-Day Fix</div>
                  <div className="tc-hero-metric-lbl">Free Alteration Guarantee</div>
                </div>
              </div>
            </div>

            {/* Right Clean Atelier Stage + Single Sleek Floating Quick Bar */}
            <div className="tc-hero-stage">
              <img
                src="/images/atelier_hero.jpg"
                alt="Sunlit custom tailoring workshop with linen blazer on form and measuring tools"
                className="tc-hero-photo"
              />

              <div className="tc-hero-float-bar">
                <Link to={`/item/${activeOutfit.slug}`} className="tc-hero-float-garment">
                  <div className="tc-hero-float-thumb">
                    <img src={activeOutfit.cutout} alt={activeOutfit.title} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 13.5, fontWeight: 700, color: '#0B0F19', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {activeOutfit.title}
                    </div>
                    <div className="num" style={{ fontSize: 12, color: '#6B7280' }}>
                      From ₹{activeOutfit.price.toLocaleString('en-IN')} &middot; {activeOutfit.days} days
                    </div>
                  </div>
                </Link>

                <div className="tc-hero-swatch-dots">
                  <div style={{ display: 'flex', gap: 4 }}>
                    {HERO_OUTFITS.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setActiveOutfitId(o.id)}
                        className={`tc-swatch-pill ${activeOutfitId === o.id ? 'is-active' : ''}`}
                      >
                        {o.shortLabel}
                      </button>
                    ))}
                  </div>
                  <Link
                    to={`/virtual-try-on?mode=camera&garment=${activeOutfit.garmentId}`}
                    className="btn btn-brass btn-sm btn-pill"
                    style={{ padding: '7px 12px', fontSize: 11.5 }}
                  >
                    Try 3D &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM -> SOLUTION EDITORIAL COLUMNS */}
      <section className="tc-steps-band">
        <div className="container">
          <div style={{ maxWidth: 660, marginBottom: 34 }}>
            <div className="eyebrow">The Problem We Solve</div>
            <h2 style={{ fontSize: 'clamp(24px, 2.7vw, 34px)', fontWeight: 800, color: '#0B0F19' }}>
              Why people are replacing local tailor trips with TailorConnect
            </h2>
          </div>

          <div className="tc-steps-grid">
            <div className="tc-step-col">
              <div className="tc-step-num">01 · NO MORE GUESSWORK</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                See the outfit on your body before cloth is cut
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#4B5563', lineHeight: 1.6 }}>
                Local shops make you imagine the final cut from flat fabric rolls. Upload one photo here to test suits, kurtas, sherwanis &amp; blouses live first.
              </p>
            </div>

            <div className="tc-step-col">
              <div className="tc-step-num">02 · ZERO SHOP VISITS</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                Transparent rates &amp; doorstep measurement
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#4B5563', lineHeight: 1.6 }}>
                Compare fixed stitching prices upfront and book a verified master tailor to visit your home with Raymond, Silk &amp; Linen swatch books.
              </p>
            </div>

            <div className="tc-step-col">
              <div className="tc-step-num" style={{ color: '#059669' }}>03 · FIT GUARANTEE</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                Live stitch tracking &amp; free 7-day alteration
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#4B5563', lineHeight: 1.6 }}>
                Track cutting, stitching &amp; pressing online. Every finished outfit comes with doorstep delivery and complimentary 7-day fit adjustments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 3D STUDIO SPOTLIGHT (OBSIDIAN CONTRAST) */}
      <section className="tc-dark-band">
        <div className="container">
          <div className="tc-dark-grid">
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#93C5FD', marginBottom: 12 }}>
                AI Pose-Tracked Try-On Lab
              </div>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.12, marginBottom: 14 }}>
                Upload one portrait photo. Swap 16 custom silhouettes live.
              </h2>
              <p style={{ margin: '0 0 24px', fontSize: 15, color: '#9CA3AF', lineHeight: 1.65 }}>
                Select any outfit on the right to launch the live 3D fitting room. Works directly in Photo Upload, Live Webcam, or our Spatial 3D Garment Arc.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link
                  to="/virtual-try-on?mode=camera"
                  className="btn btn-lg btn-pill"
                  style={{ background: '#FFFFFF', color: '#0B0F19' }}
                >
                  <CameraIcon size={17} />
                  <span>Open Photo &amp; Camera Fit</span>
                </Link>
                <Link
                  to="/virtual-try-on?mode=arc"
                  className="btn btn-lg btn-pill"
                  style={{ background: 'transparent', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.28)' }}
                >
                  <span>Spatial 3D Closet</span>
                </Link>
              </div>
            </div>

            <div className="tc-garment-tray">
              {STUDIO_TRAY_ITEMS.map((g) => (
                <Link
                  key={g.id}
                  to={`/virtual-try-on?mode=camera&garment=${g.id}`}
                  className="tc-tray-tile"
                >
                  <img src={g.img} alt={g.name} loading="lazy" />
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{g.name}</div>
                  <div className="num" style={{ fontSize: 11.5, color: '#93C5FD' }}>
                    {g.price} &middot; Try 3D &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LOOKBOOK TAILORING MENU */}
      <section id="tailor-items-grid" style={{ padding: '68px 0', background: '#FFFFFF' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: 26, alignItems: 'flex-end' }}>
            <div>
              <div className="eyebrow">Transparent Stitching Menu</div>
              <h2 style={{ fontSize: 'clamp(24px, 2.7vw, 34px)', fontWeight: 800, color: '#0B0F19' }}>
                Custom outfits you can stitch &amp; inspect
              </h2>
            </div>

            <div className="tc-filter-scroll">
              {ITEM_FILTERS.map((cat) => {
                const active = selectedFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className="olx-chip"
                    style={{
                      background: active ? '#0B0F19' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#374151',
                      borderColor: active ? '#0B0F19' : '#E5E7EB',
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
                <div key={item.slug} className="tc-look-card">
                  <div className="tc-look-media">
                    <Link to={`/item/${item.slug}`} style={{ display: 'block', width: '100%', height: '100%' }}>
                      <img src={item.images[0]} alt={item.title} loading="lazy" />
                    </Link>

                    <button
                      type="button"
                      className={`olx-heart-btn ${isSaved ? 'saved' : ''}`}
                      onClick={(e) => toggleSave(e, item.slug)}
                      aria-label="Save garment"
                    >
                      <HeartIcon size={17} filled={isSaved} />
                    </button>

                    {item.featured && <span className="olx-featured-tag">Most Booked</span>}
                  </div>

                  <div className="tc-look-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B7280', marginBottom: 4 }}>
                      <span>{item.category}</span>
                      <span className="num">{item.turnaroundDays} Days</span>
                    </div>

                    <Link
                      to={`/item/${item.slug}`}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 15.5,
                        fontWeight: 700,
                        color: '#0B0F19',
                        lineHeight: 1.3,
                        marginBottom: 8,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.title}
                    </Link>

                    <div
                      style={{
                        marginTop: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <span className="num" style={{ fontSize: 14.5, fontWeight: 800, color: '#0B0F19' }}>
                        From ₹{item.startingPrice.toLocaleString('en-IN')}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Link
                          to={`/virtual-try-on?mode=camera&garment=${item.tryOnGarmentId}`}
                          style={{ fontSize: 12.5, fontWeight: 600, color: '#4B5563' }}
                        >
                          Try 3D
                        </Link>
                        <Link
                          to={`/item/${item.slug}`}
                          style={{ fontSize: 12.5, fontWeight: 700, color: '#1D4ED8' }}
                        >
                          Stitch &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredItems.length > 8 && (
            <div style={{ textAlign: 'center', marginTop: 34 }}>
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="btn btn-outline btn-pill"
              >
                {showAll ? 'Show Fewer Outfits' : `Browse All ${filteredItems.length} Custom Outfits`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: VERIFIED MASTER TAILORS */}
      {tailors.length > 0 && (
        <section style={{ padding: '64px 0', background: '#F6F5F2' }}>
          <div className="container">
            <div className="flex-between" style={{ marginBottom: 24 }}>
              <div>
                <div className="eyebrow">Top Rated Ateliers</div>
                <h2 style={{ fontSize: 'clamp(24px, 2.7vw, 34px)', fontWeight: 800, color: '#0B0F19' }}>
                  Verified Master Tailors near you
                </h2>
              </div>
              <Link to="/tailors" style={{ fontSize: 14, fontWeight: 700, color: '#1D4ED8' }}>
                Explore All Tailors &rarr;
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

      {/* SECTION 6: CLEAN 3-PORTAL PLATFORM ROW (CUSTOMER · TAILOR · ADMIN) */}
      <section style={{ padding: '60px 0 68px', background: '#FFFFFF' }}>
        <div className="container">
          <div style={{ maxWidth: 640, marginBottom: 30 }}>
            <div className="eyebrow">Complete Ecosystem</div>
            <h2 style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 800, color: '#0B0F19' }}>
              Three dedicated portals — built for every side of tailoring
            </h2>
          </div>

          <div className="tc-role-grid">
            <div className="tc-role-item">
              <div style={{ fontSize: 12, fontWeight: 700, color: '#1D4ED8', marginBottom: 6 }}>01 · FOR CUSTOMERS</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Try 3D, Order &amp; Track Fit</h3>
              <p style={{ margin: '0 0 12px', fontSize: 13.5, color: '#4B5563', lineHeight: 1.6 }}>
                Try 16+ garments on your photo, book home measurement visits, track stitch status live, and review completed outfits.
              </p>
              <Link to="/virtual-try-on?mode=camera" style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0F19' }}>
                Launch 3D Studio &rarr;
              </Link>
            </div>

            <div className="tc-role-item">
              <div style={{ fontSize: 12, fontWeight: 700, color: '#059669', marginBottom: 6 }}>02 · FOR MASTER TAILORS</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Manage Orders &amp; Home Visits</h3>
              <p style={{ margin: '0 0 12px', fontSize: 13.5, color: '#4B5563', lineHeight: 1.6 }}>
                Accept digital stitching commissions, schedule doorstep measurements, update garment rates, and grow verified ratings.
              </p>
              <Link to="/register" style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0F19' }}>
                Register Your Workshop &rarr;
              </Link>
            </div>

            <div className="tc-role-item">
              <div style={{ fontSize: 12, fontWeight: 700, color: '#6B7280', marginBottom: 6 }}>03 · PLATFORM ADMIN</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Verify Artisans &amp; Quality SLA</h3>
              <p style={{ margin: '0 0 12px', fontSize: 13.5, color: '#4B5563', lineHeight: 1.6 }}>
                Audit master tailors, track turnaround SLAs across cities, resolve customer inquiries, and inspect platform analytics.
              </p>
              <Link to="/login" style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0F19' }}>
                Sign In to Console &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
