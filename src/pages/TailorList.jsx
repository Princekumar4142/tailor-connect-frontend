import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import { useLocationGeo } from '../context/LocationContext';
import TailorCard from '../components/TailorCard';
import LocationPickerBar from '../components/LocationPickerBar';
import { CameraIcon, MapPinIcon } from '../components/Icons';

const SERVICES = [
  'All Services',
  'Suits & Blazers',
  'Wedding Wear',
  'Women Clothing',
  'Custom Stitching',
  'Alterations',
  'Home Measurements',
  'Fabric Sourcing',
  'Corporate Orders',
];

export default function TailorList() {
  const [searchParams] = useSearchParams();
  const { coords, city: geoCity, area: geoArea, status: geoStatus, requestLocation } = useLocationGeo();
  const [tailors, setTailors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState(searchParams.get('city') || 'Nearest to Me');
  const [service, setService] = useState(searchParams.get('service') || 'All Services');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [minRating, setMinRating] = useState('0');

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (city === 'Nearest to Me' && coords?.lat && coords?.lng) {
      params.lat = coords.lat;
      params.lng = coords.lng;
      if (geoCity) params.userCity = geoCity;
    } else if (city && city !== 'All Cities' && city !== 'Nearest to Me') {
      params.city = city;
    }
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
  }, [city, service, search, minRating, coords?.lat, coords?.lng, geoCity]);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container" style={{ paddingTop: 32 }}>
        <div className="flex-between" style={{ alignItems: 'flex-end', marginBottom: 24 }}>
          <div>
            <div className="eyebrow">Artisan Directory</div>
            <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', marginTop: 4, marginBottom: 8, fontWeight: 600 }}>
              Master Tailors &amp; Studios
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, maxWidth: 620, margin: 0 }}>
              Compare verified cutters, bespoke ateliers, and alteration specialists by turnaround speed and client ratings.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setCity('Nearest to Me');
                requestLocation();
              }}
              className="btn btn-outline btn-pill btn-sm"
            >
              <MapPinIcon size={14} />
              <span>{geoStatus === 'granted' ? `Near ${geoArea || geoCity || 'Me'}` : 'Use My Location'}</span>
            </button>

            <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-pill">
              <CameraIcon size={15} />
              <span>Open 3D Try-On</span>
            </Link>
          </div>
        </div>

        <LocationPickerBar tailorsCount={tailors.length} embedded onLocationApplied={() => setCity('Nearest to Me')} />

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
            <label>City or Local Area</label>
            <input
              type="text"
              list="tc-directory-cities"
              placeholder="Nearest to Me / Bettiah / Kumarbagh..."
              value={city === 'Nearest to Me' ? '' : city}
              onChange={(e) => setCity(e.target.value || 'Nearest to Me')}
            />
            <datalist id="tc-directory-cities">
              <option value="Nearest to Me" />
              <option value="All Cities" />
              <option value="Bettiah" />
              <option value="Kumarbagh" />
              <option value="Chanpatiya" />
              <option value="Narkatiaganj" />
              <option value="Bagaha" />
              <option value="Motihari" />
              <option value="Muzaffarpur" />
              <option value="Patna" />
              <option value="Bhagalpur" />
              <option value="Ranchi" />
              <option value="New Delhi" />
              <option value="Mumbai" />
              <option value="Bengaluru" />
            </datalist>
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

          {(city !== 'Nearest to Me' || service !== 'All Services' || search || minRating !== '0') && (
            <button
              onClick={() => {
                setCity('Nearest to Me');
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
                setCity('Nearest to Me');
                setService('All Services');
                setSearch('');
                setMinRating('0');
              }}
              className="btn btn-primary btn-pill"
            >
              Show Tailors Near Me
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
