import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getTailors, getFabrics } from '../api/endpoints';

const GARMENT_TYPES = [
  { id: 'suit', name: 'Two-Piece Bespoke Suit', defaultLapel: 'Peak Lapel', meters: 3.5, baseStitch: 2200 },
  { id: 'bandhgala', name: 'Royal Bandhgala / Jodhpuri', defaultLapel: 'Mandarin Collar', meters: 2.8, baseStitch: 1800 },
  { id: 'blouse', name: 'Designer Saree Blouse', defaultLapel: 'Sweetheart Neck', meters: 1.0, baseStitch: 750 },
  { id: 'kurta', name: 'Artisanal Silk Kurta & Pajama', defaultLapel: 'Mandarin Band', meters: 2.5, baseStitch: 650 },
  { id: 'shirt', name: 'Formal Tailored Shirt', defaultLapel: 'Spread Collar', meters: 1.8, baseStitch: 450 },
];

const FABRICS = [
  { id: 'wool', name: 'Italian 120s Superfine Merino Wool', category: 'Wool', color: '#1B2A4A', hexName: 'Midnight Navy', pricePerMeter: 1450 },
  { id: 'silk', name: 'Bhagalpuri Pure Tussar Silk', category: 'Silk', color: '#C8963E', hexName: 'Raw Honey Gold', pricePerMeter: 850 },
  { id: 'linen', name: 'Irish Pure Pre-Washed Linen', category: 'Linen', color: '#D9CBBA', hexName: 'Oatmeal Natural', pricePerMeter: 720 },
  { id: 'cotton', name: 'Egyptian Giza Long-Staple Cotton', category: 'Cotton', color: '#88AEC4', hexName: 'Sky Oxford Blue', pricePerMeter: 480 },
  { id: 'brocade', name: 'Banarasi Heritage Zari Brocade', category: 'Brocade', color: '#8B1E2B', hexName: 'Ruby Wine', pricePerMeter: 1200 },
  { id: 'emerald-silk', name: 'Raw Silk Emerald Velvet', category: 'Silk', color: '#1A4A38', hexName: 'Emerald Jade', pricePerMeter: 950 },
];

const LAPEL_STYLES = {
  suit: ['Peak Lapel', 'Notch Lapel', 'Shawl Lapel'],
  bandhgala: ['Mandarin Collar', 'High Military Band', 'Angrakha Asymmetric'],
  blouse: ['Sweetheart Neck', 'Boat Neck', 'Deep V Neck', 'High Collar'],
  kurta: ['Mandarin Band', 'Nehru Collar', 'Round Kurta Neck'],
  shirt: ['Spread Collar', 'Cutaway Collar', 'Button-Down Collar', 'Club Collar'],
};

const BUTTON_OPTIONS = [
  { id: 'brass', name: 'Burnished Brass', color: '#C59A45' },
  { id: 'horn', name: 'Matte Dark Horn', color: '#2B231B' },
  { id: 'mop', name: 'Mother of Pearl', color: '#EBE5D8' },
  { id: 'black', name: 'Satin Fabric Covered', color: '#111827' },
];

