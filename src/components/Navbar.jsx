import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSavedSlugs } from '../utils/savedItems';
import { MenuIcon, CloseIcon, HeartIcon, CameraIcon, UserIcon } from './Icons';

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
    <>
      {/* CloudTailor Top Announcement Strip */}
      <div className="ct-topbar">
        <div className="container-page ct-topbar-inner">
          <p style={{ margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            Free 3D photo outfit try-on &amp; designer consultation with every stitching order
          </p>
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
            <Link to="/saved" style={{ fontWeight: 600 }}>
              Saved ({savedCount})
            </Link>
            <Link to={dashboardPath} style={{ fontWeight: 600, color: '#3A1E58' }}>
              {user ? `${user.name?.split(' ')[0]} · Dashboard` : 'Customer · Tailor · Admin Login'}
            </Link>
            {user && (
              <button type="button" onClick={logout} style={{ fontSize: 12, fontWeight: 600, color: '#5B2E8A' }}>
                Logout
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Header matching CloudTailor */}
      <header className="ct-header">
        <div className="container-page ct-header-inner">
          <Link to="/" aria-label="TailorConnect home" style={{ flexShrink: 0 }}>
            <PlumTailorLogo />
          </Link>

          <nav className="ct-nav" aria-label="Primary">
            <a href="/#categories">Garments</a>
            <Link to="/virtual-try-on?mode=camera" style={{ color: pathname === '/virtual-try-on' ? '#5B2E8A' : undefined }}>
              3D Try-On
            </Link>
            <a href="/#how">How it works</a>
            <Link to="/tailors" style={{ color: pathname.startsWith('/tailors') ? '#5B2E8A' : undefined }}>
              Tailors
            </Link>
            <Link to="/fabrics" style={{ color: pathname === '/fabrics' ? '#5B2E8A' : undefined }}>
              Fabrics
            </Link>
            <a href="/#reviews">Reviews</a>
            <a href="/#contact">Help</a>
          </nav>

          <Link to="/virtual-try-on?mode=camera" className="btn btn-text hide-mobile">
            Try Outfits in 3D &rsaquo;
          </Link>

          {/* Mobile Actions */}
          <div className="ct-mobile-actions">
            <Link
              to="/virtual-try-on?mode=camera"
              className="btn btn-primary btn-sm"
              style={{ height: 34, paddingInline: 12, fontSize: 12 }}
            >
              <CameraIcon size={14} />
              <span>3D Fit</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="mobile-menu-btn"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer open">
            <a href="/#categories" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, color: '#141726' }}>
              Garments We Stitch
            </a>
            <Link to="/virtual-try-on?mode=camera" style={{ fontWeight: 700, color: '#5B2E8A' }}>
              Launch 3D Outfit Photo Try-On
            </Link>
            <Link to="/tailors" style={{ fontWeight: 600, color: '#141726' }}>
              Find Master Tailors
            </Link>
            <Link to="/fabrics" style={{ fontWeight: 600, color: '#141726' }}>
              Mill Fabric Store
            </Link>
            <Link to="/alterations" style={{ fontWeight: 600, color: '#141726' }}>
              Express Alterations
            </Link>
            <Link to="/saved" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, color: '#141726' }}>
              <HeartIcon size={15} filled={savedCount > 0} />
              <span>Saved Designs ({savedCount})</span>
            </Link>
            <Link to={dashboardPath} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: '#3A1E58' }}>
              <UserIcon size={15} />
              <span>{user ? `${user.name?.split(' ')[0]} · Dashboard` : 'Sign In (Customer · Tailor · Admin)'}</span>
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
    </>
  );
}
