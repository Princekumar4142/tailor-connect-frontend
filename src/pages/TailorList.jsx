import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import TailorCard from '../components/TailorCard';
import { CameraIcon } from '../components/Icons';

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
        <div className="flex-between" style={{ alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <div className="eyebrow">Artisan Directory</div>
            <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', marginTop: 4, marginBottom: 8, fontWeight: 600 }}>
              Master Tailors &amp; Studios
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, maxWidth: 620, margin: 0 }}>
              Compare verified cutters, bespoke ateliers, and alteration specialists by turnaround speed and client ratings.
            </p>
          </div>

          <Link to="/virtual-try-on" className="btn btn-primary btn-pill">
            <CameraIcon size={15} />
            <span>Open 3D Try-On</span>
          </Link>
        </div>

        {/* Filter Bar */}
        <div
          className="card filter-bar"
          style={{
            padding: '20px 24px',
            marginBottom: 32,
            background: '#FFFFFF',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div className="field" style={{ margin: 0, flex: 1.5, minWidth: 200 }}>
            <label>Search Tailor or Garment</label>
            <input
              type="text"
              placeholder="e.g. Ramesh, Sherwani, Linen Suit, Blouse…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="field" style={{ margin: 0 }}>
            <label>City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="field" style={{ margin: 0 }}>
            <label>Specialization</label>
            <select value={service} onChange={(e) => setService(e.target.value)}>
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="field" style={{ margin: 0, flex: 0.8 }}>
            <label>Min Rating</label>
            <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
              <option value="0">All Ratings</option>
              <option value="4.5">4.5★ &amp; above</option>
              <option value="4.0">4.0★ &amp; above</option>
            </select>
          </div>

          {(city !== 'All Cities' || service !== 'All Services' || search || minRating !== '0') && (
            <button
              onClick={() => {
                setCity('All Cities');
                setService('All Services');
                setSearch('');
                setMinRating('0');
              }}
              className="btn btn-ghost btn-sm"
              style={{ flex: 'none', minWidth: 'auto', fontWeight: 600 }}
            >
              Reset
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--ink-muted)' }}>
            Loading certified master tailors…
          </div>
        ) : tailors.length === 0 ? (
          <div
            className="card"
            style={{
              textAlign: 'center',
              padding: '56px 24px',
              borderRadius: 'var(--radius-lg)',
              background: '#FFFFFF',
            }}
          >
            <h3 style={{ fontSize: 19, marginBottom: 8 }}>No master tailors match these filters</h3>
            <p style={{ color: 'var(--ink-muted)', maxWidth: 440, margin: '0 auto 20px', fontSize: 14 }}>
              Broaden your city or specialization filter to explore all verified tailors.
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
              Clear Filters
            </button>
          </div>
        ) : (
          <div>
            <div className="num" style={{ marginBottom: 16, fontSize: 13.5, color: 'var(--ink-muted)', fontWeight: 500 }}>
              Showing {tailors.length} verified master tailors
            </div>
            <div className="grid-4">
              {tailors.map((tailor, idx) => (
                <TailorCard key={tailor._id} tailor={tailor} featured={idx < 2} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
