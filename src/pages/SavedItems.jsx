import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TAILOR_ITEMS } from '../data/tailorItems';
import { getSavedSlugs, toggleSavedSlug } from '../utils/savedItems';
import { HeartIcon, CameraIcon, ScissorsIcon } from '../components/Icons';

export default function SavedItems() {
  const [slugs, setSlugs] = useState(getSavedSlugs);

  useEffect(() => {
    const sync = () => setSlugs(getSavedSlugs());
    window.addEventListener('tc-saved-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tc-saved-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const items = TAILOR_ITEMS.filter((t) => slugs.includes(t.slug));

  return (
    <div style={{ background: '#F7F9FA', minHeight: '100vh', padding: '32px 0 80px' }}>
      <div className="container">
        <div className="flex-between" style={{ marginBottom: 24, alignItems: 'flex-end' }}>
          <div>
            <div className="eyebrow">Shortlisted Outfits</div>
            <h1 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 700, color: '#002F34', marginTop: 4, marginBottom: 4 }}>
              Saved Tailoring Designs ({items.length})
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: '#5C7A7D' }}>
              Compare shortlisted styles, try them on your photo in 3D, or commission stitching with a master tailor.
            </p>
          </div>
          <Link to="/" className="btn btn-outline btn-pill btn-sm">
            Explore All Designs
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="card" style={{ padding: 52, textAlign: 'center', borderRadius: 12 }}>
            <div style={{ display: 'inline-flex', padding: 14, borderRadius: '50%', background: '#EDF3FF', color: '#3A77FF', marginBottom: 14 }}>
              <HeartIcon size={28} />
            </div>
            <h3 style={{ fontSize: 20, marginBottom: 8 }}>No saved outfits yet</h3>
            <p style={{ color: '#5C7A7D', fontSize: 14, maxWidth: 420, margin: '0 auto 20px' }}>
              Tap the heart icon on any suit, bridal blouse, sherwani, kurta, or alteration service to bookmark it here.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-primary btn-pill">Browse All Tailored Items</Link>
              <Link to="/virtual-try-on" className="btn btn-outline btn-pill">
                <CameraIcon size={15} />
                <span>Try Outfits on Photo</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid-4">
            {items.map((item) => (
              <div key={item.slug} className="olx-card">
                <div className="olx-card-media">
                  <Link to={`/item/${item.slug}`} style={{ display: 'block', width: '100%', height: '100%' }}>
                    <img src={item.images[0]} alt={item.title} loading="lazy" />
                  </Link>
                  <button
                    type="button"
                    className="olx-heart-btn saved"
                    onClick={() => toggleSavedSlug(item.slug)}
                    title="Remove from saved"
                  >
                    <HeartIcon size={18} filled />
                  </button>
                </div>

                <div className="olx-card-body">
                  <Link to={`/item/${item.slug}`} style={{ color: 'inherit' }}>
                    <div className="num" style={{ fontSize: 18, fontWeight: 700, color: '#002F34', marginBottom: 4 }}>
                      ₹ {item.startingPrice.toLocaleString('en-IN')}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#002F34', marginBottom: 6 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#5C7A7D', marginBottom: 14 }}>
                      {item.turnaroundDays} Days Turnaround &bull; {item.fabricMetersRequired}m Cloth
                    </div>
                  </Link>

                  <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                    <Link
                      to={`/virtual-try-on?garment=${item.tryOnGarmentId}`}
                      className="btn btn-outline btn-sm"
                      style={{ flex: 1, fontSize: 11.5, padding: '7px 8px' }}
                    >
                      <CameraIcon size={13} />
                      <span>Try 3D</span>
                    </Link>
                    <Link
                      to={`/item/${item.slug}`}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1, fontSize: 11.5, padding: '7px 8px' }}
                    >
                      <ScissorsIcon size={13} />
                      <span>Book</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

