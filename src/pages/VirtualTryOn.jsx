import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import ARCameraTryOn from '../components/ARCameraTryOn';
import { CameraIcon, Cube3DIcon, RulerIcon, CheckIcon } from '../components/Icons';

export default function VirtualTryOn() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || 'camera';
  const initialGarment = searchParams.get('garment') || 'suit';

  const [studioMode, setStudioMode] = useState(
    ['camera', 'arc'].includes(initialMode) ? initialMode : 'camera'
  );
  const [tailors, setTailors] = useState([]);
  const [selectedTailorId, setSelectedTailorId] = useState('');
  const [unit, setUnit] = useState('inches');

  const [measurements, setMeasurements] = useState({
    chest: 40,
    waist: 34,
    hip: 40,
    shoulder: 18,
    sleeveLength: 25,
    inseam: 31,
  });

  useEffect(() => {
    const m = searchParams.get('mode');
    if (m && ['camera', 'arc'].includes(m)) {
      setStudioMode(m);
    }
  }, [searchParams]);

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

  useEffect(() => {
    const onMsg = (ev) => {
      if (ev?.data?.type === 'tc-virtualfit-order' && ev.data.look) {
        handleSelectLookFromAR(ev.data.look);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [tailors, selectedTailorId, measurements, unit]);

  const switchMode = (nextMode) => {
    setStudioMode(nextMode);
    setSearchParams({ mode: nextMode });
  };

  const handleSelectLookFromAR = (lookData) => {
    const customConfig = {
      garmentSilhouette: lookData.garment.name,
      fabricName: lookData.fabric.name,
      fabricColor: lookData.fabric.hex,
      fabricHexName: lookData.fabric.tag,
      collarStyle: lookData.lapel,
      lapelStyle: lookData.lapel,
      pocketSquare: lookData.pocketSquare,
      estimatedTotal: lookData.totalEstimate,
      measurements,
      unit,
      snapshot: lookData.snapshot,
    };

    sessionStorage.setItem('tc_customizer_config', JSON.stringify(customConfig));
    const targetTailor = selectedTailorId || tailors[0]?._id;
    const dest = targetTailor ? `/order/new/${targetTailor}?configured=true` : '/tailors';
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(dest)}`);
      return;
    }
    if (user.role !== 'customer') {
      alert('Please sign in with a Customer account to commission a custom stitching order.');
      return;
    }
    navigate(dest);
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '36px 0 80px' }}>
      <div className="container">
        {/* Header & Mode Switcher */}
        <div className="flex-between" style={{ marginBottom: 28, alignItems: 'flex-end' }}>
          <div style={{ maxWidth: 680 }}>
            <div className="eyebrow">Spatial Fitting Lab</div>
            <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 42px)', marginTop: 4, marginBottom: 10, fontWeight: 600 }}>
              Virtual Try-On &amp; 360° Studio
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.55, margin: 0 }}>
              Upload your portrait photo or open live camera to swap across 16 photorealistic outfits in Photo/Camera Mirror or the Spatial Try-On Arc.
            </p>
          </div>

          {/* Mode Tabs */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid var(--border)',
              padding: 4,
              borderRadius: 'var(--radius-pill)',
              display: 'inline-flex',
              gap: 4,
              flexWrap: 'wrap',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <button
              onClick={() => switchMode('camera')}
              style={{
                background: studioMode === 'camera' ? '#DC2626' : 'transparent',
                color: studioMode === 'camera' ? '#FFFFFF' : '#991B1B',
                padding: '9px 16px',
                borderRadius: 'var(--radius-pill)',
                fontSize: 13,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <CameraIcon size={14} />
              <span>Photo &amp; Camera</span>
            </button>

            <button
              onClick={() => switchMode('arc')}
              style={{
                background: studioMode === 'arc' ? '#991B1B' : 'transparent',
                color: studioMode === 'arc' ? '#FFFFFF' : '#991B1B',
                padding: '9px 16px',
                borderRadius: 'var(--radius-pill)',
                fontSize: 13,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Cube3DIcon size={14} />
              <span>Spatial Photo Closet</span>
            </button>
          </div>
        </div>

        {/* ACTIVE VIEWPORT */}
        <div style={{ marginBottom: 44 }}>
          {studioMode === 'camera' && (
            <ARCameraTryOn onSelectLook={handleSelectLookFromAR} initialGarmentId={initialGarment} />
          )}

          {studioMode === 'arc' && (
            <div className="card" style={{ overflow: 'hidden', borderRadius: 'var(--radius-xl)', background: '#1E142D' }}>
              <div style={{ padding: '14px 20px', background: '#991B1B', color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>
                  <strong>Spatial Photo Try-On Closet</strong> — Upload your photo top-right, then drag or click any of 16 garments to scan-swap onto yourself
                </div>
                <a
                  href="/virtualfit.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-pill"
                  style={{ background: '#FFFFFF', color: '#991B1B', fontSize: 12 }}
                >
                  Open Fullscreen
                </a>
              </div>
              <iframe
                src="/virtualfit.html"
                title="Spatial Photo Try-On Closet"
                style={{ width: '100%', height: 'min(82vh, 760px)', minHeight: 580, border: 'none', display: 'block' }}
              />
            </div>
          )}
        </div>

        {/* SECONDARY SECTION: 9-Point Sizing & Master Tailor Selection */}
        <div className="studio-grid">
          <div className="card" style={{ padding: 28, borderRadius: 'var(--radius-lg)', background: '#FFFFFF' }}>
            <div className="flex-between" style={{ marginBottom: 18 }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <RulerIcon size={17} />
                  <span>9-Point Body Sizing</span>
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-muted)' }}>
                  Optionally enter dimensions or schedule a master tailor visit at checkout.
                </p>
              </div>

              <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                <button
                  onClick={() => setUnit('inches')}
                  style={{
                    padding: '5px 12px',
                    background: unit === 'inches' ? '#991B1B' : 'transparent',
                    color: unit === 'inches' ? '#FFFFFF' : 'var(--ink-secondary)',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Inches
                </button>
                <button
                  onClick={() => setUnit('cm')}
                  style={{
                    padding: '5px 12px',
                    background: unit === 'cm' ? '#991B1B' : 'transparent',
                    color: unit === 'cm' ? '#FFFFFF' : 'var(--ink-secondary)',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  CM
                </button>
              </div>
            </div>

            <div className="form-grid-3">
              <div className="field" style={{ margin: 0 }}>
                <label>Chest / Bust</label>
                <input type="number" value={measurements.chest} onChange={(e) => setMeasurements({ ...measurements, chest: Number(e.target.value) })} />
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label>Waist</label>
                <input type="number" value={measurements.waist} onChange={(e) => setMeasurements({ ...measurements, waist: Number(e.target.value) })} />
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label>Hip</label>
                <input type="number" value={measurements.hip} onChange={(e) => setMeasurements({ ...measurements, hip: Number(e.target.value) })} />
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label>Shoulder</label>
                <input type="number" value={measurements.shoulder} onChange={(e) => setMeasurements({ ...measurements, shoulder: Number(e.target.value) })} />
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label>Sleeve Length</label>
                <input type="number" value={measurements.sleeveLength} onChange={(e) => setMeasurements({ ...measurements, sleeveLength: Number(e.target.value) })} />
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label>Inseam</label>
                <input type="number" value={measurements.inseam} onChange={(e) => setMeasurements({ ...measurements, inseam: Number(e.target.value) })} />
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 28, borderRadius: 'var(--radius-lg)', background: '#FFFFFF' }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
              Assign Master Artisan
            </h3>
            <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 16 }}>
              Select a verified specialist to cut, baste, and stitch your configured garment.
            </p>

            <div className="field">
              <select
                value={selectedTailorId}
                onChange={(e) => setSelectedTailorId(e.target.value)}
              >
                {tailors.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.user?.name} ({t.location?.city || 'Patna'}) — {t.ratingAverage || 4.9}★
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: '1px solid var(--border)', paddingTop: 16, fontSize: 13, color: 'var(--ink-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--success)', display: 'flex' }}><CheckIcon size={14} /></span>
                <span><strong>100% Fit Guarantee:</strong> Complimentary adjustments included</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--success)', display: 'flex' }}><CheckIcon size={14} /></span>
                <span><strong>Basted Trial Session:</strong> Verify drape before final finish</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--success)', display: 'flex' }}><CheckIcon size={14} /></span>
                <span><strong>Doorstep Measurements:</strong> Available across hub cities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
