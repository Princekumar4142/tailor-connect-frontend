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

/* OLX-Style Full-Color Category Tile Graphics */
export function CatSuitArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M14 14L24 10L32 20L40 10L50 14L56 26L49 30L46 23V54H18V23L15 30L8 26L14 14Z" fill="#1E3A5F" />
      <path d="M24 10L32 28L40 10" fill="#FFFFFF" />
      <path d="M30 18L34 18L33 34L32 37L31 34Z" fill="#E11D48" />
      <path d="M24 10L20 24L27 28L32 28L24 10Z" fill="#142947" />
      <path d="M40 10L44 24L37 28L32 28L40 10Z" fill="#142947" />
      <rect x="21" y="34" width="8" height="2.5" rx="1" fill="#93C5FD" />
    </svg>
  );
}

export function CatCameraArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="10" y="18" width="44" height="32" rx="7" fill="#3A77FF" />
      <path d="M23 18L26 12H38L41 18H23Z" fill="#2554C7" />
      <circle cx="32" cy="34" r="11" fill="#FFFFFF" />
      <circle cx="32" cy="34" r="7.5" fill="#002F34" />
      <circle cx="35" cy="31" r="2.2" fill="#23E5DB" />
      <circle cx="46" cy="24" r="2.2" fill="#FFCE32" />
    </svg>
  );
}

export function CatArcArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="20" y="10" width="24" height="38" rx="6" fill="#002F34" />
      <rect x="10" y="18" width="16" height="28" rx="5" fill="#CBD5E1" transform="rotate(-10 18 32)" />
      <rect x="38" y="18" width="16" height="28" rx="5" fill="#CBD5E1" transform="rotate(10 46 32)" />
      <rect x="23" y="14" width="18" height="26" rx="4" fill="#E2E8F0" />
      <path d="M26 24H38" stroke="#23E5DB" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function CatTurntableArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="48" rx="22" ry="7" fill="#2A1B55" opacity="0.2" />
      <ellipse cx="32" cy="47" rx="18" ry="5" stroke="#3A77FF" strokeWidth="2.5" />
      <path d="M24 14L27 10H37L40 14L38 24L45 45H19L26 24L24 14Z" fill="#5A1650" />
      <path d="M28 14L32 22L36 14" stroke="#F5D0FE" strokeWidth="1.5" />
      <circle cx="43" cy="50" r="2.5" fill="#FFCE32" />
    </svg>
  );
}

export function CatBridalArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M20 14C24 18 40 18 44 14L46 26H18L20 14Z" fill="#BE123C" />
      <path d="M18 28L46 28L54 52H10L18 28Z" fill="#E11D48" />
      <path d="M12 48H52" stroke="#FFCE32" strokeWidth="3" strokeDasharray="4 2" />
      <path d="M26 28L23 52M32 28V52M38 28L41 52" stroke="#FDA4AF" strokeWidth="1.3" />
    </svg>
  );
}

export function CatShirtArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M18 14L25 11L32 17L39 11L46 14L55 24L48 31L44 26V52H20V26L16 31L9 24L18 14Z" fill="#FFCE32" />
      <path d="M25 11L32 21L39 11" fill="#FEF08A" />
      <circle cx="32" cy="27" r="1.5" fill="#002F34" />
      <circle cx="32" cy="35" r="1.5" fill="#002F34" />
      <circle cx="32" cy="43" r="1.5" fill="#002F34" />
      <rect x="23" y="27" width="6" height="7" rx="1" fill="#FEF08A" />
    </svg>
  );
}

export function CatAlterArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M14 44L46 14" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M50 44L18 14" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="15" cy="45" r="6" stroke="#FFCE32" strokeWidth="3.5" fill="none" />
      <circle cx="49" cy="45" r="6" stroke="#3A77FF" strokeWidth="3.5" fill="none" />
      <circle cx="32" cy="27" r="2.2" fill="#002F34" />
    </svg>
  );
}

export function CatFabricArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="14" y="18" width="36" height="10" rx="4" fill="#3A77FF" />
      <rect x="14" y="27" width="36" height="10" rx="4" fill="#23E5DB" />
      <rect x="14" y="36" width="36" height="10" rx="4" fill="#002F34" />
      <circle cx="46" cy="23" r="3" fill="#FFFFFF" opacity="0.6" />
      <circle cx="46" cy="32" r="3" fill="#FFFFFF" opacity="0.6" />
      <circle cx="46" cy="41" r="3" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

export function CatDoorstepArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M12 28L32 12L52 28V50H12V28Z" fill="#CBD5E1" />
      <path d="M8 29L32 10L56 29" stroke="#002F34" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="26" y="33" width="12" height="17" rx="2" fill="#3A77FF" />
      <circle cx="35" cy="42" r="1.5" fill="#FFCE32" />
    </svg>
  );
}

export function CatAdvisorArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="16" y="12" width="32" height="40" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M23 24H41M23 32H41M23 40H33" stroke="#002F34" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="45" cy="45" r="8" fill="#23E5DB" />
      <path d="M41 45L44 48L49 42" stroke="#002F34" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CatCorporateArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="12" y="22" width="40" height="28" rx="4" fill="#92400E" />
      <path d="M24 22V16C24 14.3 25.3 13 27 13H37C38.7 13 40 14.3 40 16V22" stroke="#78350F" strokeWidth="3" />
      <path d="M12 31H52" stroke="#F59E0B" strokeWidth="2.5" />
      <rect x="29" y="29" width="6" height="6" rx="1" fill="#FFCE32" />
    </svg>
  );
}

export function CatConnectArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M12 16H44V38H24L14 46V38H12V16Z" fill="#3A77FF" />
      <path d="M26 26H52V46H46V52L38 46H26V26Z" fill="#002F34" />
      <circle cx="34" cy="36" r="2" fill="#FFFFFF" />
      <circle cx="40" cy="36" r="2" fill="#FFFFFF" />
      <circle cx="46" cy="36" r="2" fill="#FFFFFF" />
    </svg>
  );
}
