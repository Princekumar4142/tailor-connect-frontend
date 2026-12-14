import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, MapPinIcon } from './Icons';

const FALLBACK_IMAGES = [
  '/images/catalog/suit.jpg',
  '/images/catalog/blouse.jpg',
  '/images/catalog/sherwani.jpg',
  '/images/catalog/kurta-dhoti.jpg',
];

export default function TailorCard({ tailor, featured = false }) {
  const [saved, setSaved] = useState(false);

  const portfolio = Array.isArray(tailor.portfolio) ? tailor.portfolio : [];
  const imageUrl =
    portfolio[0]?.imageUrl ||
    tailor.portfolioImages?.[0] ||
    tailor.imageUrl ||
    FALLBACK_IMAGES[(tailor.user?.name?.length || 0) % FALLBACK_IMAGES.length];

  const price = tailor.pricing?.customStitchingStartsAt || tailor.price || 650;
  const area = tailor.location?.displayArea || tailor.location?.area;
  const city = tailor.location?.city || 'Patna';
  const locText = area && area.toLowerCase() !== city.toLowerCase() ? `${area}, ${city}` : city;
  const name = tailor.user?.name || 'Master Tailor';
  const specialties = (tailor.specialties || tailor.servicesOffered || ['Custom Tailoring']).slice(0, 2).join(' · ');
  const targetLink = tailor.link || `/tailors/${tailor._id}`;
  const hasDistance = typeof tailor.distanceKm === 'number' && !Number.isNaN(tailor.distanceKm);

  return (
    <div className="olx-card">
      <div className="olx-card-media">
        <Link to={targetLink} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img src={imageUrl} alt={`${name} tailoring work`} loading="lazy" />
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

        {hasDistance && (
          <span
            className="num"
            style={{
              position: 'absolute',
              bottom: 10,
              left: 10,
              background: 'rgba(20, 14, 34, 0.86)',
              color: '#FFFFFF',
              padding: '4px 10px',
              borderRadius: 9999,
              fontSize: 11,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              backdropFilter: 'blur(6px)',
            }}
          >
            <MapPinIcon size={12} />
            <span>{tailor.distanceKm} km away</span>
          </span>
        )}
      </div>

      <Link to={targetLink} className="olx-card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, fontSize: 11.5, marginBottom: 4 }}>
          <span style={{ color: '#DC2626', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {tailor.nearbyHubLabel ? `${tailor.nearbyHubLabel}` : locText}
          </span>
          <span className="num" style={{ fontWeight: 700, color: '#991B1B', flexShrink: 0 }}>
            ★ {tailor.ratingAverage ? tailor.ratingAverage.toFixed(1) : '4.8'} ({tailor.ratingCount || 12})
          </span>
        </div>

        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#141726', marginBottom: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {name}
        </h3>

        <p style={{ margin: '0 0 10px', fontSize: 12, color: '#4B566B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {specialties} &middot; {tailor.experienceYears || 6} yrs exp
        </p>

        {/* Stitched Work Portfolio Mini-Strip */}
        {portfolio.length > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 8px',
              borderRadius: 8,
              background: '#FAF8F4',
              border: '1px solid #FDE2E2',
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
              {portfolio.slice(0, 3).map((work, i) => (
                <img
                  key={i}
                  src={work.imageUrl}
                  alt={work.title}
                  loading="lazy"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 5,
                    objectFit: 'cover',
                    objectPosition: 'top',
                    border: '1px solid #FECACA',
                  }}
                />
              ))}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#991B1B' }}>
                {portfolio.length} Stitched Works
              </div>
              <div style={{ fontSize: 10, color: '#61636D', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {portfolio[0]?.title}
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid #F3F5F9' }}>
          <span className="num" style={{ fontSize: 14, fontWeight: 700, color: '#991B1B' }}>
            From ₹{Number(price).toLocaleString('en-IN')}
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#DC2626' }}>
            Profile &amp; Work &rsaquo;
          </span>
        </div>
      </Link>
    </div>
  );
}
