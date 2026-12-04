import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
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
  { id: 'suits', label: 'Suits & Blazers', to: '/tailors?service=Suits', Art: CatSuitArt },
  { id: 'camera', label: '3D Camera Try-On', to: '/virtual-try-on?mode=camera', Art: CatCameraArt },
  { id: 'arc', label: 'VirtualFit Arc', to: '/virtual-try-on?mode=arc', Art: CatArcArt },
  { id: 'turntable', label: '360° Turntable', to: '/virtual-try-on?mode=turntable', Art: CatTurntableArt },
  { id: 'bridal', label: 'Bridal & Blouses', to: '/tailors?service=Women', Art: CatBridalArt },
  { id: 'shirts', label: 'Shirts & Kurtas', to: '/tailors?service=Shirts', Art: CatShirtArt },
  { id: 'alter', label: 'Alterations', to: '/alterations', Art: CatAlterArt },
  { id: 'fabrics', label: 'Pure Fabrics', to: '/fabrics', Art: CatFabricArt },
  { id: 'doorstep', label: 'Doorstep Fitting', to: '/tailors', Art: CatDoorstepArt },
  { id: 'advisor', label: 'Style Advisor', to: '/smart-suggestions', Art: CatAdvisorArt },
  { id: 'corporate', label: 'Corporate Bulk', to: '/corporate', Art: CatCorporateArt },
  { id: 'connect', label: 'Tailor Support', to: '/connect', Art: CatConnectArt },
];

const CURATED_LISTINGS = [
  {
    id: 'cur-1',
    featured: true,
    price: 2450,
    title: '3-Piece Navy Twill Custom Suit — Ramesh Kumar',
    subtitle: '4 Days Turnaround · 4.8★ (42)',
    location: 'SUJAGANJ, BHAGALPUR',
    date: 'TODAY',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80',
    to: '/tailors?service=Suits',
  },
  {
    id: 'cur-2',
    featured: true,
    price: 750,
    title: 'Bridal Zardozi Princess-Cut Blouse — Anjali Verma',
    subtitle: '3 Days Turnaround · 4.9★ (68)',
    location: 'BORING ROAD, PATNA',
    date: 'TODAY',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
    to: '/tailors?service=Women',
  },
  {
    id: 'cur-3',
    featured: false,
    price: 45,
    title: 'VirtualFit Spatial Try-On Arc — Optical Scan',
    subtitle: 'Interactive 3D Card Arc · Instant Try-On',
    location: 'SPATIAL STUDIO, ONLINE',
    date: 'LIVE AR',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_080623_c94c85a3-23d5-4a0c-afff-41be1b5b8191.png&w=2400&q=85',
    to: '/virtual-try-on?mode=arc',
  },
  {
    id: 'cur-4',
    featured: false,
    price: 563,
    title: 'VELLUM Satin Slip Dress — 360° Turntable',
    subtitle: 'Drag to Turn 360° · 6 Live Shades',
    location: 'WEBGL 360 STUDIO',
    date: '360° VIEW',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_065300_cb932189-e1a5-4fdf-8f5c-d6a4a7a76edb.png&w=480&q=70',
    to: '/virtual-try-on?mode=turntable',
  },
  {
    id: 'cur-5',
    featured: false,
    price: 850,
    title: 'Bhagalpuri Pure Tussar Silk (Per Meter)',
    subtitle: 'Direct Handloom Mill · 140m In Stock',
    location: 'SILK HUB, BHAGALPUR',
    date: '2 DAYS AGO',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    to: '/fabrics',
  },
  {
    id: 'cur-6',
    featured: false,
    price: 1800,
    title: 'Royal Jodhpuri Bandhgala Custom Stitching',
    subtitle: 'Hand-Basted Collar · Doorstep Trial',
    location: 'KANKARBAGH, PATNA',
    date: 'TODAY',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80',
    to: '/virtual-try-on?mode=camera',
  },
  {
    id: 'cur-7',
    featured: false,
    price: 120,
    title: 'Express Trouser Hemming & Tapering Pickup',
    subtitle: '24-Hour Doorstep Pickup & Delivery',
    location: 'MAIN ROAD, RANCHI',
    date: 'YESTERDAY',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&auto=format&fit=crop&q=80',
    to: '/alterations',
  },
  {
    id: 'cur-8',
    featured: false,
    price: 720,
    title: 'Irish Pre-Washed Flax Linen Suiting Fabric',
    subtitle: 'Breathable Summer Weave · 58" Width',
    location: 'FABRIC STORE, DELHI',
    date: '3 DAYS AGO',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
    to: '/fabrics',
  },
];

