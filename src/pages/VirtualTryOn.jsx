import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getTailors, getFabrics } from '../api/endpoints';

const GARMENT_TYPES = [
  { id: 'suit', name: 'Two-Piece Bespoke Suit', defaultLapel: 'Notch', meters: 3.5, baseStitch: 2200 },
  { id: 'bandhgala', name: 'Royal Bandhgala / Jodhpuri', defaultLapel: 'Mandarin', meters: 2.8, baseStitch: 1800 },
  { id: 'blouse', name: 'Designer Saree Blouse', defaultLapel: 'Sweetheart', meters: 1.0, baseStitch: 750 },
  { id: 'kurta', name: 'Artisanal Silk Kurta', defaultLapel: 'Mandarin Collar', meters: 2.5, baseStitch: 650 },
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
  suit: ['Notch Lapel', 'Peak Lapel', 'Shawl Lapel'],
  bandhgala: ['Mandarin Collar', 'High Military Band', 'Angrakha Asymmetric'],
  blouse: ['Sweetheart Neck', 'Boat Neck', 'Deep V Neck', 'High Collar'],
  kurta: ['Mandarin Collar', 'Nehru Band', 'Round Kurta Neck'],
  shirt: ['Spread Collar', 'Cutaway Collar', 'Button-Down Collar', 'Club Collar'],
};

