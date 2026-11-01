import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';

export default function TailorCard({ tailor }) {
  const initials = (tailor.user?.name || 'Master Tailor')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  // Curated atelier background gradient or sample hero
  const coverGradients = [
    'linear-gradient(135deg, #2D1A12 0%, #542718 100%)',
    'linear-gradient(135deg, #1C2738 0%, #2E4563 100%)',
    'linear-gradient(135deg, #2A241C 0%, #4D3F2D 100%)',
    'linear-gradient(135deg, #1B382B 0%, #2F5945 100%)',
  ];
  const gradientIndex = (tailor.user?.name?.length || 0) % coverGradients.length;

  return (
    <div
      className="card card-lift"
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '1.5px solid var(--border)',
        background: '#FFFFFF',
        height: '100%',
      }}
    >
      {/* Cover Header */}
      <div
        style={{
          height: 90,
          background: coverGradients[gradientIndex],
          position: 'relative',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <span
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(8px)',
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: 'var(--radius-pill)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {tailor.experienceYears || 5}+ Yrs Master
        </span>

        {tailor.isVerified && (
          <span
            style={{
              background: '#FFFFFF',
              color: 'var(--success)',
              fontSize: 11,
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: 'var(--radius-pill)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            ✓ Verified
          </span>
        )}
      </div>

      {/* Profile Info Body */}
      <div style={{ padding: '0 20px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Floating Avatar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: -32, marginBottom: 12 }}>
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: '50%',
              background: '#FFFFFF',
              padding: 3,
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--thread) 0%, var(--thread-dark) 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 20,
              }}
            >
              {initials}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: 11, color: 'var(--ink-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
              Stitching from
            </span>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--thread)', lineHeight: 1.1 }}>
              ₹{tailor.pricing?.customSuit ? Math.round(tailor.pricing.customSuit * 0.4) : 499}
            </div>
          </div>
        </div>

        {/* Tailor Title & City */}
        <Link to={`/tailors/${tailor._id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontSize: 18, color: 'var(--ink)', marginBottom: 3, fontWeight: 700 }}>
            {tailor.user?.name || 'Master Craftsman'}
          </h3>
        </Link>
        <div style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <span>📍 {tailor.location?.city || 'Patna'}</span>
          <span>&bull;</span>
          <span>⚡ 3-4 Days Turnaround</span>
        </div>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <RatingStars value={tailor.ratingAverage || 4.9} count={tailor.ratingCount || 18} />
        </div>

        {/* Bio summary */}
        <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5, margin: '0 0 14px', flex: 1 }}>
          {tailor.professionalSummary
            ? tailor.professionalSummary.slice(0, 85) + (tailor.professionalSummary.length > 85 ? '...' : '')
            : 'Specializes in custom fitting suits, shirts, bandhgalas and alterations with door-to-door trial sessions.'}
        </p>

        {/* Specialty tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
          {(tailor.servicesOffered?.length ? tailor.servicesOffered.slice(0, 3) : ['Bespoke Suit', 'Custom Shirt', 'Alteration']).map((s) => (
            <span
              key={s}
              style={{
                background: 'var(--bg-subtle)',
                color: 'var(--ink-secondary)',
                fontSize: 11.5,
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--border)',
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Card Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 'auto' }}>
          <Link
            to={`/tailors/${tailor._id}`}
            className="btn btn-outline btn-sm"
            style={{ width: '100%', textAlign: 'center', borderRadius: 'var(--radius-pill)' }}
          >
            Lookbook
          </Link>
          <Link
            to={`/tailors/${tailor._id}`}
            className="btn btn-primary btn-sm btn-pill"
            style={{ width: '100%', textAlign: 'center' }}
          >
            Book Fitting
          </Link>
        </div>
      </div>
    </div>
  );
}
