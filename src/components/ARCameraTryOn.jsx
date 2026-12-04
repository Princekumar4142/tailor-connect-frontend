import { useState, useRef, useEffect } from 'react';
import {
  CameraIcon,
  UploadIcon,
  Cube3DIcon,
  RulerIcon,
  DownloadIcon,
  ScissorsIcon,
  Rotate360Icon,
  CloseIcon,
} from './Icons';

export const TRYON_FABRICS = [
  { id: 'navy-wool', name: 'Italian 120s Superfine Wool', hex: '#162238', accent: '#263B61', tag: 'Midnight Navy', price: 1450 },
  { id: 'obsidian-tux', name: 'Midnight Obsidian Satin', hex: '#111318', accent: '#272932', tag: 'Obsidian Black', price: 1850 },
  { id: 'deep-plum', name: 'VELLUM Deep Plum Satin', hex: '#2A1B55', accent: '#483385', tag: 'Deep Plum', price: 1650 },
  { id: 'charcoal-tweed', name: 'Savile Row Charcoal', hex: '#27292E', accent: '#42454D', tag: 'Charcoal Slate', price: 1350 },
  { id: 'steel-oxford', name: 'Egyptian Giza Oxford', hex: '#5D7E9E', accent: '#7D9EC0', tag: 'Steel Blue', price: 680 },
  { id: 'crisp-ivory', name: 'Irish Crisp Ivory Linen', hex: '#EAE7E0', accent: '#F7F5F0', tag: 'Pure Ivory', price: 820 },
  { id: 'emerald-velvet', name: 'Emerald Jade Velvet', hex: '#123D32', accent: '#1F5C4D', tag: 'Deep Emerald', price: 1200 },
  { id: 'mauve-silk', name: 'Dusk Mauve Mulberry Silk', hex: '#7D4261', accent: '#A5587F', tag: 'Dusk Mauve', price: 1150 },
];

export const TRYON_GARMENTS = [
  {
    id: 'suit',
    name: 'Two-Piece Bespoke Suit',
    category: 'Formal / Business',
    defaultLapel: 'Peak Lapel',
    lapels: ['Peak Lapel', 'Notch Lapel', 'Shawl Lapel'],
    baseStitch: 2200,
    meters: 3.5,
  },
  {
    id: 'bandhgala',
    name: 'Jodhpuri Bandhgala',
    category: 'Ceremonial',
    defaultLapel: 'Mandarin Collar',
    lapels: ['Mandarin Collar', 'Military Stand', 'Asymmetric Cut'],
    baseStitch: 1950,
    meters: 2.8,
  },
  {
    id: 'kurta',
    name: 'Handcrafted Silk Kurta',
    category: 'Occasion',
    defaultLapel: 'Nehru Collar',
    lapels: ['Nehru Collar', 'Embroidered Placket', 'Classic Band'],
    baseStitch: 750,
    meters: 2.5,
  },
  {
    id: 'shirt',
    name: 'Tailored Dress Shirt',
    category: 'Executive',
    defaultLapel: 'Cutaway Collar',
    lapels: ['Cutaway Collar', 'Spread Collar', 'Button-Down Collar'],
    baseStitch: 480,
    meters: 1.8,
  },
  {
    id: 'blouse',
    name: 'Couture Blouse',
    category: 'Bridal / Bespoke',
    defaultLapel: 'Sweetheart Neck',
    lapels: ['Sweetheart Neck', 'Boat Neck', 'Architectural V'],
    baseStitch: 850,
    meters: 1.2,
  },
];

