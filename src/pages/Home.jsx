import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import { TAILOR_ITEMS } from '../data/tailorItems';
import TailorCard from '../components/TailorCard';
import {
  CatSuitArt,
  CatCameraArt,
  CatArcArt,
  CatTurntableArt,
  CatBridalArt,
  CatShirtArt,
  CatAlterArt,
  CatFabricArt,
  CatDoorstepArt,
  CatAdvisorArt,
  CatCorporateArt,
  CatConnectArt,
  HeartIcon,
} from '../components/Icons';

const OLX_CATEGORIES = [
  { id: 'suits', label: 'Suits & Blazers', filter: "Men's Tailoring", Art: CatSuitArt },
  { id: 'bridal', label: 'Bridal & Blouses', filter: "Women's Couture", Art: CatBridalArt },
  { id: 'shirts', label: 'Shirts & Trousers', filter: "Men's Tailoring", Art: CatShirtArt },
  { id: 'ethnic', label: 'Kurta & Sherwani', filter: 'Ethnic & Wedding', Art: CatTurntableArt },
  { id: 'alter', label: 'Alterations', filter: 'Alterations & Uniforms', Art: CatAlterArt },
  { id: 'fabrics', label: 'Pure Fabrics', to: '/fabrics', Art: CatFabricArt },
  { id: 'camera', label: '3D Camera Try-On', to: '/virtual-try-on?mode=camera', Art: CatCameraArt },
  { id: 'arc', label: 'VirtualFit Arc', to: '/virtual-try-on?mode=arc', Art: CatArcArt },
  { id: 'doorstep', label: 'Doorstep Fitting', to: '/tailors', Art: CatDoorstepArt },
  { id: 'advisor', label: 'Style Advisor', to: '/smart-suggestions', Art: CatAdvisorArt },
  { id: 'corporate', label: 'Corporate Bulk', to: '/corporate', Art: CatCorporateArt },
  { id: 'connect', label: 'Tailor Support', to: '/connect', Art: CatConnectArt },
];

const ITEM_FILTERS = ['All Items', "Men's Tailoring", "Women's Couture", 'Ethnic & Wedding', 'Alterations & Uniforms'];

export default function Home() {
  const [tailors, setTailors] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('All Items');
  const [savedSlugs, setSavedSlugs] = useState({});
  const [showAll, setShowAll] = useState(false);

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
    setSavedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const filteredItems =
    selectedFilter === 'All Items'
      ? TAILOR_ITEMS
      : TAILOR_ITEMS.filter((item) => item.category === selectedFilter);

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 12);

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      {/* SECTION 1: OLX CATEGORY TILE GRID */}
      <section style={{ padding: '26px 0 22px', background: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: 1120 }}>
          <div className="olx-cat-grid">
            {OLX_CATEGORIES.map(({ id, label, to, filter, Art }) =>
              to ? (
                <Link key={id} to={to} className="olx-cat-item">
                  <div className="olx-cat-box">
                    <Art />
                  </div>
                  <span className="olx-cat-label">{label}</span>
                </Link>
              ) : (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSelectedFilter(filter);
                    setShowAll(true);
                    document.getElementById('tailor-items-grid')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="olx-cat-item"
                  style={{ background: 'none' }}
                >
                  <div
                    className="olx-cat-box"
                    style={{
                      border: selectedFilter === filter ? '2px solid #3A77FF' : 'none',
                      background: selectedFilter === filter ? '#EDF3FF' : '#F5F7F9',
                    }}
                  >
                    <Art />
                  </div>
                  <span className="olx-cat-label">{label}</span>
                </button>
              )
            )}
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
              const isSaved = !!savedSlugs[item.slug];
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

      {/* SECTION 4: 3D VIRTUAL TRY-ON PROMO STRIP */}
      <section style={{ background: '#FFFFFF', borderTop: '1px solid #E5EAEE', padding: '32px 0' }}>
        <div className="container">
          <div className="flex-between" style={{ gap: 20 }}>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>
                Try tailored outfits live on your body before ordering
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#5C7A7D' }}>
                AI Pose Tracking maps suits, bandhgalas, kurtas &amp; blouses directly onto your shoulders in camera or portrait photo.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-sm">
                Open Live 3D Camera
              </Link>
              <a href="/virtualfit.html" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                VirtualFit Arc
              </a>
              <a href="/vellum.html" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                VELLUM 360°
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