export default function VirtualTryOn() {
  const navigate = useNavigate();
  const [tailors, setTailors] = useState([]);
  const [selectedTailorId, setSelectedTailorId] = useState('');

  // Customizer State
  const [garment, setGarment] = useState(GARMENT_TYPES[0]);
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [lapel, setLapel] = useState(LAPEL_STYLES.suit[0]);
  const [cuff, setCuff] = useState('4-Button Surgeon Cuff');
  const [button, setButton] = useState(BUTTON_OPTIONS[0]);
  const [monogram, setMonogram] = useState('TC');
  const [unit, setUnit] = useState('inches'); // 'inches' | 'cm'

  // Guided measurement inputs
  const [measurements, setMeasurements] = useState({
    chest: 40,
    waist: 34,
    hip: 40,
    shoulder: 18,
    sleeveLength: 25,
    inseam: 31,
  });

  useEffect(() => {
    getTailors()
      .then((res) => {
        setTailors(res.data.tailors || []);
        if (res.data.tailors?.length) {
          setSelectedTailorId(res.data.tailors[0]._id);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const handleGarmentChange = (g) => {
    setGarment(g);
    const availableLapels = LAPEL_STYLES[g.id] || [];
    if (availableLapels.length) setLapel(availableLapels[0]);
  };

  const estimatedFabricCost = Math.round(garment.meters * fabric.pricePerMeter);
  const estimatedTotal = estimatedFabricCost + garment.baseStitch;

  const handleProceedOrder = () => {
    const customConfig = {
      garmentSilhouette: garment.name,
      fabricName: fabric.name,
      fabricColor: fabric.color,
      fabricHexName: fabric.hexName,
      collarStyle: lapel,
      lapelStyle: lapel,
      cuffStyle: cuff,
      buttonType: button.name,
      customMonogram: monogram,
      measurements,
      unit,
      estimatedFabricMeters: garment.meters,
      estimatedFabricCost,
      estimatedTotal,
    };

    sessionStorage.setItem('tc_customizer_config', JSON.stringify(customConfig));
    const targetTailor = selectedTailorId || tailors[0]?._id;
    navigate(`/order/new/${targetTailor}?configured=true`);
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: 760, marginBottom: 32 }}>
          <div className="eyebrow">Interactive Bespoke Studio</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', marginTop: 8, marginBottom: 12, fontWeight: 700 }}>
            Custom Fitting &amp; Style Studio
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.6 }}>
            Customize every aspect of your garment — fabrics, collar silhouette, lapel roll, and button craftsmanship — with instant cost calculation and 9-point anatomical sizing.
          </p>
        </div>

        {/* Studio Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: 36,
            alignItems: 'start',
          }}
        >
          {/* Left Column: Visual Silhouette Preview & Studio Canvas */}
          <div style={{ position: 'sticky', top: 90 }}>
            <div
              className="card"
              style={{
                borderRadius: 'var(--radius-xl)',
                padding: 32,
                border: '1.5px solid var(--border)',
                boxShadow: 'var(--shadow-md)',
                background: '#FFFFFF',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <span className="tape-badge">3D Fitting Preview</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--thread)' }}>Handcrafted Canvas</span>
              </div>

              {/* Large Garment Silhouette Box */}
              <div
                style={{
                  background: 'linear-gradient(180deg, #F9F6F0 0%, #EDE6D9 100%)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '48px 24px',
                  border: '1px solid var(--border)',
                  marginBottom: 24,
                  position: 'relative',
                }}
              >
                {/* Visual Garment Representation */}
                <div
                  style={{
                    width: 170,
                    height: 220,
                    margin: '0 auto',
                    borderRadius: 20,
                    background: fabric.color,
                    boxShadow: '0 16px 36px rgba(0,0,0,0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    position: 'relative',
                    transition: 'background 0.3s ease',
                  }}
                >
                  <span style={{ fontSize: 48 }}>🧥</span>
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 8 }}>
                    {lapel}
                  </div>
                  <div style={{ fontSize: 10, opacity: 0.85, marginTop: 2 }}>
                    {button.name}
                  </div>

                  {/* Monogram tag */}
                  {monogram && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: 11,
                        color: button.color,
                        border: '1px solid currentColor',
                        padding: '1px 5px',
                        borderRadius: 3,
                        letterSpacing: '0.1em',
                      }}
                    >
                      {monogram}
                    </div>
                  )}

                  {/* Stitched seam effect */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 8,
                      border: '1px dashed rgba(255,255,255,0.3)',
                      borderRadius: 14,
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                <div style={{ marginTop: 20 }}>
                  <h3 style={{ fontSize: 18, color: 'var(--ink)', marginBottom: 4, fontWeight: 700 }}>
                    {garment.name}
                  </h3>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>
                    Fabric: <strong>{fabric.name}</strong> ({fabric.hexName})
                  </div>
                </div>
              </div>

              {/* Price & Turnaround Summary Bar */}
              <div
                style={{
                  background: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 20,
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 11.5, textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 700 }}>
                    Estimated Total
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--thread)', lineHeight: 1.1 }}>
                    ₹{estimatedTotal.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    Fabric (₹{estimatedFabricCost}) + Hand-Stitching (₹{garment.baseStitch})
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span className="badge badge--status-Ready" style={{ fontSize: 12 }}>
                    ⚡ 3-4 Days Turnaround
                  </span>
                </div>
              </div>

              {/* Assign Master Tailor Dropdown */}
              <div style={{ textAlign: 'left', marginBottom: 20 }}>
                <label style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', display: 'block', marginBottom: 6 }}>
                  Select Master Tailor for this Stitch
                </label>
                <select
                  value={selectedTailorId}
                  onChange={(e) => setSelectedTailorId(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14 }}
                >
                  {tailors.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.user?.name} ({t.location?.city || 'Patna'}) — ★{t.ratingAverage || 4.9}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Button */}
              <button
                onClick={handleProceedOrder}
                className="btn btn-primary btn-pill btn-lg"
                style={{ width: '100%', boxShadow: '0 4px 16px var(--thread-glow)' }}
              >
                Proceed to Book Fitting &rarr;
              </button>
            </div>
          </div>

          {/* Right Column: Customizer Controls & Measurement Inputs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Step 1: Garment Type */}
            <div className="card" style={{ padding: 24, borderRadius: 'var(--radius-lg)', border: '1.5px solid var(--border)', background: '#FFFFFF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div className="tape-mark tape-mark--thread" style={{ width: 28, height: 28, fontSize: 13 }}>1</div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Select Garment Silhouette</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10 }}>
                {GARMENT_TYPES.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleGarmentChange(g)}
                    style={{
                      padding: '12px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: garment.id === g.id ? '2px solid var(--thread)' : '1px solid var(--border)',
                      background: garment.id === g.id ? 'var(--thread-light)' : 'transparent',
                      color: garment.id === g.id ? 'var(--thread)' : 'var(--ink)',
                      fontWeight: garment.id === g.id ? 700 : 500,
                      fontSize: 13,
                      cursor: 'pointer',
                      textAlign: 'center',
                    }}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fabric Sourcing */}
            <div className="card" style={{ padding: 24, borderRadius: 'var(--radius-lg)', border: '1.5px solid var(--border)', background: '#FFFFFF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div className="tape-mark tape-mark--thread" style={{ width: 28, height: 28, fontSize: 13 }}>2</div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Choose Luxury Fabric</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {FABRICS.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => setFabric(f)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-sm)',
                      border: fabric.id === f.id ? '2px solid var(--thread)' : '1px solid var(--border)',
                      background: fabric.id === f.id ? 'var(--thread-light)' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          background: f.color,
                          border: '1px solid var(--border)',
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{f.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{f.hexName} &bull; {f.category}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--thread)' }}>
                      ₹{f.pricePerMeter}/m
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Styling Accents & Monogram */}
            <div className="card" style={{ padding: 24, borderRadius: 'var(--radius-lg)', border: '1.5px solid var(--border)', background: '#FFFFFF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div className="tape-mark tape-mark--thread" style={{ width: 28, height: 28, fontSize: 13 }}>3</div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Collar, Lapel &amp; Buttons</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
                <div>
                  <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                    Lapel / Collar Style
                  </label>
                  <select
                    value={lapel}
                    onChange={(e) => setLapel(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 13.5 }}
                  >
                    {(LAPEL_STYLES[garment.id] || []).map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                    Button Type
                  </label>
                  <select
                    value={button.id}
                    onChange={(e) => setButton(BUTTON_OPTIONS.find((b) => b.id === e.target.value) || button)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 13.5 }}
                  >
                    {BUTTON_OPTIONS.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                  Custom Embroidered Monogram (Initials)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  placeholder="e.g. TC"
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value.toUpperCase())}
                  style={{ width: 140, padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}
                />
              </div>
            </div>

            {/* Step 4: 9-Point Anatomical Measurements */}
            <div className="card" style={{ padding: 24, borderRadius: 'var(--radius-lg)', border: '1.5px solid var(--border)', background: '#FFFFFF' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="tape-mark tape-mark--thread" style={{ width: 28, height: 28, fontSize: 13 }}>4</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700 }}>Custom Measurements</h3>
                </div>

                {/* Unit Switcher */}
                <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                  <button
                    onClick={() => setUnit('inches')}
                    style={{
                      padding: '4px 12px',
                      background: unit === 'inches' ? 'var(--thread)' : 'transparent',
                      color: unit === 'inches' ? '#FFFFFF' : 'var(--ink-secondary)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    Inches
                  </button>
                  <button
                    onClick={() => setUnit('cm')}
                    style={{
                      padding: '4px 12px',
                      background: unit === 'cm' ? 'var(--thread)' : 'transparent',
                      color: unit === 'cm' ? '#FFFFFF' : 'var(--ink-secondary)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    CM
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Chest / Bust</label>
                  <input
                    type="number"
                    value={measurements.chest}
                    onChange={(e) => setMeasurements({ ...measurements, chest: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: 14 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Waist</label>
                  <input
                    type="number"
                    value={measurements.waist}
                    onChange={(e) => setMeasurements({ ...measurements, waist: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: 14 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Hip</label>
                  <input
                    type="number"
                    value={measurements.hip}
                    onChange={(e) => setMeasurements({ ...measurements, hip: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: 14 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Shoulder Width</label>
                  <input
                    type="number"
                    value={measurements.shoulder}
                    onChange={(e) => setMeasurements({ ...measurements, shoulder: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: 14 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Sleeve Length</label>
                  <input
                    type="number"
                    value={measurements.sleeveLength}
                    onChange={(e) => setMeasurements({ ...measurements, sleeveLength: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: 14 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Inseam / Length</label>
                  <input
                    type="number"
                    value={measurements.inseam}
                    onChange={(e) => setMeasurements({ ...measurements, inseam: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: 14 }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 14, fontSize: 12, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>💡</span>
                <span>Prefer a home visit? You can opt for a master tailor doorstep measurement session during checkout.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
