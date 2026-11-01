import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import TailorCard from '../components/TailorCard';

const CITIES = ['All Cities', 'Patna', 'Bhagalpur', 'Ranchi', 'Kolkata', 'New Delhi'];
const SERVICES = ['All Services', 'Bespoke Suits', 'Custom Shirts', 'Ethnic & Sherwani', 'Bridal Couture', 'Alterations', 'Home Measurements'];

export default function TailorList() {
  const [searchParams] = useSearchParams();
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
          <div>
            <div className="eyebrow">Artisan Marketplace</div>
            <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 42px)', marginTop: 8, marginBottom: 8, fontWeight: 700 }}>
              Find Certified Master Tailors
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 16, maxWidth: 640, margin: 0 }}>
              Browse verified artisans, bespoke cutters, and alteration specialists in your city. Compare portfolios, turnaround times, and verified client testimonials.
            </p>
          </div>

          <Link to="/virtual-try-on" className="btn btn-primary btn-pill">
            🎨 Open 3D Custom Studio
          </Link>
        </div>

        {/* Filter Bar */}
        <div
          className="card"
          style={{
            padding: '20px 24px',
            marginBottom: 36,
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            alignItems: 'center',
            background: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {/* Search */}
          <div style={{ flex: 1.5, minWidth: 200 }}>
            <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Search Tailor or Garment
            </label>
            <input
              type="text"
              placeholder="e.g. Ramesh, Sherwani, Linen Suit, Blouse..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14 }}
            />
          </div>

          {/* City */}
          <div style={{ flex: 1, minWidth: 150 }}>
            <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              City
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14 }}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Service */}
          <div style={{ flex: 1, minWidth: 160 }}>
            <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Service Specialization
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14 }}
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Minimum Rating */}
          <div style={{ flex: 0.8, minWidth: 130 }}>
            <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Min Rating
            </label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14 }}
            >
              <option value="0">All Ratings</option>
              <option value="4.5">★ 4.5 &amp; above</option>
              <option value="4.0">★ 4.0 &amp; above</option>
            </select>
          </div>

          {/* Reset Filters */}
          {(city !== 'All Cities' || service !== 'All Services' || search || minRating !== '0') && (
            <div style={{ alignSelf: 'flex-end', paddingBottom: 2 }}>
              <button
                onClick={() => {
                  setCity('All Cities');
                  setService('All Services');
                  setSearch('');
                  setMinRating('0');
                }}
                className="btn btn-ghost btn-sm"
                style={{ color: 'var(--thread)', fontWeight: 700 }}
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Tailor Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>✂️</div>
            <p style={{ color: 'var(--ink-muted)', fontSize: 16 }}>Loading certified master tailors...</p>
          </div>
        ) : tailors.length === 0 ? (
          <div
            className="card"
            style={{
              textAlign: 'center',
              padding: '60px 24px',
              borderRadius: 'var(--radius-lg)',
              border: '1.5px dashed var(--border-strong)',
              background: '#FFFFFF',
            }}
          >
            <div style={{ fontSize: 42, marginBottom: 16 }}>🧵</div>
            <h3 style={{ fontSize: 20, marginBottom: 8 }}>No master tailors match your filter criteria</h3>
            <p style={{ color: 'var(--ink-muted)', maxWidth: 460, margin: '0 auto 20px' }}>
              Try broadening your city or service selection to see more artisanal partners.
            </p>
            <button
              onClick={() => {
                setCity('All Cities');
                setService('All Services');
                setSearch('');
                setMinRating('0');
              }}
              className="btn btn-primary btn-pill"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: 18, fontSize: 14, color: 'var(--ink-muted)', fontWeight: 600 }}>
              Showing {tailors.length} certified master tailors
            </div>
            <div className="grid-3">
              {tailors.map((tailor) => (
                <TailorCard key={tailor._id} tailor={tailor} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
