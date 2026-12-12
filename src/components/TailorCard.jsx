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
      {/* Media Box */}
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

      {/* Body */}
      <Link to={targetLink} className="olx-card-body">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            fontSize: 11.5,
            marginBottom: 5,
          }}
        >
          <span style={{ fontWeight: 600, color: '#2563EB', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {city}, {state}
          </span>
          <span className="num" style={{ fontWeight: 700, color: '#0F172A', flexShrink: 0 }}>
            <span style={{ color: '#F59E0B' }}>★</span>{' '}
            {tailor.ratingAverage ? tailor.ratingAverage.toFixed(1) : '4.8'}{' '}
            <span style={{ color: '#64748B', fontWeight: 500 }}>({tailor.ratingCount || 12})</span>
          </span>
        </div>

        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: '#0F172A',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginBottom: 4,
          }}
        >
          {name}
        </div>

        <div
          style={{
            fontSize: 12.5,
            color: '#64748B',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginBottom: 12,
          }}
        >
          {specialties} &middot; {tailor.experienceYears || 6} yrs exp
        </div>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 10,
            borderTop: '1px solid #F1F5F9',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div className="num" style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>
            From ₹{Number(price).toLocaleString('en-IN')}
          </div>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: '#2563EB' }}>
            Book &rarr;
          </span>
        </div>
      </Link>
    </div>
  );
}
