import { useState, useRef, useEffect, useCallback } from 'react';
import { FilesetResolver, PoseLandmarker, ImageSegmenter } from '@mediapipe/tasks-vision';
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

const FALLBACK_WARDROBE = window.TailorTryOnCore?.GARMENT_WARDROBE || [];

export const TRYON_GARMENTS = FALLBACK_WARDROBE;
export const TRYON_FABRICS = (FALLBACK_WARDROBE[0]?.colors || []).map(([tag, hex], idx) => ({
  id: `swatch-${idx}`,
  name: tag,
  tag,
  hex,
  price: 1250,
}));

const CATEGORIES = [
  'All',
  'Formals & Suits',
  'Ethnic & Festive',
  'Shirts & Casuals',
  'Jackets & Knitwear',
  'Women & Bridal',
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function ARCameraTryOn({ onSelectLook, initialGarmentId = 'suit' }) {
  const engine = window.TailorTryOnCore;
  const wardrobe = engine?.GARMENT_WARDROBE || FALLBACK_WARDROBE;

  const findGarment = (id) =>
    wardrobe.find((g) => g.id === id || g.slug === id) || wardrobe[0];

  const [mode, setMode] = useState('upload'); // 'camera' | 'upload' | 'mannequin'
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [facingMode, setFacingMode] = useState('user');

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedGarment, setSelectedGarment] = useState(() => findGarment(initialGarmentId));
  const [selectedColorTuple, setSelectedColorTuple] = useState(
    () => findGarment(initialGarmentId)?.colors?.[0] || ['Original', '#1B2D4F', 'none', 0]
  );
  const [selectedLapel, setSelectedLapel] = useState(
    () => findGarment(initialGarmentId)?.defaultLapel || 'Notch Lapel'
  );
  const [assetsLoaded, setAssetsLoaded] = useState(false);

  // Uploaded photo + AI segmentation state
  const [uploadedImage, setUploadedImage] = useState(null);
  const [cutoutStudioBg, setCutoutStudioBg] = useState(true);
  const [poseModelReady, setPoseModelReady] = useState(false);
  const [poseStatus, setPoseStatus] = useState('loading'); // 'loading' | 'searching' | 'locked' | 'error'
  const [estimatedSize, setEstimatedSize] = useState('M (40")');

  // Fine-tune calibration sliders
  const [scale, setScale] = useState(1.0);
  const [offsetY, setOffsetY] = useState(0);
  const [shoulderFactor, setShoulderFactor] = useState(1.0);
  const [mirrored, setMirrored] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(false);

  // Multi-look comparison & active modal
  const [savedLooks, setSavedLooks] = useState([]);
  const [capturedSnapshot, setCapturedSnapshot] = useState(null);
  const [capturedMeta, setCapturedMeta] = useState(null);

  const videoRef = useRef(null);
  const uploadImgRef = useRef(null);
  const containerRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const streamRef = useRef(null);

  const landmarkerRef = useRef(null);
  const segmenterRef = useRef(null);
  const runningModeRef = useRef('VIDEO');
  const segRunningModeRef = useRef('IMAGE');
  const smoothedPoseRef = useRef(null);
  const segMaskRef = useRef(null);
  const segBgBufferRef = useRef(null);
  const segHashRef = useRef('');
  const tempGarmentCanvasRef = useRef(null);
  const latestGeomRef = useRef(null);

  // Sync garment if URL query changes
  useEffect(() => {
    const match = findGarment(initialGarmentId);
    if (match && match.id !== selectedGarment?.id) {
      setSelectedGarment(match);
      setSelectedColorTuple(match.colors?.[0]);
      setSelectedLapel(match.defaultLapel);
    }
  }, [initialGarmentId]);

  // Preload all 16 transparent studio PNGs cleanly
  useEffect(() => {
    let active = true;
    if (engine?.preloadAllGarments) {
      engine.preloadAllGarments().then(() => {
        if (active) setAssetsLoaded(true);
      });
    }
    return () => {
      active = false;
    };
  }, [engine]);

  // Initialize MediaPipe PoseLandmarker + ImageSegmenter (for portrait background cutout)
  useEffect(() => {
    let cancelled = false;
    async function initModels() {
      try {
        const vision = await FilesetResolver.forVisionTasks('/mediapipe-wasm');
        const poseUrl =
          'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
        const segUrl =
          'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';

        let lm;
        try {
          lm = await PoseLandmarker.createFromOptions(vision, {
            baseOptions: { modelAssetPath: poseUrl, delegate: 'GPU' },
            runningMode: 'VIDEO',
            numPoses: 1,
          });
        } catch {
          lm = await PoseLandmarker.createFromOptions(vision, {
            baseOptions: { modelAssetPath: poseUrl, delegate: 'CPU' },
            runningMode: 'VIDEO',
            numPoses: 1,
          });
        }

        let seg = null;
        try {
          seg = await ImageSegmenter.createFromOptions(vision, {
            baseOptions: { modelAssetPath: segUrl, delegate: 'GPU' },
            runningMode: 'IMAGE',
            outputConfidenceMasks: true,
          });
        } catch {
          try {
            seg = await ImageSegmenter.createFromOptions(vision, {
              baseOptions: { modelAssetPath: segUrl, delegate: 'CPU' },
              runningMode: 'IMAGE',
              outputConfidenceMasks: true,
            });
          } catch {
            seg = null;
          }
        }

        if (cancelled) {
          lm.close();
          seg?.close();
          return;
        }
        landmarkerRef.current = lm;
        segmenterRef.current = seg;
        runningModeRef.current = 'VIDEO';
        segRunningModeRef.current = 'IMAGE';
        setPoseModelReady(true);
        setPoseStatus('searching');
      } catch (err) {
        console.warn('MediaPipe init fallback:', err);
        if (!cancelled) setPoseStatus('error');
      }
    }
    initModels();
    return () => {
      cancelled = true;
      try { landmarkerRef.current?.close(); } catch {}
      try { segmenterRef.current?.close(); } catch {}
    };
  }, []);

  // Camera Lifecycle
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError('');
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch {
      setCameraError('Camera access denied or unavailable. Upload a portrait photo or try Studio 3D view.');
      setCameraActive(false);
    }
  }, [facingMode, stopCamera]);

  useEffect(() => {
    if (mode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [mode, startCamera, stopCamera]);

  // Run pose + segmentation on uploaded portrait photo
  useEffect(() => {
    if (mode !== 'upload' || !uploadedImage || !uploadImgRef.current || !poseModelReady) return;
    const imgEl = uploadImgRef.current;

    const analyzePhoto = async () => {
      if (!imgEl.naturalWidth) return;
      const lm = landmarkerRef.current;
      const seg = segmenterRef.current;

      if (lm) {
        try {
          if (runningModeRef.current !== 'IMAGE') {
            await lm.setOptions({ runningMode: 'IMAGE' });
            runningModeRef.current = 'IMAGE';
          }
          const res = lm.detect(imgEl);
          if (res?.landmarks?.[0]?.length >= 25) {
            smoothedPoseRef.current = res.landmarks[0];
            setPoseStatus('locked');
          } else {
            smoothedPoseRef.current = null;
            setPoseStatus('searching');
          }
        } catch (e) {
          console.warn('Static pose detection error:', e);
        }
      }

      if (seg) {
        try {
          const segRes = seg.segment(imgEl);
          const conf = segRes?.confidenceMasks?.[0];
          if (conf) {
            const floatData = new Float32Array(conf.getAsFloat32Array());
            segMaskRef.current = { width: conf.width, height: conf.height, data: floatData };
            segHashRef.current = `${uploadedImage.slice(0, 48)}_${conf.width}x${conf.height}`;
            segBgBufferRef.current = null; // force fresh studio cutout buffer
            conf.close?.();
          }
          segRes?.close?.();
        } catch (e) {
          console.warn('Image segmentation fallback:', e);
        }
      }
    };

    if (imgEl.complete && imgEl.naturalWidth) analyzePhoto();
    else imgEl.onload = analyzePhoto;
  }, [mode, uploadedImage, poseModelReady]);

  // Render Loop: Background / Portrait + Anatomical Mesh Garment
  useEffect(() => {
    let rafId = 0;
    let lastVideoTime = -1;

    const renderFrame = async () => {
      const container = containerRef.current;
      const canvas = overlayCanvasRef.current;
      if (!container || !canvas || !engine) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const W = container.clientWidth;
      const H = container.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      let srcW = W;
      let srcH = H;
      const isCam = mode === 'camera' && cameraActive && videoRef.current?.readyState >= 2;
      const isImg = mode === 'upload' && uploadedImage && uploadImgRef.current?.naturalWidth;

      if (isCam) {
        srcW = videoRef.current.videoWidth;
        srcH = videoRef.current.videoHeight;
        const lm = landmarkerRef.current;
        if (lm && videoRef.current.currentTime !== lastVideoTime) {
          lastVideoTime = videoRef.current.currentTime;
          try {
            if (runningModeRef.current !== 'VIDEO') {
              await lm.setOptions({ runningMode: 'VIDEO' });
              runningModeRef.current = 'VIDEO';
            }
            const res = lm.detectForVideo(videoRef.current, performance.now());
            if (res?.landmarks?.[0]?.length >= 25) {
              const raw = res.landmarks[0];
              if (!smoothedPoseRef.current) {
                smoothedPoseRef.current = raw.map((p) => ({ ...p }));
              } else {
                for (let i = 0; i < raw.length; i++) {
                  smoothedPoseRef.current[i] = {
                    x: lerp(smoothedPoseRef.current[i].x, raw[i].x, 0.35),
                    y: lerp(smoothedPoseRef.current[i].y, raw[i].y, 0.35),
                    visibility: raw[i].visibility,
                  };
                }
              }
              setPoseStatus((prev) => (prev !== 'locked' ? 'locked' : prev));
            } else {
              smoothedPoseRef.current = null;
              setPoseStatus((prev) => (prev === 'locked' ? 'searching' : prev));
            }
          } catch {}
        }
      } else if (isImg) {
        srcW = uploadImgRef.current.naturalWidth;
        srcH = uploadImgRef.current.naturalHeight;

        // If Studio Cutout BG is enabled for uploaded portrait, draw clean segmented person over soft boutique wall!
        if (cutoutStudioBg && segMaskRef.current) {
          if (!segBgBufferRef.current || segBgBufferRef.current.w !== W || segBgBufferRef.current.h !== H) {
            const pCanvas = document.createElement('canvas');
            pCanvas.width = W;
            pCanvas.height = H;
            const pctx = pCanvas.getContext('2d');

            // Soft sunlit boutique fitting-room backdrop
            const bgGrad = pctx.createLinearGradient(0, 0, 0, H);
            bgGrad.addColorStop(0, '#F3F0EA');
            bgGrad.addColorStop(0.65, '#E7E2D8');
            bgGrad.addColorStop(1, '#DCD5C8');
            pctx.fillStyle = bgGrad;
            pctx.fillRect(0, 0, W, H);

            // Subtle architectural vertical panels & warm key light
            const glow = pctx.createRadialGradient(W * 0.5, H * 0.35, 30, W * 0.5, H * 0.35, W * 0.65);
            glow.addColorStop(0, 'rgba(255,255,255,0.65)');
            glow.addColorStop(1, 'rgba(255,255,255,0)');
            pctx.fillStyle = glow;
            pctx.fillRect(0, 0, W, H);

            // Draw user masked cleanly with soft alpha edges
            const img = uploadImgRef.current;
            const coverScale = Math.max(W / srcW, H / srcH);
            const renW = srcW * coverScale;
            const renH = srcH * coverScale;
            const offX = (W - renW) * 0.5;
            const offY = (H - renH) * 0.5;

            const personBuf = document.createElement('canvas');
            personBuf.width = W;
            personBuf.height = H;
            const pb = personBuf.getContext('2d');
            pb.drawImage(img, offX, offY, renW, renH);

            const mask = segMaskRef.current;
            const mc = document.createElement('canvas');
            mc.width = mask.width;
            mc.height = mask.height;
            const mctx = mc.getContext('2d');
            const mData = mctx.createImageData(mask.width, mask.height);
            const md = mData.data;
            for (let i = 0; i < mask.data.length; i++) {
              const a = Math.max(0, Math.min(1, (mask.data[i] - 0.32) / 0.38));
              const k = i * 4;
              md[k] = 255;
              md[k + 1] = 255;
              md[k + 2] = 255;
              md[k + 3] = Math.round(a * 255);
            }
            mctx.putImageData(mData, 0, 0);

            pb.save();
            pb.globalCompositeOperation = 'destination-in';
            pb.filter = 'blur(1.4px)';
            pb.drawImage(mc, offX, offY, renW, renH);
            pb.restore();

            pctx.shadowColor = 'rgba(0, 0, 0, 0.20)';
            pctx.shadowBlur = 24;
            pctx.drawImage(personBuf, 0, 0);
            segBgBufferRef.current = { canvas: pCanvas, w: W, h: H };
          }
          ctx.drawImage(segBgBufferRef.current.canvas, 0, 0, W, H);
        }
      }

      const pose = (isCam || isImg) ? smoothedPoseRef.current : null;
      const shouldMirror = isCam && mirrored && facingMode === 'user';
      const geom = engine.buildPoseGeometry(pose, srcW, srcH, W, H, shouldMirror, {
        scale,
        offsetY,
        shoulderFactor,
      });

      if (!isCam && !isImg) geom.isRealPerson = false;
      else geom.isRealPerson = true;

      if (geom.rawLandmarks) {
        setEstimatedSize((prev) => (prev !== geom.estimatedSize ? geom.estimatedSize : prev));
      }
      latestGeomRef.current = geom;

      if (!tempGarmentCanvasRef.current) {
        tempGarmentCanvasRef.current = document.createElement('canvas');
      }

      if (selectedGarment) {
        engine.renderAnatomicalGarment(ctx, geom, selectedGarment, selectedColorTuple, {
          showSkeleton,
          tempCanvas: tempGarmentCanvasRef.current,
        });
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    engine,
    mode,
    cameraActive,
    uploadedImage,
    cutoutStudioBg,
    selectedGarment,
    selectedColorTuple,
    assetsLoaded,
    scale,
    offsetY,
    shoulderFactor,
    mirrored,
    facingMode,
    showSkeleton,
  ]);

  const handleGarmentChange = (g) => {
    setSelectedGarment(g);
    setSelectedColorTuple(g.colors?.[0]);
    setSelectedLapel(g.defaultLapel || g.lapels?.[0]);
  };

  const processPhotoFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      smoothedPoseRef.current = null;
      segMaskRef.current = null;
      segBgBufferRef.current = null;
      setUploadedImage(ev.target.result);
      setMode('upload');
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUpload = (e) => {
    processPhotoFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) processPhotoFile(file);
  };

  // Capture composited PNG + save to comparison tray
  const handleCaptureSnapshot = () => {
    const container = containerRef.current;
    if (!container || !engine) return;
    const W = container.clientWidth || 720;
    const H = container.clientHeight || 560;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = W;
    outCanvas.height = H;
    const ctx = outCanvas.getContext('2d');

    const finishCapture = () => {
      if (latestGeomRef.current && selectedGarment) {
        engine.renderAnatomicalGarment(
          ctx,
          latestGeomRef.current,
          selectedGarment,
          selectedColorTuple,
          { showSkeleton: false }
        );
      }
      ctx.fillStyle = 'rgba(0, 47, 52, 0.90)';
      ctx.fillRect(14, H - 46, Math.min(340, W - 28), 32);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 12px Inter, sans-serif';
      ctx.fillText(
        `TailorConnect · ${selectedGarment?.name} (${selectedColorTuple?.[0]})`,
        24,
        H - 25
      );

      const dataUrl = outCanvas.toDataURL('image/png');
      const meta = {
        garment: selectedGarment,
        colorTuple: selectedColorTuple,
        lapel: selectedLapel,
        totalEstimate: Math.round((selectedGarment?.meters || 2.5) * 850 + (selectedGarment?.baseStitch || 950)),
        snapshot: dataUrl,
        id: Date.now(),
      };
      setCapturedSnapshot(dataUrl);
      setCapturedMeta(meta);
      setSavedLooks((prev) => [meta, ...prev.slice(0, 7)]);
    };

    if (mode === 'camera' && videoRef.current && cameraActive) {
      const vw = videoRef.current.videoWidth;
      const vh = videoRef.current.videoHeight;
      const coverScale = Math.max(W / vw, H / vh);
      const renW = vw * coverScale;
      const renH = vh * coverScale;
      const offX = (W - renW) * 0.5;
      const offY = (H - renH) * 0.5;

      ctx.save();
      if (mirrored && facingMode === 'user') {
        ctx.translate(W, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(videoRef.current, offX, offY, renW, renH);
      ctx.restore();
      finishCapture();
    } else if (mode === 'upload' && uploadImgRef.current) {
      if (cutoutStudioBg && segBgBufferRef.current) {
        ctx.drawImage(segBgBufferRef.current.canvas, 0, 0, W, H);
      } else {
        const img = uploadImgRef.current;
        const coverScale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
        const renW = img.naturalWidth * coverScale;
        const renH = img.naturalHeight * coverScale;
        const offX = (W - renW) * 0.5;
        const offY = (H - renH) * 0.5;
        ctx.drawImage(img, offX, offY, renW, renH);
      }
      finishCapture();
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#F7F9FA');
      grad.addColorStop(1, '#E5EAEE');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      finishCapture();
    }
  };

  const downloadImage = (url, name) => {
    if (!url) return;
    const link = document.createElement('a');
    link.download = `TailorConnect_${name}_TryOn.png`;
    link.href = url;
    link.click();
  };

  const filteredWardrobe =
    activeCategory === 'All'
      ? wardrobe
      : wardrobe.filter((g) => g.category === activeCategory);

  const colorObj = {
    name: selectedColorTuple?.[0] || 'Original',
    tag: selectedColorTuple?.[0] || 'Original',
    hex: selectedColorTuple?.[1] || '#1B2D4F',
  };
  const fabricPricePerM = selectedGarment?.category === 'Shirts & Casuals' ? 620 : 1150;
  const fabricCost = Math.round((selectedGarment?.meters || 2.5) * fabricPricePerM);
  const totalEstimate = fabricCost + (selectedGarment?.baseStitch || 950);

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
      {/* Header Bar */}
      <div
        style={{
          background: '#002F34',
          color: '#FFFFFF',
          padding: '15px 22px',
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
              width: 38,
              height: 38,
              borderRadius: '10px',
              background: '#3A77FF',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CameraIcon size={19} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 16, fontWeight: 700 }}>
                AI Pose-Tracked 3D Wardrobe Mirror
              </h3>
              <span
                style={{
                  background: poseStatus === 'locked' ? '#16794F' : 'rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '2px 9px',
                  borderRadius: 99,
                  letterSpacing: '0.05em',
                }}
              >
                {poseStatus === 'locked'
                  ? '33 LANDMARKS LOCKED'
                  : poseStatus === 'loading'
                  ? 'LOADING AI MODEL...'
                  : '16 PHOTOREALISTIC OUTFITS'}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: '#CBD5E1' }}>
              Upload your portrait photo or open live camera to switch across 16 real outfits &amp; shades instantly.
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.12)',
            padding: 4,
            borderRadius: 'var(--radius-pill)',
            display: 'flex',
            gap: 4,
            flexWrap: 'wrap',
          }}
        >
          <label
            style={{
              background: mode === 'upload' ? '#3A77FF' : 'transparent',
              color: '#FFFFFF',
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
            <span>{uploadedImage ? 'Change Photo' : 'Upload My Photo'}</span>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
          </label>

          <button
            type="button"
            onClick={() => setMode('camera')}
            style={{
              background: mode === 'camera' ? '#FFFFFF' : 'transparent',
              color: mode === 'camera' ? '#002F34' : '#E2E8F0',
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
            <span>Live Camera</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('mannequin')}
            style={{
              background: mode === 'mannequin' ? '#FFFFFF' : 'transparent',
              color: mode === 'mannequin' ? '#002F34' : '#E2E8F0',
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

      {/* Main Viewport + Wardrobe Drawer */}
      <div className="studio-grid" style={{ gap: 0 }}>
        {/* Left Viewport */}
        <div
          ref={containerRef}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{
            position: 'relative',
            background: '#111827',
            minHeight: 560,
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
                transform: mirrored && facingMode === 'user' ? 'scaleX(-1)' : 'none',
              }}
            />
          )}

          {mode === 'upload' && uploadedImage && (
            <img
              ref={uploadImgRef}
              src={uploadedImage}
              alt="Uploaded portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                position: 'absolute',
                inset: 0,
                opacity: cutoutStudioBg && segMaskRef.current ? 0 : 1,
              }}
            />
          )}

          {mode === 'mannequin' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 34%, #FBF9F5 0%, #E7E2D8 100%)',
              }}
            />
          )}

          {/* Upload Prompt Overlay when user is in Upload mode without photo yet */}
          {mode === 'upload' && !uploadedImage && (
            <div
              style={{
                position: 'relative',
                zIndex: 25,
                background: 'rgba(255, 255, 255, 0.96)',
                color: '#002F34',
                padding: '28px 26px',
                borderRadius: 'var(--radius-lg)',
                maxWidth: 380,
                textAlign: 'center',
                margin: 24,
                boxShadow: '0 24px 50px rgba(0,0,0,0.35)',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: '#EDF3FF',
                  color: '#3A77FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <UploadIcon size={24} />
              </div>
              <h4 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>
                Upload Your Photo to Try 16+ Outfits
              </h4>
              <p style={{ fontSize: 13, color: '#5C7A7D', lineHeight: 1.5, marginBottom: 18 }}>
                Upload any straight front portrait or half/full body photo. AI automatically aligns neck, shoulders &amp; sleeves and cuts out the background cleanly.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <label className="btn btn-primary btn-pill" style={{ cursor: 'pointer' }}>
                  <UploadIcon size={15} />
                  <span>Select Photo</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                </label>
                <button
                  type="button"
                  onClick={() => setMode('camera')}
                  className="btn btn-outline btn-pill"
                >
                  <CameraIcon size={15} />
                  <span>Use Camera</span>
                </button>
              </div>
            </div>
          )}

          {/* Pose-Tracked Garment Canvas */}
          <canvas
            ref={overlayCanvasRef}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 15,
            }}
          />

          {mode === 'camera' && cameraError && (
            <div
              style={{
                position: 'relative',
                zIndex: 26,
                background: 'rgba(0, 47, 52, 0.94)',
                color: '#FFFFFF',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                maxWidth: 360,
                textAlign: 'center',
                margin: 20,
              }}
            >
              <h4 style={{ color: '#FFFFFF', margin: '0 0 8px', fontSize: 16 }}>Camera Permission Needed</h4>
              <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.5, marginBottom: 16 }}>
                {cameraError}
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                <label className="btn btn-primary btn-sm btn-pill" style={{ cursor: 'pointer' }}>
                  Upload Photo Instead
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                </label>
                <button type="button" onClick={startCamera} className="btn btn-outline btn-sm btn-pill" style={{ background: '#FFFFFF' }}>
                  Retry Cam
                </button>
              </div>
            </div>
          )}

          {/* Top Left Fit Readout HUD */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              zIndex: 24,
              background: 'rgba(0, 47, 52, 0.86)',
              backdropFilter: 'blur(10px)',
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#FFFFFF',
            }}
          >
            <div style={{ fontSize: 10, textTransform: 'uppercase', color: '#23E5DB', fontWeight: 700, letterSpacing: '0.06em' }}>
              {poseStatus === 'locked' ? 'AI Pose + Mesh Fit Locked' : 'Photorealistic Wardrobe'}
            </div>
            <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>
              {selectedGarment?.name} ({selectedColorTuple?.[0]}) &bull; {estimatedSize}
            </div>
          </div>

          {/* Top Right Cutout Toggle on Uploaded Photo */}
          {mode === 'upload' && uploadedImage && (
            <button
              type="button"
              onClick={() => setCutoutStudioBg((v) => !v)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 25,
                background: cutoutStudioBg ? '#FFFFFF' : 'rgba(0,47,52,0.86)',
                color: cutoutStudioBg ? '#002F34' : '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 99,
                padding: '6px 12px',
                fontSize: 11.5,
                fontWeight: 700,
              }}
            >
              {cutoutStudioBg ? 'BG: Studio Cutout' : 'BG: Original Room'}
            </button>
          )}

          {/* Bottom Action Dock */}
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 25,
              background: 'rgba(0, 47, 52, 0.90)',
              backdropFilter: 'blur(12px)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              whiteSpace: 'nowrap',
            }}
          >
            {mode === 'camera' && (
              <>
                <button
                  type="button"
                  onClick={() => setFacingMode((f) => (f === 'user' ? 'environment' : 'user'))}
                  style={{ background: 'transparent', color: '#E2E8F0', fontSize: 11.5, fontWeight: 600, padding: '4px 6px' }}
                >
                  Flip Cam
                </button>
                <button
                  type="button"
                  onClick={() => setMirrored(!mirrored)}
                  title="Mirror Feed"
                  style={{ background: 'transparent', color: mirrored ? '#23E5DB' : '#94A3B8', padding: '4px 6px', display: 'flex' }}
                >
                  <Rotate360Icon size={15} />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowSkeleton(!showSkeleton)}
              style={{ background: 'transparent', color: showSkeleton ? '#23E5DB' : '#94A3B8', padding: '4px 6px', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 600 }}
            >
              <RulerIcon size={14} />
              <span>Nodes</span>
            </button>

            <button
              type="button"
              onClick={handleCaptureSnapshot}
              style={{
                background: '#3A77FF',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-pill)',
                padding: '7px 14px',
                fontSize: 12.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <CameraIcon size={14} />
              <span>Save &amp; Compare Look</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setScale(1.0);
                setOffsetY(0);
                setShoulderFactor(1.0);
              }}
              style={{ background: 'transparent', color: '#E2E8F0', fontSize: 11.5, fontWeight: 600, padding: '4px 6px' }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Right Controls: 16-Outfit Photorealistic Wardrobe */}
        <div style={{ padding: 20, background: '#FFFFFF', overflowY: 'auto', maxHeight: 700 }}>
          {/* 1. Category Filter Chips */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D', letterSpacing: '0.06em' }}>
                1. Choose Outfit ({filteredWardrobe.length})
              </label>
              <span style={{ fontSize: 11, color: '#3A77FF', fontWeight: 600 }}>Click to Change Live</span>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="olx-chip"
                  style={{
                    padding: '4px 10px',
                    fontSize: 11.5,
                    background: activeCategory === cat ? '#002F34' : '#F7F9FA',
                    color: activeCategory === cat ? '#FFFFFF' : '#002F34',
                    borderColor: activeCategory === cat ? '#002F34' : '#D8DFE6',
                    fontWeight: activeCategory === cat ? 700 : 500,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Thumbnail Garment Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(108px, 1fr))',
                gap: 8,
                maxHeight: 248,
                overflowY: 'auto',
                paddingRight: 2,
              }}
            >
              {filteredWardrobe.map((g) => {
                const active = selectedGarment?.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => handleGarmentChange(g)}
                    style={{
                      padding: '8px 6px',
                      borderRadius: 'var(--radius-sm)',
                      border: active ? '2px solid #3A77FF' : '1px solid #D8DFE6',
                      background: active ? '#EDF3FF' : '#FAFBFD',
                      color: '#002F34',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      textAlign: 'center',
                    }}
                  >
                    <img
                      src={g.img}
                      alt={g.name}
                      style={{ width: 54, height: 54, objectFit: 'contain' }}
                    />
                    <span style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.2 }}>
                      {g.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Fabric Dye Color Swatches */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D', letterSpacing: '0.06em' }}>
                2. Fabric Shade
              </label>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#002F34' }}>{selectedColorTuple?.[0]}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(selectedGarment?.colors || []).map((cTuple) => {
                const [cname, chex] = cTuple;
                const active = selectedColorTuple?.[0] === cname;
                return (
                  <button
                    key={cname}
                    type="button"
                    onClick={() => setSelectedColorTuple(cTuple)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: 8,
                      border: active ? '2px solid #3A77FF' : '1px solid #D8DFE6',
                      background: active ? '#EDF3FF' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                    }}
                  >
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        background: chex,
                        border: '1px solid rgba(0,0,0,0.2)',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 11.5, fontWeight: active ? 700 : 500, color: '#002F34' }}>
                      {cname}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Collar / Lapel Variant */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
              3. Tailoring Style
            </label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(selectedGarment?.lapels || []).map((lap) => {
                const active = selectedLapel === lap;
                return (
                  <button
                    key={lap}
                    type="button"
                    onClick={() => setSelectedLapel(lap)}
                    className="olx-chip"
                    style={{
                      fontSize: 11.5,
                      padding: '4px 10px',
                      background: active ? '#002F34' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#002F34',
                      borderColor: active ? '#002F34' : '#D8DFE6',
                      fontWeight: 600,
                    }}
                  >
                    {lap}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Fit Calibration Sliders */}
          <div style={{ background: '#F7F9FA', padding: 12, borderRadius: 8, border: '1px solid #E5EAEE', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D' }}>
                Fine-Tune Fit Calibration
              </span>
              <span style={{ fontSize: 11, color: '#3A77FF', fontWeight: 600 }}>Auto + Manual</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                  <span>Scale</span>
                  <strong className="num">{Math.round(scale * 100)}%</strong>
                </div>
                <input type="range" min="0.7" max="1.4" step="0.02" value={scale} onChange={(e) => setScale(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#3A77FF' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                  <span>Neck Y</span>
                  <strong className="num">{offsetY}px</strong>
                </div>
                <input type="range" min="-80" max="80" step="2" value={offsetY} onChange={(e) => setOffsetY(parseInt(e.target.value, 10))} style={{ width: '100%', accentColor: '#3A77FF' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                  <span>Shoulders</span>
                  <strong className="num">{Math.round(shoulderFactor * 100)}%</strong>
                </div>
                <input type="range" min="0.82" max="1.28" step="0.02" value={shoulderFactor} onChange={(e) => setShoulderFactor(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#3A77FF' }} />
              </div>
            </div>
          </div>

          {/* Quote & Commission CTA */}
          <div style={{ paddingTop: 12, borderTop: '1px solid #E5EAEE' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 10.5, textTransform: 'uppercase', color: '#5C7A7D', fontWeight: 700 }}>
                  Est. Bespoke Commission (Fabric + Stitch)
                </span>
                <div className="num" style={{ fontSize: 22, fontWeight: 800, color: '#002F34', lineHeight: 1.15 }}>
                  ₹ {totalEstimate.toLocaleString('en-IN')}
                </div>
              </div>
              <span className="badge badge--status-Ready">3-5 Days</span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onSelectLook && selectedGarment) {
                  onSelectLook({
                    garment: selectedGarment,
                    fabric: colorObj,
                    lapel: selectedLapel,
                    pocketSquare: true,
                    totalEstimate,
                    snapshot: capturedSnapshot || savedLooks[0]?.snapshot || null,
                  });
                }
              }}
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
            >
              <ScissorsIcon size={16} />
              <span>Stitch This Outfit With Tailor</span>
            </button>
          </div>
        </div>
      </div>

      {/* Saved Looks Side-by-Side Comparison Gallery */}
      {savedLooks.length > 0 && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '16px 22px', background: '#F7F9FA' }}>
          <div className="flex-between" style={{ marginBottom: 10 }}>
            <div>
              <strong style={{ fontSize: 14, color: '#002F34' }}>Your Tried Looks Comparison ({savedLooks.length})</strong>
              <span style={{ fontSize: 12, color: '#5C7A7D', marginLeft: 10 }}>Click any saved look to inspect, download, or order</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
            {savedLooks.map((look) => (
              <div
                key={look.id}
                onClick={() => {
                  setCapturedSnapshot(look.snapshot);
                  setCapturedMeta(look);
                }}
                style={{
                  minWidth: 140,
                  background: '#FFFFFF',
                  border: '1px solid #D8DFE6',
                  borderRadius: 8,
                  padding: 6,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <img
                  src={look.snapshot}
                  alt={look.garment?.name}
                  style={{ width: 128, height: 110, objectFit: 'cover', borderRadius: 6, display: 'block' }}
                />
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#002F34', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 128 }}>
                  {look.garment?.name}
                </div>
                <div style={{ fontSize: 10.5, color: '#5C7A7D' }}>{look.colorTuple?.[0]}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Snapshot Modal */}
      {capturedSnapshot && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ maxWidth: 480, textAlign: 'center' }}>
            <div className="flex-between" style={{ marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Saved Fitting Look</h3>
              <button type="button" onClick={() => setCapturedSnapshot(null)} style={{ background: 'none', padding: 4 }}>
                <CloseIcon size={18} />
              </button>
            </div>

            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 14, background: '#0F172A' }}>
              <img src={capturedSnapshot} alt="Captured 3D fit" style={{ width: '100%', display: 'block' }} />
            </div>

            <p style={{ fontSize: 13, color: '#2B4B4E', marginBottom: 16 }}>
              {(capturedMeta?.garment || selectedGarment)?.name} &bull; {(capturedMeta?.colorTuple || selectedColorTuple)?.[0]} &bull; {capturedMeta?.lapel || selectedLapel}
            </p>

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={() => downloadImage(capturedSnapshot, (capturedMeta?.garment || selectedGarment)?.slug || 'fit')}
                className="btn btn-outline"
                style={{ flex: 1 }}
              >
                <DownloadIcon size={15} />
                <span>Download Photo</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const snap = capturedSnapshot;
                  const meta = capturedMeta;
                  setCapturedSnapshot(null);
                  if (onSelectLook) {
                    onSelectLook({
                      garment: meta?.garment || selectedGarment,
                      fabric: { name: (meta?.colorTuple || selectedColorTuple)?.[0], tag: (meta?.colorTuple || selectedColorTuple)?.[0], hex: (meta?.colorTuple || selectedColorTuple)?.[1] },
                      lapel: meta?.lapel || selectedLapel,
                      pocketSquare: true,
                      totalEstimate: meta?.totalEstimate || totalEstimate,
                      snapshot: snap,
                    });
                  }
                }}
                className="btn btn-primary"
                style={{ flex: 1.2 }}
              >
                <ScissorsIcon size={15} />
                <span>Book Tailoring</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