const BUTTON_OPTIONS = [
  { id: 'horn', name: 'Matte Dark Horn', color: '#2B231B' },
  { id: 'brass', name: 'Burnished Brass', color: '#C59A45' },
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
  const [viewMode, setViewMode] = useState('front'); // front | fabric-zoom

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

  // When garment changes, update lapel default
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
      estimatedFabricMeters: garment.meters,
      estimatedFabricCost,
      estimatedTotal,
    };

    sessionStorage.setItem('tc_customizer_config', JSON.stringify(customConfig));
    navigate(`/order/new/${selectedTailorId || tailors[0]?._id}?configured=true`);
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: 760, marginBottom: 32 }}>
          <div className="eyebrow">Slide 10 &bull; Modern Technology Integration</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', marginTop: 8, marginBottom: 12 }}>
            Virtual Try-On &amp; Garment Customizer
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.6 }}>
            Experiment with garment silhouettes, pure handloom and imported fabrics, and tailored accents in real-time. See how your bespoke creation comes together before a single thread is cut.
          </p>
        </div>

        {/* 2-Column Studio Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 32, alignItems: 'start' }}>
          {/* LEFT: Interactive Visual Model Canvas */}
          <div className="card" style={{ padding: 28, position: 'sticky', top: 96, border: '1.5px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div>
                <span className="tape-badge">{garment.name}</span>
                <span style={{ fontSize: 13, color: 'var(--ink-muted)', marginLeft: 10 }}>
                  {fabric.name} ({fabric.hexName})
                </span>
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  onClick={() => setViewMode('front')}
                  className={`btn btn-sm ${viewMode === 'front' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Model View
                </button>
                <button
                  onClick={() => setViewMode('fabric-zoom')}
                  className={`btn btn-sm ${viewMode === 'fabric-zoom' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Weave Zoom
                </button>
              </div>
            </div>

            {/* Canvas Rendering Area */}
            <div
              style={{
                width: '100%',
                height: 480,
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F5F1EB 100%)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {viewMode === 'front' ? (
                <svg viewBox="0 0 400 520" style={{ width: '85%', height: '90%', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.12))' }}>
                  {/* Mannequin / Body Silhouette Underlay */}
                  <path d="M 170 30 Q 200 15 230 30 L 230 75 L 170 75 Z" fill="#E8D8C3" opacity="0.6" />
                  <ellipse cx="200" cy="35" rx="22" ry="26" fill="#DEC7AD" />
                  <path d="M 160 80 L 120 130 L 100 290 L 125 300 L 145 180 L 160 380 L 240 380 L 255 180 L 275 300 L 300 290 L 280 130 L 240 80 Z" fill="#E2D4C3" opacity="0.35" />

                  {/* GARMENT RENDERING BASED ON SELECTION */}
                  {garment.id === 'suit' && (
                    <g>
                      {/* Suit Torso */}
                      <path
                        d="M 130 115 L 175 110 L 200 250 L 225 110 L 270 115 L 280 340 L 200 355 L 120 340 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />
                      {/* Left Sleeve */}
                      <path
                        d="M 130 115 L 90 280 L 120 290 L 148 180 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />
                      {/* Right Sleeve */}
                      <path
                        d="M 270 115 L 310 280 L 280 290 L 252 180 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />

                      {/* Lapels */}
                      {lapel.includes('Peak') ? (
                        <>
                          <polygon points="175,110 140,170 185,190 200,250 180,180" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                          <polygon points="225,110 260,170 215,190 200,250 220,180" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                        </>
                      ) : lapel.includes('Shawl') ? (
                        <>
                          <path d="M 175 110 Q 150 180 200 250 Q 185 180 185 110 Z" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                          <path d="M 225 110 Q 250 180 200 250 Q 215 180 215 110 Z" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                        </>
                      ) : (
                        /* Standard Notch */
                        <>
                          <polygon points="175,110 150,160 162,168 152,185 200,250" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                          <polygon points="225,110 250,160 238,168 248,185 200,250" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                        </>
                      )}

                      {/* Tailor Basting Stitch Accents */}
                      <path d="M 135 125 L 125 330" stroke="#FFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                      <path d="M 265 125 L 275 330" stroke="#FFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />

                      {/* Flap Pockets */}
                      <rect x="135" y="270" width="40" height="10" rx="2" fill={fabric.color} stroke="#111" strokeWidth="1" />
                      <rect x="225" y="270" width="40" height="10" rx="2" fill={fabric.color} stroke="#111" strokeWidth="1" />
                      {/* Chest Pocket */}
                      <rect x="150" y="180" width="28" height="6" fill="#FFFFFF" stroke="#111" strokeWidth="0.8" />

                      {/* Buttons */}
                      <circle cx="200" cy="265" r="4.5" fill={button.color} stroke="#FFF" strokeWidth="0.8" />
                      <circle cx="200" cy="295" r="4.5" fill={button.color} stroke="#FFF" strokeWidth="0.8" />

                      {/* Monogram */}
                      {monogram && (
                        <text x="158" y="174" fontSize="7" fontFamily="var(--font-display)" fill="#C59A45" fontWeight="bold">
                          {monogram}
                        </text>
                      )}
                    </g>
                  )}

                  {garment.id === 'bandhgala' && (
                    <g>
                      {/* Bandhgala Coat */}
                      <path
                        d="M 130 110 L 180 95 L 200 95 L 220 95 L 270 110 L 275 350 L 200 360 L 125 350 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />
                      {/* Mandarin High Collar */}
                      <rect x="175" y="85" width="50" height="15" rx="3" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                      {/* Sleeves */}
                      <path d="M 130 110 L 90 280 L 120 290 L 148 180 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.5" />
                      <path d="M 270 110 L 310 280 L 280 290 L 252 180 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.5" />
                      {/* 7 Antique Brass Center Buttons */}
                      {[120, 150, 180, 210, 240, 270, 300].map((y) => (
                        <circle key={y} cx="200" cy={y} r="4" fill={button.color} stroke="#FFF" strokeWidth="0.8" />
                      ))}
                      {/* Slit pockets */}
                      <rect x="140" y="260" width="35" height="4" fill="#000" opacity="0.3" />
                      <rect x="225" y="260" width="35" height="4" fill="#000" opacity="0.3" />
                    </g>
                  )}

                  {garment.id === 'blouse' && (
                    <g>
                      {/* Princess-cut Designer Blouse */}
                      <path
                        d="M 150 110 Q 200 160 250 110 L 260 210 L 200 220 L 140 210 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />
                      {/* Sleeves */}
                      <path d="M 150 110 L 120 180 L 140 185 L 160 150 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.2" />
                      <path d="M 250 110 L 280 180 L 260 185 L 240 150 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.2" />
                      {/* Sweetheart Neck Border */}
                      <path d="M 170 110 Q 200 155 230 110" fill="none" stroke="#C59A45" strokeWidth="2.5" />
                      {/* Latkan Dori Details */}
                      <circle cx="200" cy="225" r="4" fill="#C59A45" />
                    </g>
                  )}

                  {garment.id === 'kurta' && (
                    <g>
                      {/* Long Artisanal Kurta */}
                      <path
                        d="M 140 110 L 180 95 L 220 95 L 260 110 L 280 420 L 200 425 L 120 420 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />
                      {/* Placket */}
                      <rect x="194" y="95" width="12" height="110" fill="#FFFFFF" opacity="0.25" stroke="#111" strokeWidth="0.8" />
                      {/* Mandarin collar */}
                      <rect x="178" y="86" width="44" height="12" rx="3" fill={fabric.color} stroke="#111" strokeWidth="1.2" />
                      {/* Sleeves */}
                      <path d="M 140 110 L 95 290 L 125 295 L 152 190 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.5" />
                      <path d="M 260 110 L 305 290 L 275 295 L 248 190 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.5" />
                      {/* Placket buttons */}
                      {[115, 140, 165, 190].map((y) => (
                        <circle key={y} cx="200" cy={y} r="3" fill={button.color} />
                      ))}
                    </g>
                  )}

                  {garment.id === 'shirt' && (
                    <g>
                      {/* Formal Shirt */}
                      <path
                        d="M 140 110 L 180 100 L 220 100 L 260 110 L 265 320 L 200 330 L 135 320 Z"
                        fill={fabric.color}
                        stroke="#16202E"
                        strokeWidth="1.5"
                      />
                      {/* Collar points */}
                      <polygon points="180,100 160,135 195,120" fill={fabric.color} stroke="#111" strokeWidth="1" />
                      <polygon points="220,100 240,135 205,120" fill={fabric.color} stroke="#111" strokeWidth="1" />
                      {/* Placket */}
                      <rect x="195" y="100" width="10" height="225" fill="#FFFFFF" opacity="0.3" stroke="#111" strokeWidth="0.8" />
                      {/* Sleeves */}
                      <path d="M 140 110 L 95 285 L 120 290 L 148 180 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.5" />
                      <path d="M 260 110 L 305 285 L 280 290 L 252 180 Z" fill={fabric.color} stroke="#16202E" strokeWidth="1.5" />
                      {/* Buttons */}
                      {[130, 160, 190, 220, 250, 280, 310].map((y) => (
                        <circle key={y} cx="200" cy={y} r="3" fill={button.color} />
                      ))}
                    </g>
                  )}
                </svg>
              ) : (
                /* FABRIC WEAVE ZOOM PREVIEW */
                <div style={{ textAlign: 'center', padding: 24 }}>
                  <div
                    style={{
                      width: 220,
                      height: 220,
                      borderRadius: '50%',
                      margin: '0 auto 16px',
                      backgroundColor: fabric.color,
                      border: '6px solid #FFFFFF',
                      boxShadow: 'var(--shadow-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-display)',
                      fontSize: 18,
                      fontWeight: 600,
                    }}
                  >
                    {fabric.category} Weave
                  </div>
                  <h3 style={{ fontSize: 20 }}>{fabric.name}</h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: 14, maxWidth: 300, margin: '8px auto 0' }}>
                    Macro texture visualization &bull; {fabric.hexName} &bull; ₹{fabric.pricePerMeter}/meter
                  </p>
                </div>
              )}

              {/* Watermark Logo */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 14,
                  right: 18,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  opacity: 0.8,
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--ink-muted)',
                }}
              >
                <img src="/images/logo.png" alt="logo" style={{ width: 18, height: 18 }} />
                ThreadCraft Customizer
              </div>
            </div>

            {/* Pricing Summary Card */}
            <div
              style={{
                marginTop: 20,
                padding: 16,
                background: 'var(--brass-light)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--brass-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, color: 'var(--brass-dark)', fontWeight: 700 }}>ESTIMATED TOTAL (FABRIC + STITCHING)</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--ink)' }}>
                  ₹{estimatedTotal}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                  {garment.meters}m fabric (₹{estimatedFabricCost}) + Master Stitching (₹{garment.baseStitch})
                </div>
              </div>

              <button onClick={handleProceedOrder} className="btn btn-primary">
                Order This Design ✂️
              </button>
            </div>
          </div>

          {/* RIGHT: Customization Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Step 1: Garment Silhouette */}
            <div className="card" style={{ padding: 24 }}>
              <div className="eyebrow">Step 1 &bull; Silhouette</div>
              <h3 style={{ fontSize: 18, marginBottom: 14 }}>Select Garment Type</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {GARMENT_TYPES.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleGarmentChange(g)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-sm)',
                      border: garment.id === g.id ? '2px solid var(--thread)' : '1px solid var(--border)',
                      background: garment.id === g.id ? 'var(--thread-light)' : '#FFFFFF',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--ink)' }}>{g.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Req. approx {g.meters} meters fabric</div>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--thread)' }}>
                      Stitching from ₹{g.baseStitch}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Pure Fabric Swatches */}
            <div className="card" style={{ padding: 24 }}>
              <div className="eyebrow">Step 2 &bull; Sourcing Fabric</div>
              <h3 style={{ fontSize: 18, marginBottom: 14 }}>Choose Pure Fabric &amp; Weave</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {FABRICS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFabric(f)}
                    style={{
                      padding: 12,
                      borderRadius: 'var(--radius-sm)',
                      border: fabric.id === f.id ? '2px solid var(--brass)' : '1px solid var(--border)',
                      background: fabric.id === f.id ? 'var(--brass-light)' : '#FFFFFF',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          backgroundColor: f.color,
                          border: '1px solid rgba(0,0,0,0.2)',
                          display: 'inline-block',
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--ink)' }}>{f.hexName}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{f.name}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brass-dark)' }}>
                      ₹{f.pricePerMeter} / meter
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Collar / Lapel & Cuffs */}
            <div className="card" style={{ padding: 24 }}>
              <div className="eyebrow">Step 3 &bull; Collar &amp; Accents</div>
              <h3 style={{ fontSize: 18, marginBottom: 14 }}>Tailored Lapel / Collar Cut</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {(LAPEL_STYLES[garment.id] || []).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLapel(l)}
                    className={`btn btn-sm ${lapel === l ? 'btn-primary' : 'btn-outline'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <div className="eyebrow" style={{ marginTop: 10 }}>Buttons &amp; Fastenings</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginTop: 8 }}>
                {BUTTON_OPTIONS.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setButton(b)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 6,
                      border: button.id === b.id ? '2px solid var(--ink)' : '1px solid var(--border)',
                      background: button.id === b.id ? 'var(--bg-subtle)' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      cursor: 'pointer',
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    <span style={{ width: 14, height: 14, borderRadius: '50%', background: b.color, border: '1px solid #CCC' }} />
                    {b.name}
                  </button>
                ))}
              </div>

              <div className="field" style={{ marginTop: 18, marginBottom: 0 }}>
                <label>Custom Monogram Embroidery (Initials)</label>
                <input
                  type="text"
                  maxLength={4}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value.toUpperCase())}
                  placeholder="e.g. PKB"
                  style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}
                />
              </div>
            </div>

            {/* Step 4: Assign Master Tailor */}
            <div className="card" style={{ padding: 24 }}>
              <div className="eyebrow">Step 4 &bull; Tailor Assignment</div>
              <h3 style={{ fontSize: 18, marginBottom: 14 }}>Select Craftsman for Stitching</h3>
              <select
                value={selectedTailorId}
                onChange={(e) => setSelectedTailorId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1.5px solid var(--border)',
                  fontSize: 14.5,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  background: '#FFFFFF',
                  marginBottom: 16,
                }}
              >
                {tailors.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.user?.name} — {t.location?.city} (★ {t.ratingAverage || 4.8})
                  </option>
                ))}
              </select>

              <button onClick={handleProceedOrder} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                Proceed with Configured Outfit &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
