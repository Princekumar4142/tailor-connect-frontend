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
  MapPinIcon,
  Cube3DIcon,
  HeartIcon,
  CheckIcon,
  UserIcon,
} from '../components/Icons';

const HERO_PREVIEWS = [
  {
    id: 'suit',
    tabLabel: 'Bespoke Suit',
    title: 'Two & Three-Piece Bespoke Suit',
    slug: 'two-three-piece-bespoke-suit',
    garmentId: 'suit',
    price: 2450,
    withFabric: 6850,
    days: 5,
    cloth: '3.5m fabric',
    cutout: '/garments/navy-suit.png',
    photo: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&auto=format&fit=crop&q=85',
    highlights: ['Canvas shoulder structure', 'Complimentary basted trial', 'Italian wool & linen options'],
  },
  {
    id: 'blouse',
    tabLabel: 'Bridal Blouse',
    title: 'Bridal Zardozi & Princess-Cut Blouse',
    slug: 'bridal-zardozi-saree-blouse',
    garmentId: 'blouse',
    price: 750,
    withFabric: 1650,
    days: 3,
    cloth: '1.0m fabric',
    cutout: '/garments/bridal-blouse.png',
    photo: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&auto=format&fit=crop&q=85',
    highlights: ['Zero-gap contoured bust fit', 'Breathable pure cotton lining', 'Custom back neck & latkans'],
  },
  {
    id: 'sherwani',
    tabLabel: 'Sherwani',
    title: 'Royal Wedding Sherwani & Churidar',
    slug: 'royal-wedding-sherwani',
    garmentId: 'bandhgala',
    price: 3200,
    withFabric: 8200,
    days: 7,
    cloth: '3.8m fabric',
    cutout: '/garments/sherwani.png',
    photo: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=85',
    highlights: ['Crisp structured mandarin collar', 'Brass crest buttons & stole hem', 'Includes matching churidar'],
  },
  {
    id: 'shirt',
    tabLabel: 'Dress Shirt',
    title: 'Formal Tailored Executive Shirt',
    slug: 'formal-tailored-dress-shirt',
    garmentId: 'shirt',
    price: 480,
    withFabric: 1340,
    days: 3,
    cloth: '1.8m fabric',
    cutout: '/garments/oxford-shirt.png',
    photo: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&auto=format&fit=crop&q=85',
    highlights: ['Single-needle 20 SPI seams', 'French or watch-calibrated cuffs', 'Egyptian Giza cotton options'],
  },
];

const QUICK_SERVICES = [
  { id: 'suits', title: 'Suits & Blazers', sub: 'From ₹1,650', filter: "Men's Tailoring", Icon: ScissorsIcon },
  { id: 'bridal', title: 'Bridal & Blouses', sub: 'From ₹650', filter: "Women's Couture", Icon: HeartIcon },
  { id: 'ethnic', title: 'Ethnic & Sherwani', sub: 'From ₹750', filter: 'Ethnic & Wedding', Icon: RulerIcon },
  { id: 'alter', title: 'Express Alterations', sub: '24h Fit Fix', to: '/alterations', Icon: CheckIcon },
  { id: 'fabrics', title: 'Mill Fabric Store', sub: 'Raymond · Silk', to: '/fabrics', Icon: Cube3DIcon },
];

const ITEM_FILTERS = ['All Items', "Men's Tailoring", "Women's Couture", 'Ethnic & Wedding', 'Alterations & Uniforms'];

