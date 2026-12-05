import { useState, useRef, useEffect, useCallback } from 'react';
import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision';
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
  { id: 'navy-wool', name: 'Italian 120s Superfine Wool', hex: '#182845', highlight: '#2F4A78', shadow: '#0B1322', tag: 'Midnight Navy', price: 1450 },
  { id: 'obsidian-tux', name: 'Midnight Obsidian Satin', hex: '#17191E', highlight: '#333742', shadow: '#090A0D', tag: 'Obsidian Black', price: 1850 },
  { id: 'deep-plum', name: 'Royal Deep Plum Satin', hex: '#2A1B55', highlight: '#4C368A', shadow: '#140B2C', tag: 'Deep Plum', price: 1650 },
  { id: 'charcoal-tweed', name: 'Savile Row Charcoal', hex: '#34373D', highlight: '#525761', shadow: '#191B1F', tag: 'Charcoal Slate', price: 1350 },
  { id: 'steel-oxford', name: 'Egyptian Giza Oxford', hex: '#6488AA', highlight: '#89ACC9', shadow: '#3D5B78', tag: 'Steel Blue', price: 680 },
  { id: 'crisp-ivory', name: 'Irish Crisp Ivory Linen', hex: '#EAE6DD', highlight: '#F9F7F2', shadow: '#BFB8AA', tag: 'Pure Ivory', price: 820 },
  { id: 'emerald-velvet', name: 'Emerald Jade Velvet', hex: '#144437', highlight: '#246B57', shadow: '#09241D', tag: 'Deep Emerald', price: 1200 },
  { id: 'ruby-wine', name: 'Banarasi Crimson Silk', hex: '#7A1C2C', highlight: '#A82E42', shadow: '#420B15', tag: 'Crimson Wine', price: 1350 },
];

export const TRYON_GARMENTS = [
  {
    id: 'suit',
    name: 'Two-Piece Bespoke Suit',
    category: 'Formal / Business',
    defaultLapel: 'Peak Lapel',
    lapels: ['Peak Lapel', 'Notch Lapel', 'Shawl Lapel'],
    baseStitch: 2450,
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
    name: 'Handloom Silk Kurta',
    category: 'Festive',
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
    lapels: ['Cutaway Collar', 'Spread Collar', 'Button-Down'],
    baseStitch: 480,
    meters: 1.8,
  },
  {
    id: 'blouse',
    name: 'Bridal Couture Blouse',
    category: 'Bridal / Saree',
    defaultLapel: 'Sweetheart Neck',
    lapels: ['Sweetheart Neck', 'Boat Neck', 'Deep-V Cut'],
    baseStitch: 750,
    meters: 1.0,
  },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function drawRoundedSleeve(ctx, x1, y1, x2, y2, w1, w2, fabric) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(x1, y1);
  ctx.rotate(angle);

  const grad = ctx.createLinearGradient(0, -w1, 0, w1);
  grad.addColorStop(0, fabric.shadow);
  grad.addColorStop(0.35, fabric.highlight);
  grad.addColorStop(0.75, fabric.hex);
  grad.addColorStop(1, fabric.shadow);

  ctx.beginPath();
  ctx.moveTo(0, -w1 * 0.55);
  ctx.quadraticCurveTo(len * 0.5, -lerp(w1, w2, 0.5) * 0.58, len, -w2 * 0.5);
  ctx.lineTo(len, w2 * 0.5);
  ctx.quadraticCurveTo(len * 0.5, lerp(w1, w2, 0.5) * 0.58, 0, w1 * 0.55);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Cuff highlight
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(len - 8, -w2 * 0.48, 4, w2 * 0.96);

  ctx.restore();
}

