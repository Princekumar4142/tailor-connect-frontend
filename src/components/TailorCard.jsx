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
  const city = (tailor.location?.city || 'Patna').toUpperCase();
  const state = (tailor.location?.state || 'BIHAR').toUpperCase();
  const title = tailor.title || `${tailor.user?.name || 'Master Tailor'} — ${(tailor.specialties || tailor.servicesOffered || ['Custom Tailoring']).slice(0, 2).join(' & ')}`;
  const metaRight = tailor.turnaroundDays ? `${tailor.turnaroundDays} DAYS` : 'TODAY';
  const targetLink = tailor.link || `/tailors/${tailor._id}`;

  return (
    <div className={`olx-card ${(featured || tailor.isVerified) ? 'is-featured' : ''}`}>
      {/* Media Box */}
      <div className="olx-card-media">
        <Link to={targetLink} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img src={imageUrl} alt={title} loading="lazy" />
        </Link>

        <button
          type="button"
          className={`olx-heart-btn ${saved ? 'saved' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setSaved(!saved);
          }}
          aria-label="Save to wishlist"
        >
          <HeartIcon size={18} filled={saved} />
        </button>

        {(featured || tailor.isVerified) && (
          <span className="olx-featured-tag">FEATURED</span>
        )}
      </div>

      {/* Body */}
      <Link to={targetLink} className="olx-card-body">
        <div className="num" style={{ fontSize: 19, fontWeight: 700, color: '#002F34', lineHeight: 1.2, marginBottom: 4 }}>
          ₹ {Number(price).toLocaleString('en-IN')}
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
          {title}
        </div>

        <div style={{ fontSize: 12, color: '#5C7A7D', marginBottom: 12 }}>
          {tailor.ratingAverage ? `${tailor.ratingAverage.toFixed(1)}★ (${tailor.ratingCount || 12})` : 'Verified Craft'} · {tailor.experienceYears || 6} yrs exp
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
            letterSpacing: '0.02em',
          }}
        >
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '65%' }}>
            {city}, {state}
          </span>
          <span>{metaRight}</span>
        </div>
      </Link>
    </div>
  );
}
