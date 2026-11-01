import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';

export default function TailorCard({ tailor }) {
  const initials = (tailor.user?.name || 'T C')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <Link to={`/tailors/${tailor._id}`} className="card" style={{ display: 'block', padding: 22, transition: 'transform 0.15s ease' }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'var(--navy)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 17,
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 2 }}>{tailor.user?.name}</h3>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {tailor.location?.city || 'Location not set'} · {tailor.experienceYears || 0} yrs experience
          </div>
        </div>
      </div>

      <p style={{ fontSize: 14, color: 'var(--text-muted)', minHeight: 40, marginBottom: 14 }}>
        {tailor.professionalSummary?.slice(0, 100) || 'Professional tailor on ThreadCraft.'}
        {tailor.professionalSummary?.length > 100 ? '…' : ''}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {(tailor.servicesOffered || []).slice(0, 3).map((s) => (
          <span key={s} className="badge">{s}</span>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <RatingStars value={tailor.ratingAverage} count={tailor.ratingCount} />
        {tailor.isVerified && <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>✓ Verified</span>}
      </div>
    </Link>
  );
}