function renderGarmentOnCanvas(ctx, geom, garment, fabric, lapel, pocketSquare) {
  const {
    cx,
    cy,
    shW,
    hipW,
    torsoH,
    tilt,
    lShoulder,
    rShoulder,
    lElbow,
    rElbow,
    lWrist,
    rWrist,
    showSkeleton,
    rawLandmarks,
  } = geom;

  // 1. Draw articulated sleeves (behind torso shoulders/lapels)
  const isBlouse = garment.id === 'blouse';
  const sleeveReach = isBlouse ? 0.85 : 1.0;

  if (lShoulder && lElbow) {
    const endL = isBlouse || !lWrist
      ? { x: lerp(lShoulder.x, lElbow.x, sleeveReach), y: lerp(lShoulder.y, lElbow.y, sleeveReach) }
      : lElbow;
    drawRoundedSleeve(ctx, lShoulder.x, lShoulder.y + shW * 0.04, endL.x, endL.y, shW * 0.25, shW * 0.19, fabric);
    if (!isBlouse && lWrist) {
      drawRoundedSleeve(ctx, lElbow.x, lElbow.y, lWrist.x, lWrist.y, shW * 0.19, shW * 0.145, fabric);
    }
  }

  if (rShoulder && rElbow) {
    const endR = isBlouse || !rWrist
      ? { x: lerp(rShoulder.x, rElbow.x, sleeveReach), y: lerp(rShoulder.y, rElbow.y, sleeveReach) }
      : rElbow;
    drawRoundedSleeve(ctx, rShoulder.x, rShoulder.y + shW * 0.04, endR.x, endR.y, shW * 0.25, shW * 0.19, fabric);
    if (!isBlouse && rWrist) {
      drawRoundedSleeve(ctx, rElbow.x, rElbow.y, rWrist.x, rWrist.y, shW * 0.19, shW * 0.145, fabric);
    }
  }

  // 2. Main 3D-shaded Torso Silhouette
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  const halfTop = shW * 0.56;
  const halfWaist = Math.max(hipW * 0.46, shW * 0.44);
  const halfBot = garment.id === 'kurta' ? halfWaist * 1.16 : Math.max(hipW * 0.52, shW * 0.50);
  const bodyH =
    garment.id === 'blouse'
      ? torsoH * 0.62
      : garment.id === 'kurta'
      ? torsoH * 1.32
      : torsoH * 1.12;

  const torsoGrad = ctx.createLinearGradient(-halfTop, 0, halfTop, bodyH);
  torsoGrad.addColorStop(0, fabric.shadow);
  torsoGrad.addColorStop(0.28, fabric.hex);
  torsoGrad.addColorStop(0.5, fabric.highlight);
  torsoGrad.addColorStop(0.75, fabric.hex);
  torsoGrad.addColorStop(1, fabric.shadow);

  ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;

  ctx.beginPath();
  if (garment.id === 'blouse') {
    const neckDepth = lapel === 'Deep-V Cut' ? bodyH * 0.42 : lapel === 'Sweetheart Neck' ? bodyH * 0.34 : bodyH * 0.22;
    ctx.moveTo(-halfTop, shW * 0.03);
    ctx.lineTo(-shW * 0.2, -shW * 0.04);
    ctx.quadraticCurveTo(0, neckDepth, shW * 0.2, -shW * 0.04);
    ctx.lineTo(halfTop, shW * 0.03);
    ctx.quadraticCurveTo(halfTop * 0.96, bodyH * 0.55, halfWaist * 0.92, bodyH);
    ctx.lineTo(-halfWaist * 0.92, bodyH);
    ctx.quadraticCurveTo(-halfTop * 0.96, bodyH * 0.55, -halfTop, shW * 0.03);
  } else {
    ctx.moveTo(-halfTop, shW * 0.02);
    ctx.quadraticCurveTo(-shW * 0.28, -shW * 0.07, -shW * 0.16, -shW * 0.07);
    ctx.quadraticCurveTo(0, shW * 0.02, shW * 0.16, -shW * 0.07);
    ctx.quadraticCurveTo(shW * 0.28, -shW * 0.07, halfTop, shW * 0.02);
    ctx.bezierCurveTo(halfTop * 0.96, bodyH * 0.35, halfWaist * 0.95, bodyH * 0.62, halfBot, bodyH);
    ctx.quadraticCurveTo(0, bodyH + shW * 0.04, -halfBot, bodyH);
    ctx.bezierCurveTo(-halfWaist * 0.95, bodyH * 0.62, -halfTop * 0.96, bodyH * 0.35, -halfTop, shW * 0.02);
  }
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();

  // Clear shadow for interior detailing
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;

  // Subtle woven drape creases
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-halfTop * 0.72, shW * 0.05);
  ctx.quadraticCurveTo(-halfWaist * 0.58, bodyH * 0.45, -halfWaist * 0.62, bodyH * 0.92);
  ctx.moveTo(halfTop * 0.72, shW * 0.05);
  ctx.quadraticCurveTo(halfWaist * 0.58, bodyH * 0.45, halfWaist * 0.62, bodyH * 0.92);
  ctx.stroke();

  // Garment-specific tailoring details
  if (garment.id === 'suit') {
    // Inner crisp white dress shirt V
    ctx.beginPath();
    ctx.moveTo(-shW * 0.16, -shW * 0.06);
    ctx.lineTo(0, bodyH * 0.48);
    ctx.lineTo(shW * 0.16, -shW * 0.06);
    ctx.closePath();
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();

    // Inner silk tie
    ctx.beginPath();
    ctx.moveTo(-shW * 0.032, shW * 0.01);
    ctx.lineTo(shW * 0.032, shW * 0.01);
    ctx.lineTo(shW * 0.025, bodyH * 0.38);
    ctx.lineTo(0, bodyH * 0.43);
    ctx.lineTo(-shW * 0.025, bodyH * 0.38);
    ctx.closePath();
    ctx.fillStyle = '#0F172A';
    ctx.fill();

    // Lapels
    ctx.fillStyle = fabric.highlight;
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    const peakSpread = lapel === 'Peak Lapel' ? 0.32 : lapel === 'Shawl Lapel' ? 0.24 : 0.27;
    // Left lapel
    ctx.beginPath();
    ctx.moveTo(-shW * 0.16, -shW * 0.06);
    ctx.lineTo(-shW * peakSpread, bodyH * 0.18);
    ctx.lineTo(-shW * 0.19, bodyH * 0.22);
    ctx.lineTo(0, bodyH * 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Right lapel
    ctx.beginPath();
    ctx.moveTo(shW * 0.16, -shW * 0.06);
    ctx.lineTo(shW * peakSpread, bodyH * 0.18);
    ctx.lineTo(shW * 0.19, bodyH * 0.22);
    ctx.lineTo(0, bodyH * 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Pocket square on viewer right chest
    if (pocketSquare) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(shW * 0.2, bodyH * 0.25);
      ctx.lineTo(shW * 0.25, bodyH * 0.2);
      ctx.lineTo(shW * 0.31, bodyH * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = fabric.shadow;
      ctx.fillRect(shW * 0.19, bodyH * 0.25, shW * 0.13, 4);
    }

    // Center placket seam & 2 horn buttons
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.moveTo(0, bodyH * 0.48);
    ctx.lineTo(0, bodyH * 0.96);
    ctx.stroke();

    [0.54, 0.71].forEach((by) => {
      ctx.beginPath();
      ctx.arc(0, bodyH * by, Math.max(3.5, shW * 0.022), 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.stroke();
    });
  } else if (garment.id === 'bandhgala') {
    // High Mandarin stand collar
    ctx.fillStyle = fabric.highlight;
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-shW * 0.16, -shW * 0.09, shW * 0.32, shW * 0.095, 4);
    ctx.fill();
    ctx.stroke();

    // Center placket & 6 metallic buttons
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(-shW * 0.02, 0, shW * 0.04, bodyH * 0.92);
    [0.12, 0.26, 0.4, 0.54, 0.68, 0.82].forEach((by) => {
      ctx.beginPath();
      ctx.arc(0, bodyH * by, Math.max(3, shW * 0.02), 0, Math.PI * 2);
      ctx.fillStyle = '#E2E8F0';
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.stroke();
    });

    if (pocketSquare) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(shW * 0.19, bodyH * 0.24);
      ctx.lineTo(shW * 0.24, bodyH * 0.19);
      ctx.lineTo(shW * 0.3, bodyH * 0.24);
      ctx.closePath();
      ctx.fill();
    }
  } else if (garment.id === 'kurta') {
    // Nehru stand collar & embroidered placket
    ctx.fillStyle = fabric.highlight;
    ctx.beginPath();
    ctx.roundRect(-shW * 0.15, -shW * 0.08, shW * 0.3, shW * 0.08, 4);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-shW * 0.025, 0, shW * 0.05, bodyH * 0.36);

    [0.09, 0.18, 0.27, 0.35].forEach((by) => {
      ctx.beginPath();
      ctx.arc(0, bodyH * by, Math.max(2.5, shW * 0.015), 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    });
  } else if (garment.id === 'shirt') {
    // Spread / Cutaway Collar
    ctx.fillStyle = fabric.highlight;
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.beginPath();
    ctx.moveTo(-shW * 0.15, -shW * 0.07);
    ctx.lineTo(0, shW * 0.06);
    ctx.lineTo(-shW * 0.19, shW * 0.09);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(shW * 0.15, -shW * 0.07);
    ctx.lineTo(0, shW * 0.06);
    ctx.lineTo(shW * 0.19, shW * 0.09);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(-shW * 0.02, shW * 0.05, shW * 0.04, bodyH * 0.9);
    [0.14, 0.28, 0.42, 0.56, 0.7, 0.84].forEach((by) => {
      ctx.beginPath();
      ctx.arc(0, bodyH * by, Math.max(2.5, shW * 0.013), 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    });
  } else if (garment.id === 'blouse') {
    // Zari neck border & waist border
    ctx.strokeStyle = '#FFCE32';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-shW * 0.2, -shW * 0.04);
    ctx.quadraticCurveTo(0, lapel === 'Deep-V Cut' ? bodyH * 0.42 : bodyH * 0.34, shW * 0.2, -shW * 0.04);
    ctx.stroke();
    ctx.fillStyle = '#FFCE32';
    ctx.fillRect(-halfWaist * 0.9, bodyH - 6, halfWaist * 1.8, 5);
  }

  ctx.restore();

  // 3. Optional Real-Time Skeletal Pose Nodes
  if (showSkeleton && rawLandmarks) {
    ctx.save();
    ctx.strokeStyle = 'rgba(35, 229, 219, 0.75)';
    ctx.lineWidth = 2;
    const pts = [lShoulder, rShoulder, lElbow, rElbow, lWrist, rWrist].filter(Boolean);
    if (lShoulder && rShoulder) {
      ctx.beginPath();
      ctx.moveTo(lShoulder.x, lShoulder.y);
      ctx.lineTo(rShoulder.x, rShoulder.y);
      ctx.stroke();
    }
    if (lShoulder && lElbow) {
      ctx.beginPath();
      ctx.moveTo(lShoulder.x, lShoulder.y);
      ctx.lineTo(lElbow.x, lElbow.y);
      if (lWrist) ctx.lineTo(lWrist.x, lWrist.y);
      ctx.stroke();
    }
    if (rShoulder && rElbow) {
      ctx.beginPath();
      ctx.moveTo(rShoulder.x, rShoulder.y);
      ctx.lineTo(rElbow.x, rElbow.y);
      if (rWrist) ctx.lineTo(rWrist.x, rWrist.y);
      ctx.stroke();
    }
    pts.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#23E5DB';
      ctx.fill();
      ctx.strokeStyle = '#002F34';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    ctx.restore();
  }
}

