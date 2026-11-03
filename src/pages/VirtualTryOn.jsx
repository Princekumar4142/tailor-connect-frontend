import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import ARCameraTryOn from '../components/ARCameraTryOn';

export default function VirtualTryOn() {
  const navigate = useNavigate();
  const [tailors, setTailors] = useState([]);
  const [selectedTailorId, setSelectedTailorId] = useState('');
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

  const handleSelectLookFromAR = (lookData) => {
    const customConfig = {
      garmentSilhouette: lookData.garment.name,
      fabricName: lookData.fabric.name,
      fabricColor: lookData.fabric.hex,
      fabricHexName: lookData.fabric.tag,
      collarStyle: lookData.lapel,
      lapelStyle: lookData.lapel,
      buttonType: lookData.buttonType,
      pocketSquare: lookData.pocketSquare,
      estimatedTotal: lookData.totalEstimate,
      measurements,
      unit,
      snapshot: lookData.snapshot,
    };

    sessionStorage.setItem('tc_customizer_config', JSON.stringify(customConfig));
    const targetTailor = selectedTailorId || tailors[0]?._id;
    navigate(`/order/new/${targetTailor}?configured=true`);
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: 840, marginBottom: 32 }}>
          <div className="eyebrow">Lenskart-Style 3D Virtual Try-On</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', marginTop: 8, marginBottom: 12, fontWeight: 700 }}>
            Real-Time 3D Outfit Mirror &amp; Customizer
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.6 }}>
            Turn on your camera to see bespoke suits, bandhgalas, and kurtas drape directly over your body in real time. Customize pure wool, silk, and linen fabrics, calibrate your shoulder fit, and book your master tailor fitting session in one click.
          </p>
        </div>

        {/* PRIMARY HERO: Real-Time 3D / AR Camera Try-On Studio */}
        <div style={{ marginBottom: 48 }}>
          <ARCameraTryOn onSelectLook={handleSelectLookFromAR} />
        </div>

        {/* SECONDARY SECTION: 9-Point Sizing & Precision Tailor Assignment */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: 32,
            alignItems: 'start',
          }}
          className="studio-grid"
        >
          {/* 9-Point Sizing Box */}
          <div
            className="card"
            style={{
              padding: 28,
              borderRadius: 'var(--radius-xl)',
              background: '#FFFFFF',
              border: '1.5px solid var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div>
                <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 4px' }}>
                  📏 9-Point Anatomical Sizing (Optional)
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-muted)' }}>
                  Fine-tune your exact body dimensions or let your master tailor verify them during doorstep trial.
                </p>
              </div>

              {/* Unit Toggle */}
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

            <div style={{ marginTop: 18, padding: '12px 16px', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 20 }}>💡</span>
              <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                Don't have a measuring tape? You can request a <strong>free master tailor doorstep visit</strong> to take these measurements for you during checkout.
              </span>
            </div>
          </div>

          {/* Master Tailor Selection & Guarantee Box */}
          <div
            className="card"
            style={{
              padding: 28,
              borderRadius: 'var(--radius-xl)',
              background: '#FFFFFF',
              border: '1.5px solid var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
              Select Master Artisan
            </h3>
            <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 16 }}>
              Choose the verified specialist craftsman who will hand-cut and stitch your configured garment.
            </p>

            <div style={{ marginBottom: 20 }}>
              <select
                value={selectedTailorId}
                onChange={(e) => setSelectedTailorId(e.target.value)}
                style={{ width: '100%', padding: '11px 14px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: 14 }}
              >
                {tailors.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.user?.name} ({t.location?.city || 'Patna'}) — ★{t.ratingAverage || 4.9} ({t.experienceYears || 8} yrs exp)
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderTop: '1px dashed var(--border)', paddingTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--success)', fontSize: 16 }}>✓</span>
                <span><strong>100% Fit Guarantee:</strong> Free adjustments if fit is not flawless</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--success)', fontSize: 16 }}>✓</span>
                <span><strong>Basted Trial Session:</strong> Try the garment before final finishing</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--success)', fontSize: 16 }}>✓</span>
                <span><strong>Express Delivery:</strong> 3-4 days turnaround available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
