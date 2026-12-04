import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';
import { MapPinIcon, CheckIcon } from './Icons';

export default function TailorCard({ tailor }) {
  const initials = (tailor.user?.name || 'Master Tailor')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const coverGradients = [
    'linear-gradient(135deg, #0D0F14 0%, #1F2937 100%)',
    'linear-gradient(135deg, #1A1140 0%, #2A1B55 100%)',
    'linear-gradient(135deg, #111827 0%, #374151 100%)',
    'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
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
        border: '1px solid var(--border)',
        background: '#FFFFFF',
        height: '100%',
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 80,
          background: coverGradients[gradientIndex],
          position: 'relative',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <span
          className="num"
          style={{
            background: 'rgba(255, 255, 255, 0.14)',
            backdropFilter: 'blur(8px)',
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: 600,
            padding: '3px 9px',
            borderRadius: 'var(--radius-pill)',
            letterSpacing: '0.03em',
          }}
        >
          {tailor.experienceYears || 5}+ Yrs Exp
        </span>

        {tailor.isVerified && (
          <span
            style={{
              background: '#FFFFFF',
              color: 'var(--success)',
              fontSize: 11,
              fontWeight: 600,
              padding: '3px 8px',
              borderRadius: 'var(--radius-pill)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <CheckIcon size={11} />
            <span>Verified</span>
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '0 20px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: -28, marginBottom: 14 }}>
          <div
            style={{
              width: 56,
              height: 56,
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
                background: '#0D0F14',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 18,
              }}
            >
              {initials}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: 10.5, color: 'var(--ink-muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>
              Starts at
            </span>
            <div className="num" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.1 }}>
              ₹{tailor.pricing?.customStitchingStartsAt || 550}
            </div>
          </div>
        </div>

        <Link to={`/tailors/${tailor._id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontSize: 17.5, color: 'var(--ink)', marginBottom: 4, fontWeight: 600 }}>
            {tailor.user?.name || 'Master Craftsman'}
          </h3>
        </Link>
        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10 }}>
          <MapPinIcon size={13} />
          <span>{tailor.location?.city || 'Patna'}</span>
          <span>&bull;</span>
          <span className="num">{tailor.turnaroundDays || 4}d Turnaround</span>
        </div>

        <div style={{ marginBottom: 12 }}>
          <RatingStars value={tailor.ratingAverage || 4.9} count={tailor.ratingCount || 18} />
        </div>

        <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5, margin: '0 0 14px', flex: 1 }}>
          {tailor.professionalSummary
            ? tailor.professionalSummary.slice(0, 88) + (tailor.professionalSummary.length > 88 ? '…' : '')
            : 'Custom-fitted suits, shirts, bandhgalas, and alterations with doorstep fitting appointments.'}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
          {(tailor.servicesOffered?.length ? tailor.servicesOffered.slice(0, 3) : ['Bespoke Suits', 'Custom Shirts', 'Alterations']).map((s) => (
            <span key={s} className="badge">
              {s}
            </span>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 'auto' }}>
          <Link
            to={`/tailors/${tailor._id}`}
            className="btn btn-outline btn-sm btn-pill"
            style={{ width: '100%', textAlign: 'center' }}
          >
            Portfolio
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
