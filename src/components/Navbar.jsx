import { useState, useEffect, useId } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSavedSlugs } from '../utils/savedItems';
import { MenuIcon, CloseIcon, HeartIcon, CameraIcon, ScissorsIcon, UserIcon, LogoutIcon } from './Icons';

export function PlumTailorLogo({ size = 40, showText = true }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `tc-grad-${uid}`;
  const needleId = `tc-needle-${uid}`;
  const maskId = `tc-mask-${uid}`;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="52%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id={needleId} x1="29" y1="8" x2="18" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="60%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <mask id={maskId}>
            <rect width="48" height="48" fill="white" />
            <path
              d="M29.4 10.3L20.5 35.8L18.4 38.6L18.7 35.1L27.6 9.6C27.9 8.8 28.6 8.7 29.1 9C29.6 9.3 29.7 9.7 29.4 10.3Z"
              stroke="black"
              strokeWidth="2.6"
              strokeLinejoin="round"
              fill="black"
            />
          </mask>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${gradId})`} />
        <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" stroke="rgba(255,255,255,0.24)" strokeWidth="1.5" />
        <g mask={`url(#${maskId})`}>
          <path d="M11.5 16.8Q24 11.2 36.5 16.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M31.6 22A8.5 8.5 0 1 0 31.6 32.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </g>
        <path
          d="M29.4 10.3L20.5 35.8L18.4 38.6L18.7 35.1L27.6 9.6C27.9 8.8 28.6 8.7 29.1 9C29.6 9.3 29.7 9.7 29.4 10.3Z"
          fill={`url(#${needleId})`}
        />
        <ellipse cx="27.4" cy="13.1" rx="0.72" ry="2.0" transform="rotate(19 27.4 13.1)" fill="#991B1B" />
      </svg>
      {showText && (
        <span
          style={{
            fontSize: 19,
            fontWeight: 700,
            color: '#141726',
            letterSpacing: '-0.03em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          Tailor<span style={{ color: '#DC2626', fontWeight: 600 }}>Connect</span>
        </span>
      )}
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(() => getSavedSlugs().length);

  useEffect(() => {
    const sync = () => setSavedCount(getSavedSlugs().length);
    window.addEventListener('tc-saved-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tc-saved-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const dashboardPath = user
    ? user.role === 'admin'
      ? '/admin-dashboard'
      : user.role === 'tailor'
      ? '/tailor-dashboard'
      : '/dashboard'
    : '/login';

  return (
    <header className="ct-header">
      <div className="container-page ct-header-inner">
        <Link to="/" aria-label="TailorConnect home" style={{ flexShrink: 0 }}>
          <PlumTailorLogo />
        </Link>

        {/* Clean Icon-Only Action Bar */}
        <div className="ct-icon-actions">
          <Link
            to="/virtual-try-on?mode=camera"
            className={`ct-icon-btn ${pathname === '/virtual-try-on' ? 'active' : ''}`}
            aria-label="3D Photo & Camera Try-On"
            title="3D Photo & Camera Try-On"
          >
            <CameraIcon size={18} />
          </Link>

          <Link
            to="/tailors"
            className={`ct-icon-btn hide-mobile ${pathname.startsWith('/tailors') ? 'active' : ''}`}
            aria-label="Master Tailors"
            title="Master Tailors"
          >
            <ScissorsIcon size={18} />
          </Link>

          <Link
            to="/saved"
            className={`ct-icon-btn ${pathname === '/saved' ? 'active' : ''}`}
            aria-label="Saved Designs"
            title="Saved Designs"
          >
            <HeartIcon size={18} filled={savedCount > 0} />
            {savedCount > 0 && <span className="ct-icon-badge">{savedCount}</span>}
          </Link>

          <Link
            to={dashboardPath}
            className={`ct-icon-btn ${pathname.includes('dashboard') || pathname === '/login' ? 'active' : ''}`}
            aria-label={user ? `${user.name} Dashboard` : 'Sign In (Customer, Tailor, Admin)'}
            title={user ? `${user.name} · Dashboard` : 'Customer · Tailor · Admin Login'}
          >
            <UserIcon size={18} />
            {user && <span className="ct-icon-dot" />}
          </Link>

          {user && (
            <button
              type="button"
              onClick={logout}
              className="ct-icon-btn"
              aria-label="Logout"
              title="Logout"
            >
              <LogoutIcon size={17} />
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="ct-icon-btn"
            aria-label="Menu"
            title="Menu"
          >
            {mobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {/* Quick Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer open">
          <a href="/#categories" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, color: '#141726' }}>
            Garments We Stitch
          </a>
          <Link to="/virtual-try-on?mode=camera" style={{ fontWeight: 700, color: '#DC2626' }}>
            3D Outfit Photo &amp; Camera Try-On
          </Link>
          <Link to="/tailors" style={{ fontWeight: 600, color: '#141726' }}>
            Master Tailors
          </Link>
          <Link to="/fabrics" style={{ fontWeight: 600, color: '#141726' }}>
            Pure Mill Fabrics
          </Link>
          <Link to="/alterations" style={{ fontWeight: 600, color: '#141726' }}>
            Express Alterations
          </Link>
          <Link to="/saved" style={{ fontWeight: 600, color: '#141726' }}>
            Saved Designs
          </Link>
          <Link to={dashboardPath} style={{ fontWeight: 700, color: '#991B1B' }}>
            {user ? `${user.name?.split(' ')[0]} · Dashboard` : 'Account / Login'}
          </Link>
          {user && (
            <button
              type="button"
              onClick={logout}
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
            >
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}