export default function Home() {
  const [activePreviewId, setActivePreviewId] = useState('suit');
  const [tailors, setTailors] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('All Items');
  const [savedList, setSavedList] = useState(getSavedSlugs);
  const [showAll, setShowAll] = useState(false);

  const activePreview = HERO_PREVIEWS.find((p) => p.id === activePreviewId) || HERO_PREVIEWS[0];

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

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 8);

  return (
    <div style={{ background: '#FFFFFF' }}>
      {/* BAND 1: CLEAR PROBLEM-FIRST HERO */}
      <section className="tc-hero">
        <div className="container">
          <div className="tc-hero-grid">
            {/* LEFT: Instant Clarity Pitch */}
            <div>
              <div className="tc-hero-eyebrow">
                <CameraIcon size={13} />
                <span>3D Photo Try-On &bull; Doorstep Master Tailors</span>
              </div>

              <h1 className="tc-hero-title">
                Don&rsquo;t guess the fit. Try custom outfits on your photo before stitching.
              </h1>

              <p className="tc-hero-sub">
                Skip repeated tailor shop trips and tight or boxy mistakes. Upload your photo to preview 16+ bespoke suits, kurtas &amp; bridal blouses in 3D, get measured at home, and receive your tailored outfit in 3&ndash;5 days.
              </p>

              <div className="tc-hero-ctas">
                <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-lg btn-pill">
                  <CameraIcon size={17} />
                  <span>Try 16 Outfits on Your Photo</span>
                </Link>
                <Link to="/tailors" className="btn btn-outline btn-lg btn-pill">
                  <span>Book Doorstep Tailor</span>
                </Link>
              </div>

              <div className="tc-hero-trust num">
                <div>
                  <div className="tc-hero-trust-val">16+ Styles Live</div>
                  <div className="tc-hero-trust-lbl">Photo &amp; Camera 3D Fit</div>
                </div>
                <div>
                  <div className="tc-hero-trust-val">Home Visit</div>
                  <div className="tc-hero-trust-lbl">Tape + Fabric Swatches</div>
                </div>
                <div>
                  <div className="tc-hero-trust-val" style={{ color: '#059669' }}>7-Day Guarantee</div>
                  <div className="tc-hero-trust-lbl">Free Fit Alterations</div>
                </div>
              </div>
            </div>

            {/* RIGHT: Interactive Outfit + Stitching Preview Card */}
            <div className="tc-preview-shell">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A' }}>
                  Interactive Stitching &amp; 3D Preview
                </span>
                <span className="num" style={{ fontSize: 11.5, fontWeight: 600, color: '#2563EB' }}>
                  Transparent Pricing
                </span>
              </div>

              {/* Garment Switcher Tabs */}
              <div className="tc-preview-tabs" role="tablist" aria-label="Select outfit type">
                {HERO_PREVIEWS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activePreviewId === item.id}
                    onClick={() => setActivePreviewId(item.id)}
                    className={`tc-preview-tab ${activePreviewId === item.id ? 'is-active' : ''}`}
                  >
                    {item.tabLabel}
                  </button>
                ))}
              </div>

              {/* Preview Visual + Live Garment Specs */}
              <div className="tc-preview-stage">
                <Link to={`/item/${activePreview.slug}`} className="tc-preview-photo" title={`Inspect ${activePreview.title}`}>
                  <img src={activePreview.photo} alt={activePreview.title} />
                </Link>

                <div className="tc-preview-info">
                  <div>
                    <div className="tc-preview-cutout-box">
                      <img src={activePreview.cutout} alt={activePreview.tabLabel} />
                    </div>

                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.3, marginBottom: 4 }}>
                      {activePreview.title}
                    </div>

                    <div className="num" style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                      <strong style={{ fontSize: 18, color: '#0F172A' }}>
                        ₹{activePreview.price.toLocaleString('en-IN')}
                      </strong>
                      <span style={{ fontSize: 11.5, color: '#64748B' }}>
                        stitching &middot; {activePreview.days} days
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 12 }}>
                      {activePreview.highlights.slice(0, 2).map((h) => (
                        <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#475569' }}>
                          <span style={{ color: '#059669', display: 'inline-flex', flexShrink: 0 }}>
                            <CheckIcon size={12} />
                          </span>
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <Link
                      to={`/virtual-try-on?mode=camera&garment=${activePreview.garmentId}`}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: 11.5, padding: '8px 6px' }}
                    >
                      Try 3D
                    </Link>
                    <Link
                      to={`/item/${activePreview.slug}`}
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: 11.5, padding: '8px 6px' }}
                    >
                      Book Fit
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: WHY TAILORCONNECT? (CLEAR PROBLEM -> SOLUTION) */}
      <section style={{ padding: '44px 0', background: '#FFFFFF' }}>
        <div className="container">
          <div style={{ maxWidth: 680, marginBottom: 26 }}>
            <div className="eyebrow">How It Works</div>
            <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 30px)', fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>
              Why customers switch from local tailor shops to TailorConnect
            </h2>
            <p style={{ margin: 0, fontSize: 14.5, color: '#475569' }}>
              Traditional tailoring leaves you guessing the silhouette, visiting shops 4 times, and paying hidden rates. Here is the simpler 3-step way:
            </p>
          </div>

          <div className="grid-3">
            <div style={{ padding: 22, borderRadius: 14, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#2563EB', background: '#EFF6FF', padding: '4px 10px', borderRadius: 999 }}>
                  STEP 01 · TRY IN 3D
                </span>
                <CameraIcon size={18} />
              </div>
              <h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 6 }}>Preview on your own photo first</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>
                No more imagining how fabric will fall. Upload a portrait photo or use live camera to swap suits, kurtas &amp; bridal blouses on your frame.
              </p>
            </div>

            <div style={{ padding: 22, borderRadius: 14, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#2563EB', background: '#EFF6FF', padding: '4px 10px', borderRadius: 999 }}>
                  STEP 02 · DOORSTEP MEASURE
                </span>
                <MapPinIcon size={18} />
              </div>
              <h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 6 }}>Tailor visits with swatches &amp; tape</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>
                Pick upfront stitching rates, compare verified tailors near you, and schedule a master cutter visit to your home or office.
              </p>
            </div>

            <div style={{ padding: 22, borderRadius: 14, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#059669', background: '#ECFDF5', padding: '4px 10px', borderRadius: 999 }}>
                  STEP 03 · FREE FIT FIX
                </span>
                <RulerIcon size={18} />
              </div>
              <h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 6 }}>Live tracking &amp; 7-day fit warranty</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>
                Track cutting, stitching, and quality check in real time. Delivered to your door with free 7-day alteration support if needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: QUICK SERVICE STRIP */}
      <section style={{ padding: '8px 0 28px', background: '#FFFFFF' }}>
        <div className="container">
          <div className="tc-service-strip">
            {QUICK_SERVICES.map(({ id, title, sub, filter, to, Icon }) => {
              if (to) {
                return (
                  <Link key={id} to={to} className="tc-service-pill">
                    <span style={{ width: 34, height: 34, borderRadius: 9, background: '#F1F5F9', color: '#0F172A', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                      <Icon size={16} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {title}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#64748B' }}>{sub}</div>
                    </div>
                  </Link>
                );
              }

              const active = selectedFilter === filter;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSelectedFilter(filter);
                    setShowAll(true);
                    document.getElementById('tailor-items-grid')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`tc-service-pill ${active ? 'is-active' : ''}`}
                >
                  <span style={{ width: 34, height: 34, borderRadius: 9, background: active ? '#2563EB' : '#F1F5F9', color: active ? '#FFFFFF' : '#0F172A', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Icon size={16} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {title}
                    </div>
                    <div style={{ fontSize: 11.5, color: '#64748B' }}>{sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 4: CUSTOM GARMENT STITCHING CATALOG */}
      <section id="tailor-items-grid" style={{ padding: '20px 0 52px', background: '#FFFFFF', borderTop: '1px solid #F1F5F9' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: 18, alignItems: 'flex-end' }}>
            <div>
              <div className="eyebrow">Transparent Stitching Menu</div>
              <h2 style={{ fontSize: 'clamp(21px, 2.3vw, 28px)', fontWeight: 800, color: '#0F172A' }}>
                Custom outfits you can stitch &amp; try on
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
                      background: active ? '#0F172A' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#334155',
                      borderColor: active ? '#0F172A' : '#E2E8F0',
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
                <div key={item.slug} className="olx-card">
                  <div className="olx-card-media">
                    <Link to={`/item/${item.slug}`} style={{ display: 'block', width: '100%', height: '100%' }}>
                      <img src={item.images[0]} alt={item.title} loading="lazy" />
                    </Link>

                    <button
                      type="button"
                      className={`olx-heart-btn ${isSaved ? 'saved' : ''}`}
                      onClick={(e) => toggleSave(e, item.slug)}
                      aria-label="Save design"
                    >
                      <HeartIcon size={17} filled={isSaved} />
                    </button>

                    {item.featured && <span className="olx-featured-tag">Popular</span>}
                  </div>

                  <div className="olx-card-body">
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', marginBottom: 4 }}>
                      {item.category}
                    </div>

                    <Link
                      to={`/item/${item.slug}`}
                      style={{
                        fontSize: 14.5,
                        fontWeight: 700,
                        color: '#0F172A',
                        lineHeight: 1.3,
                        marginBottom: 5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.title}
                    </Link>

                    <div style={{ fontSize: 12, color: '#64748B', marginBottom: 12 }}>
                      {item.turnaroundDays} Days &middot; {item.fabricMetersRequired > 0 ? `${item.fabricMetersRequired}m cloth needed` : 'Alteration fit'}
                    </div>

                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: 10,
                        borderTop: '1px solid #F1F5F9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <div className="num" style={{ fontSize: 15, fontWeight: 800, color: '#0F172A' }}>
                        ₹{item.startingPrice.toLocaleString('en-IN')}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Link
                          to={`/virtual-try-on?mode=camera&garment=${item.tryOnGarmentId}`}
                          style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}
                        >
                          Try 3D
                        </Link>
                        <Link
                          to={`/item/${item.slug}`}
                          style={{ fontSize: 12.5, fontWeight: 700, color: '#2563EB' }}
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
            <div style={{ textAlign: 'center', marginTop: 28 }}>
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="btn btn-outline btn-pill"
              >
                {showAll ? 'Show Fewer Outfits' : `Show All ${filteredItems.length} Custom Outfits`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BAND 5: VERIFIED MASTER TAILORS */}
      {tailors.length > 0 && (
        <section style={{ padding: '44px 0', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
          <div className="container">
            <div className="flex-between" style={{ marginBottom: 20 }}>
              <div>
                <div className="eyebrow">Top Rated Artisans</div>
                <h2 style={{ fontSize: 'clamp(21px, 2.3vw, 28px)', fontWeight: 800, color: '#0F172A' }}>
                  Verified Master Tailors
                </h2>
              </div>
              <Link to="/tailors" style={{ fontSize: 13.5, fontWeight: 700, color: '#2563EB' }}>
                View All Tailors &rarr;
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

      {/* BAND 6: 3-ROLE ECOSYSTEM CLARITY (CUSTOMER · TAILOR · ADMIN) */}
      <section style={{ padding: '48px 0', background: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 28px' }}>
            <div className="eyebrow">Complete Tailoring Platform</div>
            <h2 style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>
              Built for Customers, Master Tailors &amp; Operations
            </h2>
            <p style={{ margin: 0, fontSize: 14, color: '#64748B' }}>
              Dedicated tools for ordering custom outfits, managing workshop measurements, and verifying tailor quality.
            </p>
          </div>

          <div className="grid-3">
            <div className="card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ width: 34, height: 34, borderRadius: 9, background: '#EFF6FF', color: '#2563EB', display: 'grid', placeItems: 'center' }}>
                  <CameraIcon size={17} />
                </span>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>For Customers</h3>
              </div>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>
                Preview 16+ garments on your photo in 3D, book doorstep measurement visits, track live stitch progress, and rate master tailors.
              </p>
              <Link to="/virtual-try-on?mode=camera" style={{ fontSize: 13, fontWeight: 700, color: '#2563EB' }}>
                Launch 3D Try-On &rarr;
              </Link>
            </div>

            <div className="card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ width: 34, height: 34, borderRadius: 9, background: '#ECFDF5', color: '#059669', display: 'grid', placeItems: 'center' }}>
                  <ScissorsIcon size={17} />
                </span>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>For Master Tailors</h3>
              </div>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>
                Accept digital stitching orders, update storefront pricing, schedule home measurement visits, and build verified customer reviews.
              </p>
              <Link to="/register" style={{ fontSize: 13, fontWeight: 700, color: '#059669' }}>
                Register Your Atelier &rarr;
              </Link>
            </div>

            <div className="card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ width: 34, height: 34, borderRadius: 9, background: '#F1F5F9', color: '#0F172A', display: 'grid', placeItems: 'center' }}>
                  <UserIcon size={17} />
                </span>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>Admin Quality Control</h3>
              </div>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>
                Approve and verify tailors, oversee order turnaround SLAs, manage support tickets, and monitor marketplace revenue.
              </p>
              <Link to="/login" style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
                Sign In to Portal &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
