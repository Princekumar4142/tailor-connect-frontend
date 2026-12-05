export function ScissorsIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
    </svg>
  );
}

export function CameraIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

export function Cube3DIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  );
}

export function Rotate360Icon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
  );
}

export function RulerIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
      <path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2" />
    </svg>
  );
}

export function MapPinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function SearchIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function HeartIcon({ size = 18, filled = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function UserIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function CheckIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function UploadIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
    </svg>
  );
}

export function DownloadIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function CalendarIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

/* Layered Dimensional Service & Tool Tile Artwork */
export function CatCameraArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <defs>
        <linearGradient id="camBody" x1="8" y1="16" x2="56" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3A77FF" />
          <stop offset="1" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="53" rx="20" ry="4" fill="#002F34" opacity="0.12" />
      <rect x="8" y="17" width="48" height="33" rx="9" fill="url(#camBody)" />
      <path d="M22 17L25.5 11H38.5L42 17H22Z" fill="#2563EB" />
      <circle cx="32" cy="34" r="12" fill="#FFFFFF" />
      <circle cx="32" cy="34" r="8.5" fill="#002F34" />
      <circle cx="32" cy="34" r="5" fill="#0F172A" />
      <circle cx="35" cy="31" r="2.4" fill="#23E5DB" />
      <circle cx="47" cy="23" r="2.5" fill="#FFCE32" />
    </svg>
  );
}

export function CatArcArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="22" ry="4" fill="#002F34" opacity="0.12" />
      <rect x="6" y="16" width="17" height="29" rx="5" fill="#CBD5E1" transform="rotate(-12 14 30)" />
      <rect x="41" y="16" width="17" height="29" rx="5" fill="#CBD5E1" transform="rotate(12 50 30)" />
      <rect x="19" y="9" width="26" height="42" rx="7" fill="#002F34" />
      <rect x="22" y="13" width="20" height="29" rx="4" fill="#F8FAFC" />
      <path d="M27 18L32 23L37 18" stroke="#3A77FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 29H40" stroke="#23E5DB" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="24" y="45" width="16" height="3" rx="1.5" fill="#FFCE32" />
    </svg>
  );
}

export function CatAlterArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="18" ry="3.5" fill="#002F34" opacity="0.1" />
      <path d="M16 42L48 12" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <path d="M48 42L16 12" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="17" cy="45" r="7.5" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="4" />
      <circle cx="47" cy="45" r="7.5" fill="#EFF6FF" stroke="#3A77FF" strokeWidth="4" />
      <circle cx="32" cy="27" r="2.8" fill="#002F34" />
      <path d="M12 20H20M44 20H52" stroke="#23E5DB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
    </svg>
  );
}

export function CatFabricArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="53" rx="20" ry="4" fill="#002F34" opacity="0.12" />
      <rect x="11" y="34" width="42" height="13" rx="6" fill="#002F34" />
      <rect x="11" y="24" width="42" height="13" rx="6" fill="#23E5DB" />
      <rect x="11" y="14" width="42" height="13" rx="6" fill="#3A77FF" />
      <circle cx="47" cy="20.5" r="3.8" fill="#DBEAFE" />
      <circle cx="47" cy="30.5" r="3.8" fill="#CCFBF1" />
      <circle cx="47" cy="40.5" r="3.8" fill="#334155" />
    </svg>
  );
}

export function CatDoorstepArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="21" ry="3.5" fill="#002F34" opacity="0.12" />
      <path d="M12 27L32 12L52 27V51H12V27Z" fill="#E2E8F0" />
      <path d="M8 28L32 10L56 28" stroke="#002F34" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="24" y="31" width="16" height="20" rx="3" fill="#3A77FF" />
      <circle cx="37" cy="41" r="2" fill="#FFCE32" />
      <circle cx="48" cy="46" r="7" fill="#16794F" />
      <path d="M45 46L47.2 48.2L51.5 43.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CatAdvisorArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="18" ry="3.5" fill="#002F34" opacity="0.1" />
      <rect x="14" y="10" width="34" height="42" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      <rect x="20" y="17" width="12" height="4" rx="2" fill="#3A77FF" />
      <path d="M20 27H42M20 34H42M20 41H32" stroke="#002F34" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="46" cy="44" r="9" fill="#FFCE32" />
      <path d="M42.5 44L45 46.5L50 41" stroke="#002F34" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CatCorporateArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="21" ry="3.5" fill="#002F34" opacity="0.12" />
      <rect x="10" y="21" width="44" height="29" rx="6" fill="#0F172A" />
      <rect x="10" y="21" width="44" height="13" rx="5" fill="#1E293B" />
      <path d="M24 21V15C24 13.3 25.3 12 27 12H37C38.7 12 40 13.3 40 15V21" stroke="#334155" strokeWidth="3.5" />
      <path d="M10 33H54" stroke="#3A77FF" strokeWidth="2.5" />
      <rect x="28" y="29" width="8" height="8" rx="2" fill="#FFCE32" />
    </svg>
  );
}

export function CatConnectArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="20" ry="3.5" fill="#002F34" opacity="0.1" />
      <path d="M10 14H44V37H23L13 46V37H10V14Z" fill="#3A77FF" />
      <path d="M26 25H54V46H47V53L38 46H26V25Z" fill="#002F34" />
      <circle cx="34" cy="35.5" r="2.2" fill="#23E5DB" />
      <circle cx="40" cy="35.5" r="2.2" fill="#FFFFFF" />
      <circle cx="46" cy="35.5" r="2.2" fill="#FFCE32" />
    </svg>
  );
}

export function CatSuitArt() { return null; }
export function CatTurntableArt() { return null; }
export function CatBridalArt() { return null; }
export function CatShirtArt() { return null; }
