import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSavedSlugs } from '../utils/savedItems';
import { MenuIcon, CloseIcon, HeartIcon, CameraIcon, ScissorsIcon, UserIcon, LogoutIcon } from './Icons';

export function PlumTailorLogo() {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="22" fill="#492267" />
        <path
          d="M14.5 14.5c2.2-2.6 5.5-4 9-3.6 5.2.6 9 5.3 8.4 10.6-.6 4.8-4.7 8.4-9.4 8.2-3-.1-5.4-2.1-6.2-4.8"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M21.5 12.5 21 31.5"
          stroke="#CBBF81"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="21.5" cy="14" r="1.8" fill="#CBBF81" />
      </svg>
      <div style={{ lineHeight: 1.05 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#3A1E58', letterSpacing: '-0.02em' }}>
          Tailor<span style={{ color: '#5B2E8A' }}>Connect</span>
        </div>
        <div style={{ fontSize: 9.5, fontWeight: 600, color: '#CBBF81', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          CUSTOM BESPOKE
        </div>
      </div>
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
          <Link to="/virtual-try-on?mode=camera" style={{ fontWeight: 700, color: '#5B2E8A' }}>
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
          <Link to={dashboardPath} style={{ fontWeight: 700, color: '#3A1E58' }}>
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
