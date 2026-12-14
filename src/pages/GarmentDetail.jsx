import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getTailorItemBySlug, TAILOR_ITEMS } from '../data/tailorItems';
import { getTailors } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { CameraIcon, CheckIcon, ScissorsIcon, RulerIcon, MapPinIcon, HeartIcon } from '../components/Icons';
import { isItemSaved, toggleSavedSlug } from '../utils/savedItems';

export default function GarmentDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const item = getTailorItemBySlug(slug);

  const [activePhoto, setActivePhoto] = useState(0);
  const [includeFabric, setIncludeFabric] = useState(false);
  const [selectedLapel, setSelectedLapel] = useState('');
  const [tailors, setTailors] = useState([]);
  const [selectedTailorId, setSelectedTailorId] = useState('');
  const [loadingTailors, setLoadingTailors] = useState(true);
  const [saved, setSaved] = useState(() => isItemSaved(slug));

  useEffect(() => {
    window.scrollTo(0, 0);
    setActivePhoto(0);
    setSaved(isItemSaved(slug));
    if (item) {
      setSelectedLapel(item.customizationOptions?.[0] || '');
      setLoadingTailors(true);
      getTailors()
        .then((res) => {
          const all = res.data.tailors || [];
          const matching = all.filter((t) =>
            (t.servicesOffered || []).some((s) =>
              s.toLowerCase().includes((item.serviceMatch || '').toLowerCase())
            )
          );
          const list = matching.length > 0 ? matching : all;
          setTailors(list);
          if (list.length > 0) setSelectedTailorId(list[0]._id);
          setLoadingTailors(false);
        })
        .catch(() => setLoadingTailors(false));
    }
  }, [slug]);

  if (!item) {
    return (
      <div className="container section" style={{ textAlign: 'center', padding: '72px 16px' }}>
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>Garment Item Not Found</h2>
        <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
          The requested tailoring item could not be found in our catalog.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const activePrice = includeFabric ? item.withFabricPrice : item.startingPrice;

  const handleBookTailor = () => {
    if (item.category === 'Alterations & Uniforms' && item.slug.includes('alterations')) {
      navigate('/alterations');
      return;
    }
    if (item.slug.includes('corporate')) {
      navigate('/corporate');
      return;
    }
    sessionStorage.setItem(
      'tc_selected_garment_item',
      JSON.stringify({
        slug: item.slug,
        title: item.title,
        includeFabric,
        price: activePrice,
        fabricMetersRequired: item.fabricMetersRequired,
        selectedOption: selectedLapel,
        recommendedFabric: item.recommendedFabrics?.[0] || '',
      })
    );
    const dest = selectedTailorId
      ? `/order/new/${selectedTailorId}?item=${item.slug}`
      : `/tailors?service=${encodeURIComponent(item.serviceMatch)}`;

    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(dest)}`);
      return;
    }
    if (user.role !== 'customer') {
      alert('Please sign in with a Customer account to place tailoring bookings.');
      return;
    }
    navigate(dest);
  };

  return (
    <div style={{ background: '#F7F9FA', minHeight: '100vh', padding: '24px 0 64px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ fontSize: 12.5, color: '#5C7A7D', marginBottom: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: '#3A77FF', fontWeight: 600 }}>Home</Link>
          <span>/</span>
          <Link to={`/tailors?service=${encodeURIComponent(item.serviceMatch)}`} style={{ color: '#5C7A7D' }}>
            {item.category}
          </Link>
          <span>/</span>
          <span style={{ color: '#002F34', fontWeight: 600 }}>{item.title}</span>
        </div>

        <div className="profile-grid">
          {/* LEFT COLUMN: Gallery + Complete Specifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Gallery */}
            <div className="card" style={{ overflow: 'hidden', background: '#FFFFFF' }}>
              <div style={{ position: 'relative', height: 'clamp(280px, 44vw, 440px)', background: '#0F172A' }}>
                <img
                  src={item.images[activePhoto] || item.images[0]}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {item.featured && (
                  <span className="olx-featured-tag" style={{ top: 14, left: 14, bottom: 'auto' }}>
                    FEATURED
                  </span>
                )}
              </div>

              {item.images.length > 1 && (
                <div style={{ display: 'flex', gap: 10, padding: 12, background: '#FFFFFF', borderTop: '1px solid var(--border)', overflowX: 'auto' }}>
                  {item.images.map((imgUrl, idx) => (
                    <button
                      key={imgUrl + idx}
                      type="button"
                      onClick={() => setActivePhoto(idx)}
                      style={{
                        width: 72,
                        height: 56,
                        borderRadius: 4,
                        overflow: 'hidden',
                        border: idx === activePhoto ? '2px solid #3A77FF' : '1px solid var(--border)',
                        padding: 0,
                        flexShrink: 0,
                      }}
                    >
                      <img src={imgUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications Table */}
            <div className="card" style={{ padding: 24, background: '#FFFFFF' }}>
              <h2 style={{ fontSize: 19, color: '#002F34', marginBottom: 16 }}>
                Tailoring Details &amp; Specifications
              </h2>

              <div className="form-grid-2" style={{ gap: '12px 24px', marginBottom: 20, fontSize: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #EEF2F5' }}>
                  <span style={{ color: '#5C7A7D' }}>Category</span>
                  <strong style={{ color: '#002F34' }}>{item.category}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #EEF2F5' }}>
                  <span style={{ color: '#5C7A7D' }}>Cloth Required</span>
                  <strong className="num" style={{ color: '#002F34' }}>
                    {item.fabricMetersRequired > 0 ? `${item.fabricMetersRequired} meters` : 'Own Garment'}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #EEF2F5' }}>
                  <span style={{ color: '#5C7A7D' }}>Turnaround Time</span>
                  <strong className="num" style={{ color: '#002F34' }}>{item.turnaroundDays} Days</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #EEF2F5' }}>
                  <span style={{ color: '#5C7A7D' }}>Trial Fitting</span>
                  <strong style={{ color: '#16794F' }}>Included (Doorstep / Studio)</strong>
                </div>
              </div>

              <h3 style={{ fontSize: 15, color: '#002F34', marginBottom: 10 }}>
                About This Garment
              </h3>
              <p style={{ fontSize: 14.5, color: '#2B4B4E', lineHeight: 1.65, marginBottom: 20 }}>
                {item.longDesc}
              </p>

              {/* Customization Options */}
              <h3 style={{ fontSize: 15, color: '#002F34', marginBottom: 10 }}>
                Customization Options Included
              </h3>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
                {item.customizationOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedLapel(opt)}
                    className="olx-chip"
                    style={{
                      background: selectedLapel === opt ? '#EDF3FF' : '#FFFFFF',
                      borderColor: selectedLapel === opt ? '#3A77FF' : '#D8DFE6',
                      color: selectedLapel === opt ? '#285CE0' : '#002F34',
                      fontWeight: selectedLapel === opt ? 600 : 500,
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {/* Measurements & Recommended Fabrics */}
              <div className="grid-2" style={{ gap: 18 }}>
                <div style={{ background: '#F7F9FA', padding: 16, borderRadius: 6, border: '1px solid #E5EAEE' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#002F34', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <RulerIcon size={14} />
                    <span>Measurements Recorded</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#2B4B4E', lineHeight: 1.6 }}>
                    {item.measurementsNeeded.join(' • ')}
                  </div>
                </div>

                <div style={{ background: '#F7F9FA', padding: 16, borderRadius: 6, border: '1px solid #E5EAEE' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#002F34', textTransform: 'uppercase', marginBottom: 8 }}>
                    Recommended Mill Fabrics
                  </div>
                  <div style={{ fontSize: 13, color: '#2B4B4E', lineHeight: 1.6 }}>
                    {item.recommendedFabrics.join(' • ')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Price, 3D Camera Try-On, Tailor Picker & Book CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card" style={{ padding: 22, background: '#FFFFFF' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#3A77FF', textTransform: 'uppercase' }}>
                  {item.category}
                </span>
                <span className="num" style={{ fontSize: 11.5, color: '#5C7A7D' }}>
                  {item.location}
                </span>
              </div>

              <div className="flex-between" style={{ marginBottom: 6 }}>
                <div className="num" style={{ fontSize: 30, fontWeight: 800, color: '#002F34', lineHeight: 1.15 }}>
                  ₹ {activePrice.toLocaleString('en-IN')}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = toggleSavedSlug(item.slug);
                    setSaved(next.includes(item.slug));
                  }}
                  className="btn btn-outline btn-sm btn-pill"
                  style={{ borderColor: saved ? '#E11D48' : '#D8DFE6', color: saved ? '#E11D48' : '#002F34' }}
                >
                  <HeartIcon size={15} filled={saved} />
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <h1 style={{ fontSize: 18, fontWeight: 600, color: '#002F34', marginBottom: 14 }}>
                {item.title}
              </h1>

              {/* Stitching Only vs With Mill Fabric Switcher */}
              {item.fabricMetersRequired > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
                  <button
                    type="button"
                    onClick={() => setIncludeFabric(false)}
                    style={{
                      padding: '10px',
                      borderRadius: 6,
                      border: !includeFabric ? '2px solid #3A77FF' : '1px solid #D8DFE6',
                      background: !includeFabric ? '#EDF3FF' : '#FFFFFF',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D' }}>STITCHING ONLY</div>
                    <div className="num" style={{ fontSize: 15, fontWeight: 700, color: '#002F34' }}>
                      ₹{item.startingPrice.toLocaleString('en-IN')}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeFabric(true)}
                    style={{
                      padding: '10px',
                      borderRadius: 6,
                      border: includeFabric ? '2px solid #3A77FF' : '1px solid #D8DFE6',
                      background: includeFabric ? '#EDF3FF' : '#FFFFFF',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D' }}>WITH MILL FABRIC</div>
                    <div className="num" style={{ fontSize: 15, fontWeight: 700, color: '#002F34' }}>
                      ₹{item.withFabricPrice.toLocaleString('en-IN')}
                    </div>
                  </button>
                </div>
              )}

              {/* Primary Action 1: REAL 3D Camera Try-On */}
              <Link
                to={`/virtual-try-on?mode=camera&garment=${item.tryOnGarmentId}`}
                className="btn btn-primary"
                style={{ width: '100%', marginBottom: 10, padding: '13px 18px', fontSize: 14.5 }}
              >
                <CameraIcon size={17} />
                <span>Try This on Yourself in 3D Camera</span>
              </Link>

              {/* Master Tailor Selection */}
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #E5EAEE' }}>
                <label style={{ fontSize: 11.5, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                  Select Verified Master Tailor
                </label>

                {loadingTailors ? (
                  <div style={{ fontSize: 13, color: '#5C7A7D', marginBottom: 12 }}>Loading tailors…</div>
                ) : tailors.length > 0 ? (
                  <select
                    value={selectedTailorId}
                    onChange={(e) => setSelectedTailorId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 6,
                      border: '1px solid #C6D0D8',
                      fontSize: 13.5,
                      color: '#002F34',
                      marginBottom: 14,
                    }}
                  >
                    {tailors.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.user?.name} ({t.location?.city || 'Patna'}) — {t.ratingAverage?.toFixed(1) || '4.8'}★ · {t.turnaroundDays || 4}d
                      </option>
                    ))}
                  </select>
                ) : (
                  <div style={{ fontSize: 13, color: '#5C7A7D', marginBottom: 12 }}>
                    Verified city tailors available at checkout.
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleBookTailor}
                  className="btn btn-secondary"
                  style={{ width: '100%', padding: '13px 18px', fontSize: 14.5 }}
                >
                  <ScissorsIcon size={16} />
                  <span>Book Fitting &amp; Order Now</span>
                </button>
              </div>
            </div>

            {/* Tailor Guarantee Card */}
            <div className="card" style={{ padding: 20, background: '#FFFFFF' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#002F34', marginBottom: 12 }}>
                TailorConnect Fit Assurance
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: '#2B4B4E' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#16794F', display: 'flex' }}><CheckIcon size={14} /></span>
                  <span>Doorstep master tailor measurement option</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#16794F', display: 'flex' }}><CheckIcon size={14} /></span>
                  <span>100% free alteration if fit isn't exact</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#16794F', display: 'flex' }}><CheckIcon size={14} /></span>
                  <span>Live order stage tracking &amp; dispute protection</span>
                </div>
              </div>
            </div>

            {/* Selected Tailor Mini Card */}
            {selectedTailorId && tailors.find((t) => t._id === selectedTailorId) && (() => {
              const t = tailors.find((x) => x._id === selectedTailorId);
              return (
                <div className="card" style={{ padding: 18, background: '#FFFFFF' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <strong style={{ fontSize: 15, color: '#002F34' }}>{t.user?.name}</strong>
                    <Link to={`/tailors/${t._id}`} style={{ fontSize: 12.5, fontWeight: 600, color: '#3A77FF' }}>
                      View Profile &rsaquo;
                    </Link>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#5C7A7D', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                    <MapPinIcon size={13} />
                    <span>{t.workshopAddress || `${t.location?.city}, ${t.location?.state}`}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#2B4B4E' }}>
                    {t.professionalSummary?.slice(0, 100)}…
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Related Tailored Items */}
        <div style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: '#002F34', marginBottom: 18 }}>
            Related tailored items
          </h2>
          <div className="grid-4">
            {TAILOR_ITEMS.filter((x) => x.slug !== item.slug).slice(0, 4).map((rel) => (
              <Link key={rel.slug} to={`/item/${rel.slug}`} className="olx-card">
                <div className="olx-card-media">
                  <img src={rel.images[0]} alt={rel.title} loading="lazy" />
                  {rel.featured && <span className="olx-featured-tag">FEATURED</span>}
                </div>
                <div className="olx-card-body">
                  <div className="num" style={{ fontSize: 18, fontWeight: 700, color: '#002F34', marginBottom: 3 }}>
                    ₹ {rel.startingPrice.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 13.5, color: '#2B4B4E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 6 }}>
                    {rel.title}
                  </div>
                  <div style={{ fontSize: 11, color: '#5C7A7D', textTransform: 'uppercase' }}>
                    {rel.location}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