export default function ARCameraTryOn({ onSelectLook, initialGarmentId = 'suit' }) {
  const [mode, setMode] = useState('camera'); // 'camera' | 'upload' | 'mannequin'
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');

  const [selectedGarment, setSelectedGarment] = useState(
    TRYON_GARMENTS.find((g) => g.id === initialGarmentId) || TRYON_GARMENTS[0]
  );
  const [selectedFabric, setSelectedFabric] = useState(TRYON_FABRICS[0]);
  const [selectedLapel, setSelectedLapel] = useState(selectedGarment.defaultLapel);
  const [pocketSquare, setPocketSquare] = useState(true);

  const [scale, setScale] = useState(1.0);
  const [offsetY, setOffsetY] = useState(0);
  const [shoulderWidth, setShoulderWidth] = useState(1.0);
  const [showGuidelines, setShowGuidelines] = useState(true);
  const [mirrored, setMirrored] = useState(true);

  const [uploadedImage, setUploadedImage] = useState(null);
  const [capturedSnapshot, setCapturedSnapshot] = useState(null);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if (mode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [mode]);

  const handleGarmentChange = (g) => {
    setSelectedGarment(g);
    setSelectedLapel(g.lapels[0] || g.defaultLapel);
  };

  const startCamera = async () => {
    setCameraError('');
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err) {
      setCameraError('Camera access unavailable. Upload a portrait photo or switch to Studio 3D view.');
      setCameraActive(false);
      if (!uploadedImage) {
        setMode('mannequin');
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUploadedImage(ev.target.result);
        setMode('upload');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCaptureSnapshot = () => {
    const canvas = document.createElement('canvas');
    const width = 800;
    const height = 900;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const finalize = () => {
      ctx.fillStyle = 'rgba(13, 15, 20, 0.8)';
      ctx.fillRect(20, height - 56, 260, 36);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 13px Inter, sans-serif';
      ctx.fillText(`TailorConnect · ${selectedGarment.name}`, 32, height - 34);
      setCapturedSnapshot(canvas.toDataURL('image/png'));
    };

    if (mode === 'camera' && videoRef.current && cameraActive) {
      ctx.save();
      if (mirrored) {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(videoRef.current, 0, 0, width, height);
      ctx.restore();
      finalize();
    } else if (mode === 'upload' && uploadedImage) {
      const img = new Image();
      img.src = uploadedImage;
      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
        finalize();
      };
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#F3F4F6');
      grad.addColorStop(1, '#E5E7EB');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      finalize();
    }
  };

  const downloadSnapshot = () => {
    if (!capturedSnapshot) return;
    const link = document.createElement('a');
    link.download = `TailorConnect_${selectedGarment.id}_fitting.png`;
    link.href = capturedSnapshot;
    link.click();
  };

  const fabricCost = Math.round(selectedGarment.meters * selectedFabric.price);
  const totalEstimate = fabricCost + selectedGarment.baseStitch;

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden',
      }}
    >
      {/* Top Studio Header Bar */}
      <div
        style={{
          background: '#0D0F14',
          color: '#FFFFFF',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CameraIcon size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 16, fontWeight: 600 }}>
                Live Camera Fit Mirror
              </h3>
              <span
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#E5E7EB',
                  fontSize: 10,
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: 99,
                  letterSpacing: '0.06em',
                }}
              >
                LIVE AR
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: '#9CA3AF' }}>
              Try silhouettes directly via webcam, upload a portrait, or calibrate in Studio 3D.
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            padding: 4,
            borderRadius: 'var(--radius-pill)',
            display: 'flex',
            gap: 4,
          }}
        >
          <button
            onClick={() => setMode('camera')}
            style={{
              background: mode === 'camera' ? '#FFFFFF' : 'transparent',
              color: mode === 'camera' ? '#0D0F14' : '#D1D5DB',
              padding: '7px 14px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 12.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <CameraIcon size={14} />
            <span>Camera</span>
          </button>

          <label
            style={{
              background: mode === 'upload' ? '#FFFFFF' : 'transparent',
              color: mode === 'upload' ? '#0D0F14' : '#D1D5DB',
              padding: '7px 14px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 12.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <UploadIcon size={14} />
            <span>Photo</span>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
          </label>

          <button
            onClick={() => setMode('mannequin')}
            style={{
              background: mode === 'mannequin' ? '#FFFFFF' : 'transparent',
              color: mode === 'mannequin' ? '#0D0F14' : '#D1D5DB',
              padding: '7px 14px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 12.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Cube3DIcon size={14} />
            <span>Studio 3D</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="studio-grid" style={{ gap: 0 }}>
        {/* Left: Mirror Viewport */}
        <div
          style={{
            position: 'relative',
            background: '#111318',
            minHeight: 520,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRight: '1px solid var(--border)',
          }}
        >
          {mode === 'camera' && (
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                position: 'absolute',
                inset: 0,
                transform: mirrored ? 'scaleX(-1)' : 'none',
              }}
            />
          )}

          {mode === 'upload' && uploadedImage && (
            <img
              src={uploadedImage}
              alt="Uploaded portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                position: 'absolute',
                inset: 0,
              }}
            />
          )}

          {mode === 'mannequin' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 38%, #F8FAFC 0%, #E5E7EB 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ width: 340, height: 340, borderRadius: '50%', border: '1px solid rgba(13,15,20,0.08)', position: 'absolute' }} />
              <div style={{ width: 240, height: 240, borderRadius: '50%', border: '1px dashed rgba(13,15,20,0.12)', position: 'absolute' }} />
            </div>
          )}

          {mode === 'camera' && cameraError && (
            <div
              style={{
                position: 'relative',
                zIndex: 20,
                background: 'rgba(13, 15, 20, 0.9)',
                backdropFilter: 'blur(12px)',
                color: '#FFFFFF',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                maxWidth: 360,
                textAlign: 'center',
                margin: 20,
              }}
            >
              <h4 style={{ color: '#FFFFFF', margin: '0 0 8px', fontSize: 16 }}>Camera Permission Needed</h4>
              <p style={{ fontSize: 13, color: '#9CA3AF', lineHeight: 1.5, marginBottom: 16 }}>
                {cameraError}
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                <button onClick={startCamera} className="btn btn-primary btn-sm btn-pill" style={{ background: '#FFFFFF', color: '#0D0F14' }}>
                  Retry Camera
                </button>
                <button onClick={() => setMode('mannequin')} className="btn btn-outline btn-sm btn-pill" style={{ background: 'transparent', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}>
                  Studio 3D
                </button>
              </div>
            </div>
          )}

          {/* Alignment Guides */}
          {showGuidelines && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
              }}
            >
              <div
                style={{
                  width: 130,
                  height: 170,
                  borderRadius: '50%',
                  border: '1px dashed rgba(255, 255, 255, 0.5)',
                  marginBottom: 10,
                }}
              />
              <div
                style={{
                  width: 300,
                  height: 54,
                  borderTop: '1.5px solid rgba(255, 255, 255, 0.7)',
                  borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                }}
              />
              <div
                style={{
                  background: 'rgba(13, 15, 20, 0.72)',
                  backdropFilter: 'blur(8px)',
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 500,
                  padding: '4px 12px',
                  borderRadius: 99,
                  marginTop: -18,
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                }}
              >
                Align neck &amp; shoulders inside frame
              </div>
            </div>
          )}

          {/* Garment Vector Drape Overlay */}
          <div
            style={{
              position: 'absolute',
              top: `calc(46% + ${offsetY}px)`,
              left: '50%',
              transform: `translate(-50%, -50%) scale(${scale})`,
              transformOrigin: 'top center',
              zIndex: 15,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 18px 28px rgba(0, 0, 0, 0.36))',
              transition: 'transform 0.08s ease-out',
            }}
          >
            <OutfitVectorRenderer
              garment={selectedGarment}
              fabric={selectedFabric}
              lapel={selectedLapel}
              pocketSquare={pocketSquare}
              shoulderFactor={shoulderWidth}
            />
          </div>

          {/* HUD */}
          <div
            style={{
              position: 'absolute',
              top: 16,
              left: 16,
              zIndex: 25,
              background: 'rgba(13, 15, 20, 0.78)',
              backdropFilter: 'blur(12px)',
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#FFFFFF',
            }}
          >
            <div style={{ fontSize: 10, textTransform: 'uppercase', color: '#9CA3AF', fontWeight: 600, letterSpacing: '0.08em' }}>
              Drape Alignment
            </div>
            <div className="num" style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>{selectedGarment.name}</span>
              <span style={{ fontSize: 11, color: '#34D399' }}>• Ready</span>
            </div>
          </div>

          {/* Bottom Viewport Tools */}
          <div
            style={{
              position: 'absolute',
              bottom: 16,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 25,
              background: 'rgba(13, 15, 20, 0.85)',
              backdropFilter: 'blur(12px)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            {mode === 'camera' && (
              <button
                onClick={() => setMirrored(!mirrored)}
                title="Mirror Camera"
                style={{ background: 'transparent', color: mirrored ? '#FFFFFF' : '#9CA3AF', padding: '5px 8px', display: 'flex' }}
              >
                <Rotate360Icon size={16} />
              </button>
            )}

            <button
              onClick={() => setShowGuidelines(!showGuidelines)}
              title="Toggle Guides"
              style={{ background: 'transparent', color: showGuidelines ? '#FFFFFF' : '#9CA3AF', padding: '5px 8px', display: 'flex' }}
            >
              <RulerIcon size={16} />
            </button>

            <button
              onClick={handleCaptureSnapshot}
              style={{
                background: '#FFFFFF',
                color: '#0D0F14',
                borderRadius: 'var(--radius-pill)',
                padding: '7px 15px',
                fontSize: 12.5,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <CameraIcon size={14} />
              <span>Capture</span>
            </button>

            <button
              onClick={() => {
                setScale(1.0);
                setOffsetY(0);
                setShoulderWidth(1.0);
              }}
              style={{ background: 'transparent', color: '#D1D5DB', fontSize: 12, fontWeight: 500, padding: '4px 8px' }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Right: Controls */}
        <div style={{ padding: 26, background: '#FFFFFF', overflowY: 'auto', maxHeight: 680 }}>
          {/* 1. Garment */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: 'var(--ink-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>
              1. Silhouette
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: 8 }}>
              {TRYON_GARMENTS.map((g) => {
                const active = selectedGarment.id === g.id;
                return (
                  <button
                    key={g.id}
                    onClick={() => handleGarmentChange(g)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: active ? '1.5px solid #0D0F14' : '1px solid var(--border)',
                      background: active ? '#0D0F14' : '#FFFFFF',
                      color: active ? '#FFFFFF' : 'var(--ink)',
                      fontWeight: 600,
                      fontSize: 12.5,
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ lineHeight: 1.25 }}>{g.name}</div>
                    <span style={{ fontSize: 10.5, opacity: active ? 0.72 : 0.6, fontWeight: 400 }}>{g.category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Fabrics */}
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: 'var(--ink-muted)', letterSpacing: '0.08em' }}>
                2. Cloth &amp; Shade
              </label>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{selectedFabric.name}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {TRYON_FABRICS.map((fabric) => {
                const active = selectedFabric.id === fabric.id;
                return (
                  <button
                    key={fabric.id}
                    onClick={() => setSelectedFabric(fabric)}
                    style={{
                      padding: '8px 6px',
                      borderRadius: 'var(--radius-sm)',
                      border: active ? '1.5px solid #0D0F14' : '1px solid var(--border)',
                      background: active ? 'var(--bg)' : '#FFFFFF',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: fabric.hex,
                        border: '1px solid rgba(0,0,0,0.18)',
                      }}
                    />
                    <span style={{ fontSize: 10.5, fontWeight: active ? 600 : 500, color: 'var(--ink)', textAlign: 'center', lineHeight: 1.2 }}>
                      {fabric.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Lapel */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: 'var(--ink-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>
              3. Collar &amp; Lapel Cut
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {selectedGarment.lapels.map((lap) => {
                const active = selectedLapel === lap;
                return (
                  <button
                    key={lap}
                    onClick={() => setSelectedLapel(lap)}
                    style={{
                      padding: '7px 14px',
                      borderRadius: 'var(--radius-pill)',
                      border: active ? '1px solid #0D0F14' : '1px solid var(--border)',
                      background: active ? '#0D0F14' : 'var(--bg)',
                      color: active ? '#FFFFFF' : 'var(--ink)',
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {lap}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Calibration */}
          <div
            style={{
              background: 'var(--bg)',
              padding: 16,
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              marginBottom: 22,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: 'var(--ink-muted)', letterSpacing: '0.08em' }}>
                Frame Calibration
              </span>
              <span style={{ fontSize: 11, color: 'var(--ink-secondary)', fontWeight: 500 }}>Fit overlay to torso</span>
            </div>

            <div style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: 'var(--ink-secondary)' }}>Scale</span>
                <strong className="num">{Math.round(scale * 100)}%</strong>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.4"
                step="0.02"
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: '#0D0F14' }}
              />
            </div>

            <div style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: 'var(--ink-secondary)' }}>Vertical Offset</span>
                <strong className="num">{offsetY}px</strong>
              </div>
              <input
                type="range"
                min="-120"
                max="120"
                step="2"
                value={offsetY}
                onChange={(e) => setOffsetY(parseInt(e.target.value, 10))}
                style={{ width: '100%', accentColor: '#0D0F14' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: 'var(--ink-secondary)' }}>Shoulder Width</span>
                <strong className="num">{Math.round(shoulderWidth * 100)}%</strong>
              </div>
              <input
                type="range"
                min="0.85"
                max="1.25"
                step="0.02"
                value={shoulderWidth}
                onChange={(e) => setShoulderWidth(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: '#0D0F14' }}
              />
            </div>
          </div>

          {/* Quote & Action */}
          <div style={{ paddingTop: 16, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: 10.5, textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600, letterSpacing: '0.06em' }}>
                  Estimated Commission
                </span>
                <div className="num" style={{ fontSize: 24, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.15 }}>
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Includes cloth &amp; bespoke tailoring</div>
              </div>
              <span className="badge badge--status-Ready">3-4 Days Turnaround</span>
            </div>

            <button
              onClick={() => {
                if (onSelectLook) {
                  onSelectLook({
                    garment: selectedGarment,
                    fabric: selectedFabric,
                    lapel: selectedLapel,
                    pocketSquare,
                    totalEstimate,
                    snapshot: capturedSnapshot,
                  });
                }
              }}
              className="btn btn-primary btn-pill btn-lg"
              style={{ width: '100%' }}
            >
              <ScissorsIcon size={16} />
              <span>Commission This Look</span>
            </button>
          </div>
        </div>
      </div>

      {/* Snapshot Modal */}
      {capturedSnapshot && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ maxWidth: 480, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Captured Fitting Look</h3>
              <button onClick={() => setCapturedSnapshot(null)} style={{ background: 'none', padding: 4 }}>
                <CloseIcon size={18} />
              </button>
            </div>

            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 16, background: '#000' }}>
              <img src={capturedSnapshot} alt="Fitting capture" style={{ width: '100%', display: 'block' }} />
            </div>

            <p style={{ fontSize: 13, color: 'var(--ink-secondary)', marginBottom: 18 }}>
              {selectedGarment.name} &bull; {selectedFabric.name} &bull; {selectedLapel}
            </p>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={downloadSnapshot} className="btn btn-outline btn-pill" style={{ flex: 1 }}>
                <DownloadIcon size={15} />
                <span>Download</span>
              </button>
              <button
                onClick={() => {
                  const snap = capturedSnapshot;
                  setCapturedSnapshot(null);
                  if (onSelectLook) {
                    onSelectLook({
                      garment: selectedGarment,
                      fabric: selectedFabric,
                      lapel: selectedLapel,
                      pocketSquare,
                      totalEstimate,
                      snapshot: snap,
                    });
                  }
                }}
                className="btn btn-primary btn-pill"
                style={{ flex: 1.2 }}
              >
                <ScissorsIcon size={15} />
                <span>Book Fitting</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OutfitVectorRenderer({ garment, fabric, lapel, pocketSquare, shoulderFactor = 1.0 }) {
  const baseColor = fabric.hex;
  const accentColor = fabric.accent;
  const baseWidth = 340 * shoulderFactor;
  const baseHeight = 440;

  if (garment.id === 'suit') {
    return (
      <svg width={baseWidth} height={baseHeight} viewBox="0 0 340 440" fill="none" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="50%" stopColor={baseColor} />
            <stop offset="100%" stopColor="#090A0D" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="lapelGrad" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={baseColor} />
          </linearGradient>
        </defs>
        <polygon points="135,40 170,110 205,40 170,60" fill="#FFFFFF" />
        <polygon points="163,65 177,65 174,185 170,195 166,185" fill="#1F2937" opacity="0.9" />
        <path d="M 50 60 C 90 40, 250 40, 290 60 C 315 110, 310 320, 295 420 C 240 435, 100 435, 45 420 C 30 320, 25 110, 50 60 Z" fill="url(#suitGrad)" />
        <path d="M 50 60 Q 90 85 90 190" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M 290 60 Q 250 85 250 190" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeDasharray="3 3" />

        {lapel === 'Peak Lapel' ? (
          <>
            <path d="M 125 50 L 72 135 L 120 155 L 165 240 L 140 240 L 110 140 L 125 50 Z" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <path d="M 215 50 L 268 135 L 220 155 L 175 240 L 200 240 L 230 140 L 215 50 Z" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          </>
        ) : lapel === 'Shawl Lapel' ? (
          <>
            <path d="M 130 50 Q 85 130 165 240 L 145 240 Q 95 130 130 50 Z" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <path d="M 210 50 Q 255 130 175 240 L 195 240 Q 245 130 210 50 Z" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          </>
        ) : (
          <>
            <path d="M 125 50 L 80 135 L 95 140 L 165 240 L 140 240 L 110 140 L 125 50 Z" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <path d="M 215 50 L 260 135 L 245 140 L 175 240 L 200 240 L 230 140 L 215 50 Z" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          </>
        )}

        {pocketSquare && (
          <g>
            <polygon points="78,168 88,152 98,168" fill="#FFFFFF" opacity="0.92" />
            <rect x="74" y="168" width="34" height="6" rx="2" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.25)" />
          </g>
        )}

        <circle cx="170" cy="255" r="6.5" fill="#1F2937" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <circle cx="170" cy="305" r="6.5" fill="#1F2937" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <rect x="65" y="320" width="60" height="7" rx="2" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.18)" />
        <rect x="215" y="320" width="60" height="7" rx="2" fill="url(#lapelGrad)" stroke="rgba(255,255,255,0.18)" />
      </svg>
    );
  }

  if (garment.id === 'bandhgala') {
    return (
      <svg width={baseWidth} height={baseHeight} viewBox="0 0 340 440" fill="none">
        <defs>
          <linearGradient id="bandhGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="60%" stopColor={baseColor} />
            <stop offset="100%" stopColor="#090A0D" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path d="M 125 45 Q 170 38 215 45 L 212 75 Q 170 70 128 75 Z" fill={accentColor} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <path d="M 50 68 C 90 48, 250 48, 290 68 C 315 115, 308 330, 295 425 C 240 440, 100 440, 45 425 C 32 330, 25 115, 50 68 Z" fill="url(#bandhGrad)" />
        <rect x="166" y="75" width="8" height="340" fill={accentColor} stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        {[95, 135, 175, 215, 255, 295, 335].map((y) => (
          <circle key={y} cx="170" cy={y} r="6" fill="#E5E7EB" stroke="#4B5563" strokeWidth="1.5" />
        ))}
        <rect x="76" y="160" width="36" height="5" rx="2" fill="rgba(255,255,255,0.5)" />
        <polygon points="80,160 88,145 96,160" fill="#FFFFFF" />
      </svg>
    );
  }

  if (garment.id === 'kurta') {
    return (
      <svg width={baseWidth} height={baseHeight} viewBox="0 0 340 440" fill="none">
        <defs>
          <linearGradient id="kurtaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={baseColor} />
          </linearGradient>
        </defs>
        <path d="M 130 42 Q 170 36 210 42 L 208 68 Q 170 64 132 68 Z" fill={accentColor} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <path d="M 52 64 C 95 48, 245 48, 288 64 C 305 130, 312 360, 305 440 L 35 440 C 28 360, 35 130, 52 64 Z" fill="url(#kurtaGrad)" />
        <rect x="164" y="68" width="12" height="150" fill={accentColor} stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
        {[85, 115, 145, 175].map((y) => (
          <circle key={y} cx="170" cy={y} r="4.5" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1" />
        ))}
      </svg>
    );
  }

  if (garment.id === 'shirt') {
    return (
      <svg width={baseWidth} height={baseHeight} viewBox="0 0 340 440" fill="none">
        <defs>
          <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={baseColor} />
          </linearGradient>
        </defs>
        <polygon points="120,40 170,95 145,105 130,55" fill={accentColor} stroke="rgba(255,255,255,0.3)" />
        <polygon points="220,40 170,95 195,105 210,55" fill={accentColor} stroke="rgba(255,255,255,0.3)" />
        <path d="M 60 60 C 95 45, 245 45, 280 60 C 298 120, 290 340, 280 430 C 220 440, 120 440, 60 430 C 50 340, 42 120, 60 60 Z" fill="url(#shirtGrad)" />
        <rect x="163" y="95" width="14" height="330" fill={accentColor} stroke="rgba(255,255,255,0.2)" />
        {[120, 160, 200, 240, 280, 320, 360].map((y) => (
          <circle key={y} cx="170" cy={y} r="4" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1" />
        ))}
      </svg>
    );
  }

  return (
    <svg width={baseWidth} height={baseHeight} viewBox="0 0 340 440" fill="none">
      <defs>
        <linearGradient id="blouseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} />
          <stop offset="100%" stopColor={baseColor} />
        </linearGradient>
      </defs>
      <path d="M 68 70 C 100 50, 130 50, 140 85 C 150 110, 190 110, 200 85 C 210 50, 240 50, 272 70 C 285 130, 280 260, 260 270 C 210 278, 130 278, 80 270 C 60 260, 55 130, 68 70 Z" fill="url(#blouseGrad)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
      <path d="M 136 82 C 148 106, 192 106, 204 82" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
    </svg>
  );
}