export default function ARCameraTryOn({ onSelectLook, initialGarmentId = 'suit' }) {
  const [mode, setMode] = useState('camera'); // 'camera' | 'upload' | 'mannequin'
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [facingMode, setFacingMode] = useState('user');

  const [selectedGarment, setSelectedGarment] = useState(
    TRYON_GARMENTS.find((g) => g.id === initialGarmentId) || TRYON_GARMENTS[0]
  );
  const [selectedFabric, setSelectedFabric] = useState(TRYON_FABRICS[0]);
  const [selectedLapel, setSelectedLapel] = useState(
    (TRYON_GARMENTS.find((g) => g.id === initialGarmentId) || TRYON_GARMENTS[0]).defaultLapel
  );
  const [pocketSquare] = useState(true);

  const [scale, setScale] = useState(1.0);
  const [offsetY, setOffsetY] = useState(0);
  const [shoulderFactor, setShoulderFactor] = useState(1.0);
  const [mirrored, setMirrored] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(true);

  // Real AI Pose Status
  const [poseStatus, setPoseStatus] = useState('loading'); // 'loading' | 'locked' | 'searching' | 'error'
  const [estimatedSize, setEstimatedSize] = useState('M (40")');

  const [uploadedImage, setUploadedImage] = useState(null);
  const [capturedSnapshot, setCapturedSnapshot] = useState(null);

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const uploadImgRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const streamRef = useRef(null);
  const landmarkerRef = useRef(null);
  const runningModeRef = useRef('VIDEO');
  const smoothedPoseRef = useRef(null);
  const latestGeomRef = useRef(null);

  // Sync garment when initialGarmentId changes via route query param
  useEffect(() => {
    const match = TRYON_GARMENTS.find((g) => g.id === initialGarmentId);
    if (match) {
      setSelectedGarment(match);
      setSelectedLapel(match.defaultLapel);
    }
  }, [initialGarmentId]);

  // Initialize MediaPipe PoseLandmarker once
  useEffect(() => {
    let cancelled = false;
    async function initPose() {
      try {
        setPoseStatus('loading');
        let vision;
        try {
          vision = await FilesetResolver.forVisionTasks('/mediapipe-wasm');
        } catch {
          vision = await FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm'
          );
        }

        const modelUrl =
          'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

        let lm;
        try {
          lm = await PoseLandmarker.createFromOptions(vision, {
            baseOptions: { modelAssetPath: modelUrl, delegate: 'GPU' },
            runningMode: 'VIDEO',
            numPoses: 1,
          });
        } catch {
          lm = await PoseLandmarker.createFromOptions(vision, {
            baseOptions: { modelAssetPath: modelUrl, delegate: 'CPU' },
            runningMode: 'VIDEO',
            numPoses: 1,
          });
        }

        if (cancelled) {
          lm.close();
          return;
        }
        landmarkerRef.current = lm;
        runningModeRef.current = 'VIDEO';
        setPoseStatus('searching');
      } catch (err) {
        console.warn('PoseLandmarker initialization fallback:', err);
        if (!cancelled) setPoseStatus('error');
      }
    }
    initPose();
    return () => {
      cancelled = true;
      if (landmarkerRef.current) {
        try {
          landmarkerRef.current.close();
        } catch {}
      }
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
    } catch (err) {
      setCameraError('Camera access denied or unavailable. Upload a portrait photo or use Studio 3D view.');
      setCameraActive(false);
      if (!uploadedImage) setMode('mannequin');
    }
  }, [facingMode, stopCamera, uploadedImage]);

  useEffect(() => {
    if (mode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [mode, startCamera, stopCamera]);

  // Run pose detection on uploaded photo
  useEffect(() => {
    if (mode !== 'upload' || !uploadedImage || !uploadImgRef.current) return;
    const imgEl = uploadImgRef.current;
    const runStaticPose = async () => {
      if (!landmarkerRef.current) return;
      try {
        if (runningModeRef.current !== 'IMAGE') {
          await landmarkerRef.current.setOptions({ runningMode: 'IMAGE' });
          runningModeRef.current = 'IMAGE';
        }
        const res = landmarkerRef.current.detect(imgEl);
        if (res?.landmarks?.[0]) {
          smoothedPoseRef.current = res.landmarks[0];
          setPoseStatus('locked');
        } else {
          smoothedPoseRef.current = null;
          setPoseStatus('searching');
        }
      } catch (e) {
        console.warn('Static pose error:', e);
      }
    };
    if (imgEl.complete) runStaticPose();
    else imgEl.onload = runStaticPose;
  }, [mode, uploadedImage, poseStatus === 'searching']);

  // Helper: map normalized landmark (x, y) to object-fit: cover canvas pixel coordinates
  const mapLandmark = (lm, srcW, srcH, viewW, viewH, shouldMirror) => {
    if (!lm) return null;
    const coverScale = Math.max(viewW / srcW, viewH / srcH);
    const renW = srcW * coverScale;
    const renH = srcH * coverScale;
    const offX = (viewW - renW) * 0.5;
    const offY = (viewH - renH) * 0.5;
    const nx = shouldMirror ? 1 - lm.x : lm.x;
    return {
      x: nx * renW + offX,
      y: lm.y * renH + offY,
      vis: lm.visibility ?? 1,
    };
  };

  // Real-time Pose Loop + Canvas Overlay Render
  useEffect(() => {
    let rafId = 0;
    let lastVideoTime = -1;

    const renderFrame = async () => {
      const container = containerRef.current;
      const canvas = overlayCanvasRef.current;
      if (!container || !canvas) {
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
                    x: lerp(smoothedPoseRef.current[i].x, raw[i].x, 0.34),
                    y: lerp(smoothedPoseRef.current[i].y, raw[i].y, 0.34),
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
      }

      let geom;
      const pose = (isCam || isImg) ? smoothedPoseRef.current : null;
      const shouldMirror = isCam && mirrored && facingMode === 'user';

      if (pose && pose[11] && pose[12] && (pose[11].visibility ?? 1) > 0.35 && (pose[12].visibility ?? 1) > 0.35) {
        const pt11 = mapLandmark(pose[11], srcW, srcH, W, H, shouldMirror);
        const pt12 = mapLandmark(pose[12], srcW, srcH, W, H, shouldMirror);
        const pt13 = mapLandmark(pose[13], srcW, srcH, W, H, shouldMirror);
        const pt14 = mapLandmark(pose[14], srcW, srcH, W, H, shouldMirror);
        const pt15 = mapLandmark(pose[15], srcW, srcH, W, H, shouldMirror);
        const pt16 = mapLandmark(pose[16], srcW, srcH, W, H, shouldMirror);
        const pt23 = mapLandmark(pose[23], srcW, srcH, W, H, shouldMirror);
        const pt24 = mapLandmark(pose[24], srcW, srcH, W, H, shouldMirror);

        // Keep left/right consistently ordered by viewer screen X
        const leftIs11 = pt11.x <= pt12.x;
        const shLeft = leftIs11 ? pt11 : pt12;
        const shRight = leftIs11 ? pt12 : pt11;
        const elLeft = leftIs11 ? pt13 : pt14;
        const elRight = leftIs11 ? pt14 : pt13;
        const wrLeft = leftIs11 ? pt15 : pt16;
        const wrRight = leftIs11 ? pt16 : pt15;

        const shW = Math.hypot(shRight.x - shLeft.x, shRight.y - shLeft.y) * shoulderFactor * scale;
        const cx = (shLeft.x + shRight.x) * 0.5;
        const cy = (shLeft.y + shRight.y) * 0.5 + offsetY;
        const tilt = Math.atan2(shRight.y - shLeft.y, shRight.x - shLeft.x);

        const hipsVisible = pt23 && pt24 && pt23.vis > 0.35 && pt24.vis > 0.35;
        const hipMidY = hipsVisible ? (pt23.y + pt24.y) * 0.5 : cy + shW * 1.42;
        const hipW = hipsVisible ? Math.hypot(pt24.x - pt23.x, pt24.y - pt23.y) * scale : shW * 0.88;
        const torsoH = Math.max(shW * 1.15, (hipMidY - (shLeft.y + shRight.y) * 0.5) * scale);

        // Update dynamic fit size badge from shoulder/frame ratio
        const ratio = shW / Math.max(1, W);
        const sizeLabel = ratio < 0.22 ? 'S (38")' : ratio < 0.30 ? 'M (40")' : ratio < 0.38 ? 'L (42")' : 'XL (44")';
        setEstimatedSize(sizeLabel);

        geom = {
          cx,
          cy,
          shW,
          hipW,
          torsoH,
          tilt,
          lShoulder: shLeft,
          rShoulder: shRight,
          lElbow: elLeft && elLeft.vis > 0.3 ? elLeft : null,
          rElbow: elRight && elRight.vis > 0.3 ? elRight : null,
          lWrist: wrLeft && wrLeft.vis > 0.25 ? wrLeft : null,
          rWrist: wrRight && wrRight.vis > 0.25 ? wrRight : null,
          showSkeleton,
          rawLandmarks: true,
        };
      } else {
        // Fallback articulated geometry when studio 3D or standing out of frame
        const shW = Math.min(W * 0.34, 195) * shoulderFactor * scale;
        const cx = W * 0.5;
        const cy = H * 0.34 + offsetY;
        const torsoH = shW * 1.42;
        geom = {
          cx,
          cy,
          shW,
          hipW: shW * 0.86,
          torsoH,
          tilt: 0,
          lShoulder: { x: cx - shW * 0.52, y: cy + shW * 0.04 },
          rShoulder: { x: cx + shW * 0.52, y: cy + shW * 0.04 },
          lElbow: { x: cx - shW * 0.65, y: cy + torsoH * 0.48 },
          rElbow: { x: cx + shW * 0.65, y: cy + torsoH * 0.48 },
          lWrist: { x: cx - shW * 0.69, y: cy + torsoH * 0.88 },
          rWrist: { x: cx + shW * 0.69, y: cy + torsoH * 0.88 },
          showSkeleton: false,
          rawLandmarks: false,
        };
      }

      latestGeomRef.current = geom;
      renderGarmentOnCanvas(ctx, geom, selectedGarment, selectedFabric, selectedLapel, pocketSquare);
      ctx.restore();

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    mode,
    cameraActive,
    uploadedImage,
    selectedGarment,
    selectedFabric,
    selectedLapel,
    pocketSquare,
    scale,
    offsetY,
    shoulderFactor,
    mirrored,
    facingMode,
    showSkeleton,
  ]);

  const handleGarmentChange = (g) => {
    setSelectedGarment(g);
    setSelectedLapel(g.lapels[0] || g.defaultLapel);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      smoothedPoseRef.current = null;
      setUploadedImage(ev.target.result);
      setMode('upload');
    };
    reader.readAsDataURL(file);
  };

  // Real composite snapshot: Background (object-fit: cover) + Tracked 3D Outfit
  const handleCaptureSnapshot = () => {
    const container = containerRef.current;
    if (!container) return;
    const W = container.clientWidth || 720;
    const H = container.clientHeight || 560;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = W;
    outCanvas.height = H;
    const ctx = outCanvas.getContext('2d');

    const drawOverlayAndFinish = () => {
      if (latestGeomRef.current) {
        renderGarmentOnCanvas(ctx, latestGeomRef.current, selectedGarment, selectedFabric, selectedLapel, pocketSquare);
      }
      ctx.fillStyle = 'rgba(0, 47, 52, 0.88)';
      ctx.fillRect(16, H - 50, 290, 34);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText(`TailorConnect 3D Fit · ${selectedGarment.name}`, 28, H - 28);
      setCapturedSnapshot(outCanvas.toDataURL('image/png'));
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
      drawOverlayAndFinish();
    } else if (mode === 'upload' && uploadImgRef.current) {
      const img = uploadImgRef.current;
      const coverScale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const renW = img.naturalWidth * coverScale;
      const renH = img.naturalHeight * coverScale;
      const offX = (W - renW) * 0.5;
      const offY = (H - renH) * 0.5;
      ctx.drawImage(img, offX, offY, renW, renH);
      drawOverlayAndFinish();
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#F7F9FA');
      grad.addColorStop(1, '#E5EAEE');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      drawOverlayAndFinish();
    }
  };

  const downloadSnapshot = () => {
    if (!capturedSnapshot) return;
    const link = document.createElement('a');
    link.download = `TailorConnect_${selectedGarment.id}_3D_fit.png`;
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
      {/* Studio Header Bar */}
      <div
        style={{
          background: '#002F34',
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
              borderRadius: '8px',
              background: '#3A77FF',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CameraIcon size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 16, fontWeight: 700 }}>
                AI Pose-Tracked 3D Outfit Mirror
              </h3>
              <span
                style={{
                  background: poseStatus === 'locked' ? '#16794F' : 'rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 99,
                  letterSpacing: '0.05em',
                }}
              >
                {poseStatus === 'locked'
                  ? '33 LANDMARKS LOCKED'
                  : poseStatus === 'loading'
                  ? 'LOADING AI MODEL...'
                  : 'READY TO TRACK'}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: '#CBD5E1' }}>
              Tracks your real shoulders, arms &amp; torso live in camera or uploaded portrait photo.
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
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

          <label
            style={{
              background: mode === 'upload' ? '#FFFFFF' : 'transparent',
              color: mode === 'upload' ? '#002F34' : '#E2E8F0',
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
            <span>Upload Photo</span>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
          </label>

          <button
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

      {/* Main Viewport + Controls */}
      <div className="studio-grid" style={{ gap: 0 }}>
        {/* Left Viewport */}
        <div
          ref={containerRef}
          style={{
            position: 'relative',
            background: '#0F172A',
            minHeight: 540,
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
              }}
            />
          )}

          {mode === 'mannequin' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 38%, #F8FAFC 0%, #E2E8F0 100%)',
              }}
            />
          )}

          {/* Real-time 2D/3D Garment & Pose Overlay Canvas */}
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
                zIndex: 25,
                background: 'rgba(0, 47, 52, 0.92)',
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
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                <button onClick={startCamera} className="btn btn-primary btn-sm btn-pill">
                  Retry Camera
                </button>
                <button onClick={() => setMode('mannequin')} className="btn btn-outline btn-sm btn-pill" style={{ background: '#FFFFFF' }}>
                  Studio 3D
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
              zIndex: 25,
              background: 'rgba(0, 47, 52, 0.85)',
              backdropFilter: 'blur(10px)',
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#FFFFFF',
            }}
          >
            <div style={{ fontSize: 10, textTransform: 'uppercase', color: '#23E5DB', fontWeight: 700, letterSpacing: '0.06em' }}>
              {poseStatus === 'locked' ? 'AI Body Tracking Active' : 'Interactive Fit'}
            </div>
            <div className="num" style={{ fontSize: 13.5, fontWeight: 600 }}>
              {selectedGarment.name} &bull; Est. Size: {estimatedSize}
            </div>
          </div>

          {/* Bottom Controls Toolbar */}
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 25,
              background: 'rgba(0, 47, 52, 0.88)',
              backdropFilter: 'blur(12px)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              whiteSpace: 'nowrap',
            }}
          >
            {mode === 'camera' && (
              <>
                <button
                  onClick={() => setFacingMode((f) => (f === 'user' ? 'environment' : 'user'))}
                  title="Switch Front/Back Camera"
                  style={{ background: 'transparent', color: '#E2E8F0', fontSize: 11.5, fontWeight: 600, padding: '4px 6px' }}
                >
                  Flip Cam
                </button>
                <button
                  onClick={() => setMirrored(!mirrored)}
                  title="Mirror Feed"
                  style={{ background: 'transparent', color: mirrored ? '#23E5DB' : '#94A3B8', padding: '4px 6px', display: 'flex' }}
                >
                  <Rotate360Icon size={15} />
                </button>
              </>
            )}

            <button
              onClick={() => setShowSkeleton(!showSkeleton)}
              title="Toggle Pose Landmarks"
              style={{ background: 'transparent', color: showSkeleton ? '#23E5DB' : '#94A3B8', padding: '4px 6px', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 600 }}
            >
              <RulerIcon size={14} />
              <span>Nodes</span>
            </button>

            <button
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
              <span>Capture Fit</span>
            </button>

            <button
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

        {/* Right Controls Panel */}
        <div style={{ padding: 24, background: '#FFFFFF', overflowY: 'auto', maxHeight: 680 }}>
          {/* 1. Garment */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D', letterSpacing: '0.06em', display: 'block', marginBottom: 8 }}>
              1. Select Tailored Garment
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
                      border: active ? '2px solid #3A77FF' : '1px solid #D8DFE6',
                      background: active ? '#EDF3FF' : '#FFFFFF',
                      color: '#002F34',
                      fontWeight: 600,
                      fontSize: 12.5,
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ lineHeight: 1.25 }}>{g.name}</div>
                    <span style={{ fontSize: 10.5, color: '#5C7A7D', fontWeight: 400 }}>{g.category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Cloth & Shade */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D', letterSpacing: '0.06em' }}>
                2. Fabric &amp; Shade
              </label>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#002F34' }}>{selectedFabric.name}</span>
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
                      border: active ? '2px solid #3A77FF' : '1px solid #D8DFE6',
                      background: active ? '#EDF3FF' : '#FFFFFF',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: fabric.hex,
                        border: '1px solid rgba(0,0,0,0.2)',
                      }}
                    />
                    <span style={{ fontSize: 10.5, fontWeight: active ? 700 : 500, color: '#002F34', textAlign: 'center', lineHeight: 1.2 }}>
                      {fabric.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Lapel / Collar */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D', letterSpacing: '0.06em', display: 'block', marginBottom: 8 }}>
              3. Neckline / Lapel Style
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {selectedGarment.lapels.map((lap) => {
                const active = selectedLapel === lap;
                return (
                  <button
                    key={lap}
                    onClick={() => setSelectedLapel(lap)}
                    className="olx-chip"
                    style={{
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

          {/* 4. Fine-Tune Sliders */}
          <div style={{ background: '#F7F9FA', padding: 14, borderRadius: 8, border: '1px solid #E5EAEE', marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#5C7A7D' }}>
                Fine-Tune Fit Calibration
              </span>
              <span style={{ fontSize: 11, color: '#3A77FF', fontWeight: 600 }}>Auto + Manual</span>
            </div>

            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 2 }}>
                <span>Overall Fit Scale</span>
                <strong className="num">{Math.round(scale * 100)}%</strong>
              </div>
              <input type="range" min="0.7" max="1.4" step="0.02" value={scale} onChange={(e) => setScale(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#3A77FF' }} />
            </div>

            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 2 }}>
                <span>Shoulder Collar Offset</span>
                <strong className="num">{offsetY}px</strong>
              </div>
              <input type="range" min="-80" max="80" step="2" value={offsetY} onChange={(e) => setOffsetY(parseInt(e.target.value, 10))} style={{ width: '100%', accentColor: '#3A77FF' }} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 2 }}>
                <span>Shoulder Width</span>
                <strong className="num">{Math.round(shoulderFactor * 100)}%</strong>
              </div>
              <input type="range" min="0.85" max="1.25" step="0.02" value={shoulderFactor} onChange={(e) => setShoulderFactor(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#3A77FF' }} />
            </div>
          </div>

          {/* Quote & Book CTA */}
          <div style={{ paddingTop: 14, borderTop: '1px solid #E5EAEE' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <span style={{ fontSize: 10.5, textTransform: 'uppercase', color: '#5C7A7D', fontWeight: 700 }}>
                  Estimated Commission (Cloth + Stitch)
                </span>
                <div className="num" style={{ fontSize: 24, fontWeight: 800, color: '#002F34', lineHeight: 1.15 }}>
                  ₹ {totalEstimate.toLocaleString('en-IN')}
                </div>
              </div>
              <span className="badge badge--status-Ready">3-4 Days</span>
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
              className="btn btn-primary btn-lg"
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
            <div className="flex-between" style={{ marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Captured 3D Fitting</h3>
              <button onClick={() => setCapturedSnapshot(null)} style={{ background: 'none', padding: 4 }}>
                <CloseIcon size={18} />
              </button>
            </div>

            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 14, background: '#000' }}>
              <img src={capturedSnapshot} alt="Captured 3D fit" style={{ width: '100%', display: 'block' }} />
            </div>

            <p style={{ fontSize: 13, color: '#2B4B4E', marginBottom: 16 }}>
              {selectedGarment.name} &bull; {selectedFabric.name} &bull; {selectedLapel}
            </p>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={downloadSnapshot} className="btn btn-outline" style={{ flex: 1 }}>
                <DownloadIcon size={15} />
                <span>Download Photo</span>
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
                className="btn btn-primary"
                style={{ flex: 1.2 }}
              >
                <ScissorsIcon size={15} />
                <span>Book Fitting With Look</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
