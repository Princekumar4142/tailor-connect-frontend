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

const SAMPLE_PORTRAITS = [
  { label: 'Formal Suit Model', src: '/images/catalog/suit.jpg', defaultGarmentId: 'suit' },
  { label: 'Bridal Blouse Model', src: '/images/catalog/blouse.jpg', defaultGarmentId: 'blouse' },
  { label: 'Nehru Bandi Model', src: '/images/catalog/bandi.jpg', defaultGarmentId: 'waistcoat' },
  { label: 'Casual Shirt Model', src: '/images/catalog/shirt.jpg', defaultGarmentId: 'shirt' },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Computes normalized lighting gain (0.85..1.05) from a source image/video so
 * rendered garments blend into indoor or bright lighting naturally.
 */
function sampleLightingGain(sourceEl, scratchCanvas) {
  try {
    const c = scratchCanvas || document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const sctx = c.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(sourceEl, 0, 0, 16, 16);
    const data = sctx.getImageData(4, 5, 8, 8).data;
    let sum = 0;
    const count = data.length / 4;
    for (let i = 0; i < data.length; i += 4) {
      sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    }
    const avgLuma = sum / Math.max(1, count); // 0..255
    return Math.max(0.84, Math.min(1.04, 0.78 + (avgLuma / 255) * 0.28));
  } catch {
    return 1.0;
  }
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
  const [segmenterReady, setSegmenterReady] = useState(false);
  const [poseStatus, setPoseStatus] = useState('loading'); // 'loading' | 'searching' | 'locked' | 'error'
  const [estimatedSize, setEstimatedSize] = useState('M (40")');
  const [photoTick, setPhotoTick] = useState(0);
  const [analyzingPhoto, setAnalyzingPhoto] = useState(false);
  const [showOriginalCompare, setShowOriginalCompare] = useState(false);

  // Fine-tune calibration sliders + interactive drag offset
  const [scale, setScale] = useState(1.0);
  const [offsetX, setOffsetX] = useState(0);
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
  const smoothedPoseRef = useRef(null);
  const missedPoseFramesRef = useRef(0);
  const dragAdjustRef = useRef(null);
  const segMaskRef = useRef(null);
  const segBgBufferRef = useRef(null);
  const lightingGainRef = useRef(1.0);
  const lightScratchRef = useRef(null);
  const analysisCanvasRef = useRef(null);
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

  // Load selected garment FIRST (~25ms), then warm up the rest in background
  useEffect(() => {
    let active = true;
    if (engine?.preloadPriority) {
      const { firstPromise, restPromise } = engine.preloadPriority(initialGarmentId);
      firstPromise.then(() => {
        if (active) setAssetsLoaded(true);
      });
      restPromise.then(() => {
        if (active) setPhotoTick((t) => t + 1);
      });
    } else if (engine?.preloadAllGarments) {
      engine.preloadAllGarments().then(() => {
        if (active) setAssetsLoaded(true);
      });
    }
    return () => {
      active = false;
    };
  }, [engine, initialGarmentId]);

  // Also ensure manually chosen garment is decoded immediately if still streaming
  useEffect(() => {
    if (!engine?.loadGarmentImage || !selectedGarment?.img) return;
    engine.loadGarmentImage(selectedGarment.img).then(() => {
      setPhotoTick((t) => t + 1);
    });
  }, [engine, selectedGarment]);

  // Fast Parallel Initialization of Local MediaPipe PoseLandmarker + Selfie Segmenter
  useEffect(() => {
    let cancelled = false;

    async function createPose(vision) {
      const localPose = '/mediapipe-models/pose_landmarker_lite.task';
      const fallbackPose =
        'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
      for (const path of [localPose, fallbackPose]) {
        for (const delegate of ['GPU', 'CPU']) {
          try {
            return await PoseLandmarker.createFromOptions(vision, {
              baseOptions: { modelAssetPath: path, delegate },
              runningMode: 'VIDEO',
              numPoses: 1,
            });
          } catch {}
        }
      }
      throw new Error('Pose model unavailable');
    }

    async function createSegmenter(vision) {
      const localSeg = '/mediapipe-models/selfie_segmenter.tflite';
      const fallbackSeg =
        'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';
      for (const path of [localSeg, fallbackSeg]) {
        for (const delegate of ['GPU', 'CPU']) {
          try {
            return await ImageSegmenter.createFromOptions(vision, {
              baseOptions: { modelAssetPath: path, delegate },
              runningMode: 'IMAGE',
              outputConfidenceMasks: true,
            });
          } catch {}
        }
      }
      return null;
    }

    async function initModels() {
      try {
        const vision = await FilesetResolver.forVisionTasks('/mediapipe-wasm');
        if (cancelled) return;

        // Launch both downloads in parallel; unlock Pose as soon as it resolves!
        const posePromise = createPose(vision).then((lm) => {
          if (cancelled) {
            lm.close();
            return;
          }
          landmarkerRef.current = lm;
          runningModeRef.current = 'VIDEO';
          setPoseModelReady(true);
          setPoseStatus('searching');
        });

        const segPromise = createSegmenter(vision).then((seg) => {
          if (cancelled) {
            seg?.close();
            return;
          }
          segmenterRef.current = seg;
          setSegmenterReady(true);
        });

        await Promise.all([posePromise, segPromise]);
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

  // Fast resized pose + segmentation + lighting match on uploaded/sample portrait photo
  useEffect(() => {
    if (mode !== 'upload' || !uploadedImage || !uploadImgRef.current) return;
    const imgEl = uploadImgRef.current;
    let cancelled = false;

    const analyzePhoto = async () => {
      if (!imgEl.naturalWidth || cancelled) return;
      setAnalyzingPhoto(true);
      lightingGainRef.current = sampleLightingGain(imgEl, lightScratchRef.current);

      // Downscale giant camera-roll images to max 720px so MediaPipe Pose + Cutout runs in ~50ms instead of seconds
      const nw = imgEl.naturalWidth;
      const nh = imgEl.naturalHeight;
      const maxDim = Math.max(nw, nh);
      let inferSource = imgEl;
      if (maxDim > 720) {
        const s = 720 / maxDim;
        const cw = Math.max(1, Math.round(nw * s));
        const ch = Math.max(1, Math.round(nh * s));
        const ac = analysisCanvasRef.current || document.createElement('canvas');
        ac.width = cw;
        ac.height = ch;
        ac.getContext('2d').drawImage(imgEl, 0, 0, cw, ch);
        analysisCanvasRef.current = ac;
        inferSource = ac;
      }

      const lm = landmarkerRef.current;
      const seg = segmenterRef.current;

      if (lm) {
        try {
          if (runningModeRef.current !== 'IMAGE') {
            await lm.setOptions({ runningMode: 'IMAGE' });
            runningModeRef.current = 'IMAGE';
          }
          const res = lm.detect(inferSource);
          if (!cancelled) {
            if (res?.landmarks?.[0]?.length >= 25) {
              smoothedPoseRef.current = res.landmarks[0];
              setPoseStatus('locked');
            } else {
              smoothedPoseRef.current = null;
              setPoseStatus('searching');
            }
            setPhotoTick((t) => t + 1);
          }
        } catch (e) {
          console.warn('Static pose detection error:', e);
        }
      }

      if (seg && !cancelled) {
        try {
          const segRes = seg.segment(inferSource);
          const conf = segRes?.confidenceMasks?.[0];
          if (conf && !cancelled) {
            const floatData = new Float32Array(conf.getAsFloat32Array());
            segMaskRef.current = { width: conf.width, height: conf.height, data: floatData };
            segBgBufferRef.current = null;
            conf.close?.();
            setPhotoTick((t) => t + 1);
          }
          segRes?.close?.();
        } catch (e) {
          console.warn('Image segmentation fallback:', e);
        }
      }

      if (!cancelled) setAnalyzingPhoto(false);
    };

    if (imgEl.complete && imgEl.naturalWidth) analyzePhoto();
    else imgEl.onload = analyzePhoto;

    return () => {
      cancelled = true;
    };
  }, [mode, uploadedImage, poseModelReady, segmenterReady]);

  // Shared canvas draw helper (runs continuously only in active Live Camera; on-demand in Photo/Studio modes!)
  const drawViewportFrame = useCallback(() => {
    const container = containerRef.current;
    const canvas = overlayCanvasRef.current;
    if (!container || !canvas || !engine) return;

    const W = container.clientWidth;
    const H = container.clientHeight;
    if (!W || !H) return;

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
    } else if (isImg) {
      srcW = uploadImgRef.current.naturalWidth;
      srcH = uploadImgRef.current.naturalHeight;

      // Studio Cutout Backdrop compositing (skipped during Before/After Compare original toggle)
      if (!showOriginalCompare && cutoutStudioBg && segMaskRef.current) {
        if (!segBgBufferRef.current || segBgBufferRef.current.w !== W || segBgBufferRef.current.h !== H) {
          const pCanvas = document.createElement('canvas');
          pCanvas.width = W;
          pCanvas.height = H;
          const pctx = pCanvas.getContext('2d');

          const bgGrad = pctx.createLinearGradient(0, 0, 0, H);
          bgGrad.addColorStop(0, '#FBF9F5');
          bgGrad.addColorStop(0.65, '#EFECE6');
          bgGrad.addColorStop(1, '#E3DCEB');
          pctx.fillStyle = bgGrad;
          pctx.fillRect(0, 0, W, H);

          const glow = pctx.createRadialGradient(W * 0.5, H * 0.35, 30, W * 0.5, H * 0.35, W * 0.65);
          glow.addColorStop(0, 'rgba(255,255,255,0.75)');
          glow.addColorStop(1, 'rgba(255,255,255,0)');
          pctx.fillStyle = glow;
          pctx.fillRect(0, 0, W, H);

          const img = uploadImgRef.current;
          const coverScale = Math.max(W / srcW, H / srcH);
          const renW = srcW * coverScale;
          const renH = srcH * coverScale;
          const offX = (W - renW) * 0.5;
          const offY = (H - renH) * 0.35;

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

          pctx.shadowColor = 'rgba(20, 14, 34, 0.20)';
          pctx.shadowBlur = 22;
          pctx.drawImage(personBuf, 0, 0);
          segBgBufferRef.current = { canvas: pCanvas, w: W, h: H };
        }
        ctx.drawImage(segBgBufferRef.current.canvas, 0, 0, W, H);
      }
    }

    if (!showOriginalCompare) {
      const pose = isCam || isImg ? smoothedPoseRef.current : null;
      const shouldMirror = isCam && mirrored && facingMode === 'user';
      const activeCoverPosY = isImg && cutoutStudioBg && segMaskRef.current ? 0.35 : 0.5;
      const geom = engine.buildPoseGeometry(pose, srcW, srcH, W, H, shouldMirror, {
        scale,
        offsetX,
        offsetY,
        shoulderFactor,
        coverPosY: activeCoverPosY,
      });

      geom.isRealPerson = Boolean(isCam || isImg);
      if (geom.rawLandmarks) {
        setEstimatedSize((prev) => (prev !== geom.estimatedSize ? geom.estimatedSize : prev));
      }
      latestGeomRef.current = geom;

      if (!tempGarmentCanvasRef.current) {
        tempGarmentCanvasRef.current = document.createElement('canvas');
      }

      if (selectedGarment) {
        const lapelLower = String(selectedLapel || '').toLowerCase();
        const fitTaperPx =
          lapelLower.includes('slim') || lapelLower.includes('peak') || lapelLower.includes('executive') || lapelLower.includes('princess')
            ? 10
            : lapelLower.includes('relaxed') || lapelLower.includes('boxy') || lapelLower.includes('drop')
            ? -8
            : 0;
        engine.renderAnatomicalGarment(ctx, geom, selectedGarment, selectedColorTuple, {
          showSkeleton,
          fitTaperPx,
          tempCanvas: tempGarmentCanvasRef.current,
          lightingGain: geom.isRealPerson ? lightingGainRef.current : 1.0,
        });
      }
    }

    ctx.restore();
  }, [
    engine,
    mode,
    cameraActive,
    uploadedImage,
    cutoutStudioBg,
    selectedGarment,
    selectedColorTuple,
    selectedLapel,
    scale,
    offsetX,
    offsetY,
    shoulderFactor,
    mirrored,
    facingMode,
    showSkeleton,
    showOriginalCompare,
  ]);

  // Continuous RAF ONLY when Live Camera is active; on-demand + ResizeObserver in Upload/Studio 3D modes
  useEffect(() => {
    if (mode !== 'camera' || !cameraActive) {
      drawViewportFrame();
      const el = containerRef.current;
      if (!el || typeof ResizeObserver === 'undefined') return undefined;
      const ro = new ResizeObserver(() => drawViewportFrame());
      ro.observe(el);
      return () => ro.disconnect();
    }

    let rafId = 0;
    let lastVideoTime = -1;
    let frameCounter = 0;
    let cancelled = false;

    const tickCamera = async () => {
      if (cancelled) return;
      const vid = videoRef.current;
      const lm = landmarkerRef.current;
      if (vid && vid.readyState >= 2 && lm && vid.currentTime !== lastVideoTime) {
        lastVideoTime = vid.currentTime;
        frameCounter += 1;
        if (frameCounter % 24 === 1) {
          lightingGainRef.current = sampleLightingGain(vid, lightScratchRef.current);
        }
        try {
          if (runningModeRef.current !== 'VIDEO') {
            await lm.setOptions({ runningMode: 'VIDEO' });
            runningModeRef.current = 'VIDEO';
          }
          const res = lm.detectForVideo(vid, performance.now());
          if (res?.landmarks?.[0]?.length >= 25) {
            missedPoseFramesRef.current = 0;
            const raw = res.landmarks[0];
            if (!smoothedPoseRef.current) {
              smoothedPoseRef.current = raw.map((p) => ({ ...p }));
            } else {
              for (let i = 0; i < raw.length; i++) {
                smoothedPoseRef.current[i] = {
                  x: lerp(smoothedPoseRef.current[i].x, raw[i].x, 0.32),
                  y: lerp(smoothedPoseRef.current[i].y, raw[i].y, 0.32),
                  z: lerp(smoothedPoseRef.current[i].z ?? 0, raw[i].z ?? 0, 0.25),
                  visibility: raw[i].visibility,
                };
              }
            }
            setPoseStatus((prev) => (prev !== 'locked' ? 'locked' : prev));
          } else {
            missedPoseFramesRef.current += 1;
            if (missedPoseFramesRef.current > 10) {
              smoothedPoseRef.current = null;
              setPoseStatus((prev) => (prev === 'locked' ? 'searching' : prev));
            }
          }
        } catch {}
      }
      drawViewportFrame();
      rafId = requestAnimationFrame(tickCamera);
    };

    rafId = requestAnimationFrame(tickCamera);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [mode, cameraActive, drawViewportFrame, assetsLoaded, photoTick]);

  const handleGarmentChange = (g) => {
    setSelectedGarment(g);
    setSelectedColorTuple(g.colors?.[0]);
    setSelectedLapel(g.defaultLapel || g.lapels?.[0]);
  };

  const loadSamplePortrait = (sample) => {
    smoothedPoseRef.current = null;
    missedPoseFramesRef.current = 0;
    segMaskRef.current = null;
    segBgBufferRef.current = null;
    setOffsetX(0);
    setOffsetY(0);
    setShowOriginalCompare(false);
    setUploadedImage(sample.src);
    setMode('upload');
    const target = findGarment(sample.defaultGarmentId);
    if (target) handleGarmentChange(target);
  };

  const processPhotoFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      smoothedPoseRef.current = null;
      missedPoseFramesRef.current = 0;
      segMaskRef.current = null;
      segBgBufferRef.current = null;
      setOffsetX(0);
      setOffsetY(0);
      setShowOriginalCompare(false);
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
      if (!showOriginalCompare && latestGeomRef.current && selectedGarment) {
        engine.renderAnatomicalGarment(
          ctx,
          latestGeomRef.current,
          selectedGarment,
          selectedColorTuple,
          {
            showSkeleton: false,
            lightingGain: latestGeomRef.current.isRealPerson ? lightingGainRef.current : 1.0,
          }
        );
      }
      ctx.fillStyle = 'rgba(153, 27, 27, 0.94)';
      ctx.fillRect(14, H - 46, Math.min(340, W - 28), 32);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 12px Poppins, system-ui, sans-serif';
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
          background: 'linear-gradient(135deg, #991B1B 0%, #DC2626 100%)',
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
              background: 'rgba(203, 191, 129, 0.22)',
              border: '1px solid rgba(203, 191, 129, 0.45)',
              color: '#F5E7C3',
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
                {analyzingPhoto
                  ? 'FITTING GARMENT...'
                  : poseStatus === 'locked'
                  ? '33 LANDMARKS LOCKED'
                  : poseStatus === 'loading'
                  ? 'WARMING AI ENGINE...'
                  : '16 PHOTOREALISTIC OUTFITS'}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: '#E8DFF2' }}>
              Try instantly on sample models, upload your photo, or launch live camera.
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.14)',
            padding: 4,
            borderRadius: 'var(--radius-pill)',
            display: 'flex',
            gap: 4,
            flexWrap: 'wrap',
          }}
        >
          <label
            style={{
              background: mode === 'upload' ? '#FFFFFF' : 'transparent',
              color: mode === 'upload' ? '#991B1B' : '#FFFFFF',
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
              color: mode === 'camera' ? '#991B1B' : '#FEE2E2',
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
              color: mode === 'mannequin' ? '#991B1B' : '#FEE2E2',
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
        {/* Left Viewport (Supports pointer drag to micro-nudge outfit alignment) */}
        <div
          ref={containerRef}
          className="tryon-viewport"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onPointerDown={(e) => {
            if (e.target.closest('button, label, input')) return;
            if (!cameraActive && !uploadedImage && mode !== 'mannequin') return;
            dragAdjustRef.current = { x: e.clientX, y: e.clientY, ox: offsetX, oy: offsetY };
          }}
          onPointerMove={(e) => {
            const d = dragAdjustRef.current;
            if (!d) return;
            setOffsetX(Math.max(-90, Math.min(90, Math.round(d.ox + (e.clientX - d.x)))));
            setOffsetY(Math.max(-90, Math.min(90, Math.round(d.oy + (e.clientY - d.y)))));
          }}
          onPointerUp={() => { dragAdjustRef.current = null; }}
          onPointerCancel={() => { dragAdjustRef.current = null; }}
          style={{
            position: 'relative',
            background: '#111827',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRight: '1px solid var(--border)',
            cursor: cameraActive || uploadedImage || mode === 'mannequin' ? 'grab' : 'default',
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
                opacity: !showOriginalCompare && cutoutStudioBg && segMaskRef.current ? 0 : 1,
              }}
            />
          )}

          {mode === 'mannequin' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 34%, #FBF9F5 0%, #EAE3F0 100%)',
              }}
            />
          )}

          {/* Upload Prompt Overlay when user is in Upload mode without photo yet */}
          {mode === 'upload' && !uploadedImage && (
            <div
              style={{
                position: 'relative',
                zIndex: 25,
                background: 'rgba(255, 255, 255, 0.97)',
                color: '#991B1B',
                padding: '24px 22px',
                borderRadius: 'var(--radius-lg)',
                maxWidth: 420,
                textAlign: 'center',
                margin: 20,
                boxShadow: '0 24px 50px rgba(26, 14, 42, 0.42)',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: '#FEF2F2',
                  color: '#DC2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px',
                }}
              >
                <UploadIcon size={22} />
              </div>
              <h4 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 700, color: '#991B1B' }}>
                Upload Your Photo or Test a Sample Model
              </h4>
              <p style={{ fontSize: 12.5, color: '#61636D', lineHeight: 1.5, marginBottom: 14 }}>
                Select a straight front portrait — AI detects 33 pose landmarks, blends ambient lighting, and maps 16 outfits onto your frame.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
                <label className="btn btn-primary btn-pill" style={{ cursor: 'pointer' }}>
                  <UploadIcon size={15} />
                  <span>Select Your Photo</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                </label>
                <button
                  type="button"
                  onClick={() => setMode('camera')}
                  className="btn btn-outline btn-pill"
                >
                  <CameraIcon size={15} />
                  <span>Live Camera</span>
                </button>
              </div>

              <div style={{ borderTop: '1px solid #FDE2E2', paddingTop: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7D7563', marginBottom: 8 }}>
                  Instant 1-Click Sample Models
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  {SAMPLE_PORTRAITS.map((sp) => (
                    <button
                      key={sp.src}
                      type="button"
                      onClick={() => loadSamplePortrait(sp)}
                      style={{
                        border: '1px solid #FECACA',
                        borderRadius: 10,
                        padding: 4,
                        background: '#FAF8F4',
                        textAlign: 'center',
                        transition: 'transform 0.15s ease, border-color 0.15s ease',
                      }}
                    >
                      <img
                        src={sp.src}
                        alt={sp.label}
                        style={{ width: '100%', aspectRatio: '3 / 4', objectFit: 'cover', objectPosition: 'top', borderRadius: 7, display: 'block' }}
                      />
                      <span style={{ display: 'block', fontSize: 10, fontWeight: 600, color: '#991B1B', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {sp.label.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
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
                background: 'rgba(17, 24, 39, 0.94)',
                color: '#FFFFFF',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                maxWidth: 360,
                textAlign: 'center',
                margin: 20,
                border: '1px solid rgba(254, 202, 202, 0.25)',
              }}
            >
              <h4 style={{ color: '#FFFFFF', margin: '0 0 8px', fontSize: 16 }}>Camera Permission Needed</h4>
              <p style={{ fontSize: 13, color: '#E2E8F0', lineHeight: 1.5, marginBottom: 16 }}>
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
              background: 'rgba(15, 23, 42, 0.86)',
              backdropFilter: 'blur(10px)',
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#FFFFFF',
            }}
          >
            <div style={{ fontSize: 10, textTransform: 'uppercase', color: '#FDE68A', fontWeight: 700, letterSpacing: '0.06em' }}>
              {analyzingPhoto
                ? 'Scanning 33 Landmarks...'
                : poseStatus === 'locked'
                ? 'AI Pose + 3D Mesh Locked'
                : 'Photorealistic 3D Wardrobe'}
            </div>
            <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>
              {selectedGarment?.name} ({selectedColorTuple?.[0]}) &bull; {estimatedSize}
            </div>
          </div>

          {/* Top Right Cutout + Compare Toggles on Uploaded Photo */}
          {mode === 'upload' && uploadedImage && (
            <div style={{ position: 'absolute', top: 14, right: 14, zIndex: 25, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowOriginalCompare((v) => !v)}
                style={{
                  background: showOriginalCompare ? '#FDE68A' : 'rgba(15,23,42,0.86)',
                  color: showOriginalCompare ? '#141726' : '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.28)',
                  borderRadius: 99,
                  padding: '6px 12px',
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                {showOriginalCompare ? 'Viewing Original' : 'Compare Original'}
              </button>
              <button
                type="button"
                onClick={() => setCutoutStudioBg((v) => !v)}
                style={{
                  background: cutoutStudioBg ? '#FFFFFF' : 'rgba(15,23,42,0.86)',
                  color: cutoutStudioBg ? '#991B1B' : '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.28)',
                  borderRadius: 99,
                  padding: '6px 12px',
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                {cutoutStudioBg ? 'Studio BG' : 'Room BG'}
              </button>
            </div>
          )}

          {/* Bottom Action Dock */}
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 25,
              background: 'rgba(15, 23, 42, 0.90)',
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
                  style={{ background: 'transparent', color: '#E8DFF2', fontSize: 11.5, fontWeight: 600, padding: '4px 6px' }}
                >
                  Flip Cam
                </button>
                <button
                  type="button"
                  onClick={() => setMirrored(!mirrored)}
                  title="Mirror Feed"
                  style={{ background: 'transparent', color: mirrored ? '#CBBF81' : '#94A3B8', padding: '4px 6px', display: 'flex' }}
                >
                  <Rotate360Icon size={15} />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowSkeleton(!showSkeleton)}
              style={{ background: 'transparent', color: showSkeleton ? '#CBBF81' : '#CBD5E1', padding: '4px 6px', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 600 }}
            >
              <RulerIcon size={14} />
              <span>Nodes</span>
            </button>

            <button
              type="button"
              onClick={handleCaptureSnapshot}
              style={{
                background: '#DC2626',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-pill)',
                padding: '7px 14px',
                fontSize: 12.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              <CameraIcon size={14} />
              <span>Save &amp; Compare Look</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setScale(1.0);
                setOffsetX(0);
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
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#61636D', letterSpacing: '0.06em' }}>
                1. Choose Outfit ({filteredWardrobe.length})
              </label>
              <span style={{ fontSize: 11, color: '#DC2626', fontWeight: 600 }}>Click to Swap Live</span>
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
                    background: activeCategory === cat ? '#991B1B' : '#FAF8F4',
                    color: activeCategory === cat ? '#FFFFFF' : '#991B1B',
                    borderColor: activeCategory === cat ? '#991B1B' : '#FECACA',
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
                      border: active ? '2px solid #DC2626' : '1px solid #FECACA',
                      background: active ? '#FEF2F2' : '#FAF8F4',
                      color: '#991B1B',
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
                      loading="lazy"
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
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#61636D', letterSpacing: '0.06em' }}>
                2. Fabric Shade
              </label>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#991B1B' }}>{selectedColorTuple?.[0]}</span>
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
                      border: active ? '2px solid #DC2626' : '1px solid #FECACA',
                      background: active ? '#FEF2F2' : '#FFFFFF',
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
                    <span style={{ fontSize: 11.5, fontWeight: active ? 700 : 500, color: '#991B1B' }}>
                      {cname}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Collar / Lapel Variant */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#61636D', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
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
                      background: active ? '#991B1B' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#991B1B',
                      borderColor: active ? '#991B1B' : '#FECACA',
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
          <div style={{ background: '#FAF8F4', padding: 12, borderRadius: 10, border: '1px solid #FDE2E2', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', color: '#61636D' }}>
                Fine-Tune Fit Calibration
              </span>
              <span style={{ fontSize: 11, color: '#DC2626', fontWeight: 600 }}>Auto + Manual</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                  <span>Scale</span>
                  <strong className="num">{Math.round(scale * 100)}%</strong>
                </div>
                <input type="range" min="0.7" max="1.4" step="0.02" value={scale} onChange={(e) => setScale(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#DC2626' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                  <span>Neck Y</span>
                  <strong className="num">{offsetY}px</strong>
                </div>
                <input type="range" min="-80" max="80" step="2" value={offsetY} onChange={(e) => setOffsetY(parseInt(e.target.value, 10))} style={{ width: '100%', accentColor: '#DC2626' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                  <span>Shoulders</span>
                  <strong className="num">{Math.round(shoulderFactor * 100)}%</strong>
                </div>
                <input type="range" min="0.82" max="1.28" step="0.02" value={shoulderFactor} onChange={(e) => setShoulderFactor(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#DC2626' }} />
              </div>
            </div>
          </div>

          {/* Quote & Commission CTA */}
          <div style={{ paddingTop: 12, borderTop: '1px solid #FDE2E2' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 10.5, textTransform: 'uppercase', color: '#61636D', fontWeight: 700 }}>
                  Est. Bespoke Commission (Fabric + Stitch)
                </span>
                <div className="num" style={{ fontSize: 22, fontWeight: 800, color: '#991B1B', lineHeight: 1.15 }}>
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
        <div style={{ borderTop: '1px solid var(--border)', padding: '16px 22px', background: '#FAF8F4' }}>
          <div className="flex-between" style={{ marginBottom: 10 }}>
            <div>
              <strong style={{ fontSize: 14, color: '#991B1B' }}>Your Tried Looks Comparison ({savedLooks.length})</strong>
              <span style={{ fontSize: 12, color: '#61636D', marginLeft: 10 }}>Click any saved look to inspect, download, or order</span>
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
                  border: '1px solid #FECACA',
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
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#991B1B', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 128 }}>
                  {look.garment?.name}
                </div>
                <div style={{ fontSize: 10.5, color: '#61636D' }}>{look.colorTuple?.[0]}</div>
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
