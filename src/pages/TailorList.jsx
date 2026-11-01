import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getTailors } from '../api/endpoints';

const CITIES = ['All Cities', 'Bhagalpur', 'Patna', 'Ranchi', 'Delhi'];
const SERVICES = ['All Services', 'Custom Stitching', 'Suits & Blazers', 'Women Clothing', 'Alterations', 'Fabric Sourcing', 'Home Measurements'];

export default function TailorList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tailors, setTailors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState(searchParams.get('city') || 'All Cities');
  const [service, setService] = useState(searchParams.get('service') || 'All Services');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [minRating, setMinRating] = useState('0');

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (city && city !== 'All Cities') params.city = city;
    if (service && service !== 'All Services') params.service = service;
    if (search) params.search = search;
    if (minRating !== '0') params.minRating = minRating;

    getTailors(params)
      .then((res) => {
        setTailors(res.data.tailors || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [city, service, search, minRating]);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
          <div>
            <div className="eyebrow">Slide 9 &bull; Tailor Directory</div>
            <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', marginTop: 8, marginBottom: 8 }}>
              Find Certified Master Tailors
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 16, maxWidth: 640 }}>
              Browse verified artisans, bespoke cutters, and alteration specialists in your city. Compare portfolios, turnaround times, and verified customer testimonials.
            </p>
          </div>

          <Link to="/virtual-try-on" className="btn btn-primary">
            ✨ Launch Virtual Try-On
          </Link>
        </div>

        {/* Filter Bar */}
        <div
          className="card"
          style={{
            padding: '18px 24px',
            marginBottom: 36,
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            alignItems: 'center',
            background: '#FFFFFF',
            border: '1.5px solid var(--border)',
          }}
        >
          {/* Search */}
          <div style={{ flex: 1.5, minWidth: 200 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
              Search Tailor or Skill
            </label>
            <input
              type="text"
              placeholder="e.g. Ramesh, Sherwani, Blouse, Canvas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid var(--border)', fontSize: 14 }}
            />
          </div>

          {/* City */}
          <div style={{ flex: 1, minWidth: 150 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
              City
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--border)', fontSize: 14 }}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Service */}
          <div style={{ flex: 1, minWidth: 170 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
              Specialty Service
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--border)', fontSize: 14 }}
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div style={{ minWidth: 130 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
              Minimum Rating
            </label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--border)', fontSize: 14 }}
            >
              <option value="0">All Ratings</option>
              <option value="4.5">★ 4.5 &amp; up</option>
              <option value="4.8">★ 4.8 &amp; up</option>
            </select>
          </div>
        </div>

        {/* Results Counter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
            Showing <strong>{tailors.length}</strong> master tailors available
          </span>
          <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>
            ✓ Platform Mediated Delivery Guarantee
          </span>
        </div>

        {/* Tailors Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' }}>
            Loading tailors...
          </div>
        ) : tailors.length === 0 ? (
          <div className="card" style={{ padding: 48, textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🧵</div>
            <h3 style={{ fontSize: 20, marginBottom: 8 }}>No tailors found matching your criteria</h3>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
              Try clearing your filters or selecting "All Cities".
            </p>
            <button
              onClick={() => {
                setCity('All Cities');
                setService('All Services');
                setSearch('');
                setMinRating('0');
              }}
              className="btn btn-outline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid-3">
            {tailors.map((tailor) => (
              <div
                key={tailor._id}
                className="card card-lift"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 24,
                  border: '1.5px solid var(--border)',
                }}
              >
                {/* Tailor Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <h3 style={{ fontSize: 19, color: 'var(--ink)' }}>{tailor.user?.name}</h3>
                      {tailor.isVerified && (
                        <span title="Verified Tailor" style={{ color: 'var(--success)', fontSize: 16 }}>✓</span>
                      )}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 2 }}>
                      📍 {tailor.location?.city || 'Bhagalpur'}, {tailor.location?.state || 'Bihar'}
                    </div>
                  </div>

                  <span className="tape-badge">
                    ★ {tailor.ratingAverage?.toFixed(1) || '4.8'} ({tailor.ratingCount || 0})
                  </span>
                </div>

                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5, flex: 1, marginBottom: 16 }}>
                  {tailor.professionalSummary?.slice(0, 115)}...
                </p>

                {/* Specialties tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {tailor.specialties?.slice(0, 3).map((spec) => (
                    <span key={spec} className="badge" style={{ fontSize: 11.5 }}>
                      {spec}
                    </span>
                  ))}
                  {tailor.atHomeVisitAvailable && (
                    <span className="badge" style={{ background: '#FEF9EB', color: '#B45309', fontSize: 11 }}>
                      🏡 Home Visit
                    </span>
                  )}
                </div>

                {/* Rates & CTA */}
                <div
                  style={{
                    paddingTop: 16,
                    borderTop: '1px dashed var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', display: 'block' }}>Stitching starts</span>
                    <strong style={{ fontSize: 18, color: 'var(--thread)' }}>
                      ₹{tailor.pricing?.customStitchingStartsAt || 550}
                    </strong>
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link to={`/tailors/${tailor._id}`} className="btn btn-outline btn-sm">
                      View Profile
                    </Link>
                    <Link to={`/order/new/${tailor._id}`} className="btn btn-primary btn-sm">
                      Hire Now ✂️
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