export default function Home() {
  const [tailors, setTailors] = useState([]);
  const [savedIds, setSavedIds] = useState({});
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getTailors()
      .then((res) => {
        setTailors(res.data.tailors || []);
      })
      .catch((err) => console.error(err));
  }, []);

  const toggleSave = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleCurated = showAll ? CURATED_LISTINGS : CURATED_LISTINGS.slice(0, 8 - Math.min(tailors.length, 4));

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      {/* SECTION 1: OLX CATEGORY TILE GRID */}
      <section style={{ padding: '28px 0 24px', background: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: 1120 }}>
          <div className="olx-cat-grid">
            {OLX_CATEGORIES.map(({ id, label, to, Art }) => (
              <Link key={id} to={to} className="olx-cat-item">
                <div className="olx-cat-box">
                  <Art />
                </div>
                <span className="olx-cat-label">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: FRESH RECOMMENDATIONS (4-COLUMN MARKETPLACE GRID) */}
      <section style={{ padding: '16px 0 48px', background: '#FFFFFF' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 22, fontWeight: 500, color: '#002F34' }}>
              Fresh recommendations
            </h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Link to="/virtual-try-on?mode=camera" className="olx-chip" style={{ borderColor: '#3A77FF', color: '#285CE0', fontWeight: 600 }}>
                Try via Camera
              </Link>
              <Link to="/tailors" className="olx-chip">
                View All Tailors
              </Link>
            </div>
          </div>

          <div className="grid-4">
            {/* Live DB Tailors */}
            {tailors.slice(0, 4).map((tailor, idx) => (
              <TailorCard key={tailor._id} tailor={tailor} featured={idx < 2} />
            ))}

            {/* Curated Service & 3D Listings */}
            {visibleCurated.map((item) => {
              const isSaved = !!savedIds[item.id];
              return (
                <div key={item.id} className={`olx-card ${item.featured ? 'is-featured' : ''}`}>
                  <div className="olx-card-media">
                    <Link to={item.to} style={{ display: 'block', width: '100%', height: '100%' }}>
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </Link>

                    <button
                      type="button"
                      className={`olx-heart-btn ${isSaved ? 'saved' : ''}`}
                      onClick={(e) => toggleSave(e, item.id)}
                      aria-label="Save item"
                    >
                      <HeartIcon size={18} filled={isSaved} />
                    </button>

                    {item.featured && <span className="olx-featured-tag">FEATURED</span>}
                  </div>

                  <Link to={item.to} className="olx-card-body">
                    <div className="num" style={{ fontSize: 19, fontWeight: 700, color: '#002F34', lineHeight: 1.2, marginBottom: 4 }}>
                      {item.price < 600 && (item.id === 'cur-3' || item.id === 'cur-4') ? `$ ${item.price}` : `₹ ${item.price.toLocaleString('en-IN')}`}
                    </div>

                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 400,
                        color: '#2B4B4E',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginBottom: 4,
                      }}
                    >
                      {item.title}
                    </div>

                    <div style={{ fontSize: 12, color: '#5C7A7D', marginBottom: 12 }}>
                      {item.subtitle}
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
                      <span>{item.date}</span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* OLX Load More Button */}
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            {!showAll ? (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="btn btn-outline"
                style={{ borderWidth: 2, borderRadius: 4, padding: '11px 26px', fontWeight: 700 }}
              >
                Load more
              </button>
            ) : (
              <Link
                to="/tailors"
                className="btn btn-outline"
                style={{ borderWidth: 2, borderRadius: 4, padding: '11px 26px', fontWeight: 700 }}
              >
                Browse all tailors &amp; listings
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: CLEAN OLX-STYLE TRY-ON STUDIO PROMO STRIP */}
      <section style={{ background: '#F7F9FA', borderTop: '1px solid #E5EAEE', padding: '32px 0' }}>
        <div className="container">
          <div className="flex-between" style={{ gap: 20 }}>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>
                Try outfits on yourself in 3D before booking
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#5C7A7D' }}>
                Test blazers &amp; kurtas on your live webcam, swipe through VirtualFit Spatial Arc, or rotate 360° in VELLUM.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-sm">
                Live Camera Try-On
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
