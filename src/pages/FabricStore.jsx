import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getFabrics } from '../api/endpoints';

const GARMENT_CALCULATOR_PRESETS = [
  { id: 'shirt', name: 'Formal / Casual Shirt', defaultMeters: 1.8 },
  { id: 'suit', name: 'Two-Piece Suit (Jacket + Trouser)', defaultMeters: 3.5 },
  { id: 'blazer', name: 'Single Blazer / Sports Jacket', defaultMeters: 2.0 },
  { id: 'trouser', name: 'Formal Trouser / Chinos', defaultMeters: 1.3 },
  { id: 'kurta', name: 'Kurta Pajama Set', defaultMeters: 2.5 },
  { id: 'blouse', name: 'Designer Saree Blouse', defaultMeters: 0.9 },
  { id: 'lehenga', name: 'Bridal Flared Lehenga', defaultMeters: 4.5 },
  { id: 'sherwani', name: 'Wedding Sherwani / Bandhgala', defaultMeters: 3.8 },
];

export default function FabricStore() {
  const navigate = useNavigate();
  const [fabrics, setFabrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Fabric Calculator State
  const [calcGarment, setCalcGarment] = useState(GARMENT_CALCULATOR_PRESETS[0]);
  const [calcSelectedFabric, setCalcSelectedFabric] = useState(null);
  const [customMetersInput, setCustomMetersInput] = useState('');

  useEffect(() => {
    getFabrics({ category: selectedCategory, search: searchQuery })
      .then((res) => {
        setFabrics(res.data.fabrics || []);
        if (res.data.fabrics?.length && !calcSelectedFabric) {
          setCalcSelectedFabric(res.data.fabrics[0]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedCategory, searchQuery]);

  const activeMeters = customMetersInput ? Number(customMetersInput) : calcGarment.defaultMeters;
  const activeRate = calcSelectedFabric ? calcSelectedFabric.pricePerMeter : 600;
  const estimatedFabricPrice = Math.round(activeMeters * activeRate);

  const handleOrderWithFabric = (fabricItem) => {
    sessionStorage.setItem('tc_selected_fabric', JSON.stringify({
      id: fabricItem._id,
      name: fabricItem.name,
      pricePerMeter: fabricItem.pricePerMeter,
      meters: calcGarment.defaultMeters,
      totalPrice: Math.round(calcGarment.defaultMeters * fabricItem.pricePerMeter),
      garment: calcGarment.name,
    }));
    navigate('/tailors');
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
          <div style={{ maxWidth: 640 }}>
            <div className="eyebrow">Slides 3, 6 &bull; Fabric Sourcing Marketplace</div>
            <h1 style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', marginTop: 8, marginBottom: 10 }}>
              Pure Fabric Sourcing Catalog
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.6 }}>
              Don't have unstitched cloth on hand? Source authentic Bhagalpuri Tussar Silks, imported Italian Merino Wool, Irish Linens, and Giza Egyptian Cottons delivered directly to your chosen master tailor.
            </p>
          </div>

          <div
            className="card"
            style={{
              padding: '16px 20px',
              background: 'var(--brass-light)',
              border: '1.5px solid var(--brass-border)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{ fontSize: 32 }}>🧶</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brass-dark)' }}>PURE SOURCING GUARANTEE</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)' }}>100% Certified Mills</div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Free meter calculator &amp; direct delivery</div>
            </div>
          </div>
        </div>

        {/* INTERACTIVE FABRIC METER CALCULATOR WIDGET */}
        <div
          className="card"
          style={{
            padding: 28,
            marginBottom: 40,
            border: '2px solid var(--border-strong)',
            background: '#FFFFFF',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 24 }}>📐</span>
            <div>
              <h2 style={{ fontSize: 20 }}>Smart Fabric Meter Calculator</h2>
              <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                Calculate exact fabric yardage required based on garment pattern and body requirements.
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.2fr 1fr', gap: 20, alignItems: 'center' }}>
            <div className="field" style={{ margin: 0 }}>
              <label>1. Select Garment Pattern</label>
              <select
                value={calcGarment.id}
                onChange={(e) => {
                  const preset = GARMENT_CALCULATOR_PRESETS.find((p) => p.id === e.target.value);
                  setCalcGarment(preset);
                  setCustomMetersInput('');
                }}
              >
                {GARMENT_CALCULATOR_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (~{p.defaultMeters}m)
                  </option>
                ))}
              </select>
            </div>

            <div className="field" style={{ margin: 0 }}>
              <label>2. Chosen Fabric Material</label>
              <select
                value={calcSelectedFabric?._id || ''}
                onChange={(e) => {
                  const f = fabrics.find((x) => x._id === e.target.value);
                  setCalcSelectedFabric(f);
                }}
              >
                {fabrics.map((f) => (
                  <option key={f._id} value={f._id}>
                    {f.name} (₹{f.pricePerMeter}/m)
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                background: 'var(--bg)',
                padding: '12px 18px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                textAlign: 'right',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                Required: {activeMeters} meters
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--thread)' }}>
                ₹{estimatedFabricPrice}
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                ₹{activeRate}/meter &bull; Width: 58"
              </div>
            </div>
          </div>
        </div>

        {/* FILTERS & SEARCH */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 14 }}>
          {/* Category tabs */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['All', 'Silk', 'Wool', 'Linen', 'Cotton', 'Brocade'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <input
            type="text"
            placeholder="Search weaves, fabrics (e.g. Tussar, Oxford)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '8px 14px',
              borderRadius: 6,
              border: '1.5px solid var(--border)',
              width: 260,
              fontSize: 13.5,
              background: '#FFFFFF',
            }}
          />
        </div>

        {/* FABRIC CARDS GRID */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' }}>
            Loading fabric collection...
          </div>
        ) : (
          <div className="grid-3">
            {fabrics.map((fabric) => (
              <div
                key={fabric._id}
                className="card card-lift"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  border: '1.5px solid var(--border)',
                }}
              >
                <div style={{ height: 180, overflow: 'hidden', background: '#F0EBE1', position: 'relative' }}>
                  <img
                    src={fabric.imageUrl || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80'}
                    alt={fabric.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    className="tape-badge"
                    style={{ position: 'absolute', top: 12, left: 12, background: '#FFFFFF' }}
                  >
                    {fabric.category}
                  </span>
                </div>

                <div style={{ padding: 22, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <h3 style={{ fontSize: 18, color: 'var(--ink)' }}>{fabric.name}</h3>
                  </div>

                  <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 12 }}>
                    📍 Origin: {fabric.origin} &bull; {fabric.gsm} GSM &bull; Width: {fabric.widthInches}"
                  </div>

                  <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.5, flex: 1, marginBottom: 16 }}>
                    {fabric.description}
                  </p>

                  {/* Colors */}
                  {fabric.colors?.length > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Available shades:</span>
                      {fabric.colors.map((c, i) => (
                        <span
                          key={i}
                          title={c.name}
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            backgroundColor: c.hex,
                            border: '1px solid rgba(0,0,0,0.2)',
                            display: 'inline-block',
                          }}
                        />
                      ))}
                    </div>
                  )}

                  <div style={{ paddingTop: 14, borderTop: '1px dashed var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: 11, color: 'var(--ink-muted)', display: 'block' }}>Rate per meter</span>
                      <strong style={{ fontSize: 20, color: 'var(--thread)' }}>₹{fabric.pricePerMeter}</strong>
                    </div>

                    <button
                      onClick={() => handleOrderWithFabric(fabric)}
                      className="btn btn-primary btn-sm"
                    >
                      Use with Tailor ✂️
                    </button>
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
