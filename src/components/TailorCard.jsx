import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from './Icons';

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80',
];

export default function TailorCard({ tailor, featured = false }) {
  const [saved, setSaved] = useState(false);

  const imageUrl =
    tailor.portfolioImages?.[0]?.imageUrl ||
    tailor.imageUrl ||
    FALLBACK_IMAGES[(tailor.user?.name?.length || 0) % FALLBACK_IMAGES.length];

  const price = tailor.pricing?.customStitchingStartsAt || tailor.price || 650;
  const city = tailor.location?.city || 'Patna';
  const state = tailor.location?.state || 'Bihar';
  const name = tailor.user?.name || 'Master Tailor';
  const specialties = (tailor.specialties || tailor.servicesOffered || ['Custom Tailoring']).slice(0, 2).join(' · ');
  const targetLink = tailor.link || `/tailors/${tailor._id}`;

  return (
    <div className="olx-card">
      <div className="olx-card-media">
        <Link to={targetLink} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img src={imageUrl} alt={name} loading="lazy" />
        </Link>

        <button
          type="button"
          className={`olx-heart-btn ${saved ? 'saved' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setSaved(!saved);
          }}
          aria-label="Save tailor"
        >
          <HeartIcon size={17} filled={saved} />
        </button>

        {(featured || tailor.isVerified) && (
          <span className="olx-featured-tag">Verified Master</span>
        )}
      </div>

      <Link to={targetLink} className="olx-card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, marginBottom: 4 }}>
          <span style={{ color: '#5B2E8A', fontWeight: 600 }}>{city}, {state}</span>
          <span className="num" style={{ fontWeight: 600, color: '#3A1E58' }}>
            ★ {tailor.ratingAverage ? tailor.ratingAverage.toFixed(1) : '4.8'} ({tailor.ratingCount || 12})
          </span>
        </div>

        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#141726', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {name}
        </h3>

        <p style={{ margin: '0 0 12px', fontSize: 12, color: '#4B566B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {specialties} &middot; {tailor.experienceYears || 6} yrs exp
        </p>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid #F3F5F9' }}>
          <span className="num" style={{ fontSize: 14, fontWeight: 700, color: '#3A1E58' }}>
            From ₹{Number(price).toLocaleString('en-IN')}
          </span>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: '#5B2E8A' }}>
            Book Tailor &rsaquo;
          </span>
        </div>
      </Link>
    </div>
  );
}
