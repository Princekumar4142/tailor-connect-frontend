import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPinIcon, SearchIcon, UserIcon, MenuIcon, CloseIcon, Cube3DIcon, Rotate360Icon, CameraIcon } from './Icons';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCity, setSelectedCity] = useState('Patna');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cities = ['Patna', 'Bhagalpur', 'Ranchi', 'Kolkata', 'New Delhi', 'Mumbai', 'Bengaluru'];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tailors?search=${encodeURIComponent(searchQuery.trim())}&city=${selectedCity}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    setShowLocationDropdown(false);
  };

  return (
    <header
      style={{
        background: '#FFFFFF',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Clean Top Utility Strip */}
      <div
        style={{
          background: '#0D0F14',
          color: '#D1D5DB',
          fontSize: '12px',
          padding: '6px 0',
        }}
      >
        <div className="container topbar-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span>
              <strong style={{ color: '#FFFFFF', fontWeight: 600 }}>100% Fit Guarantee</strong>
              <span className="hide-mobile"> — Complimentary doorstep trial &amp; adjustments</span>
            </span>
          </div>
          <div className="topbar-right">
            <Link to="/virtual-try-on?mode=arc" style={{ color: '#E5E7EB', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Cube3DIcon size={13} />
              <span>VirtualFit Arc</span>
            </Link>
            <span style={{ color: '#374151' }}>|</span>
            <Link to="/virtual-try-on?mode=turntable" style={{ color: '#E5E7EB', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Rotate360Icon size={13} />
              <span>VELLUM 360°</span>
            </Link>
            <span style={{ color: '#374151' }}>|</span>
            <span className="num">Concierge: +91 6201670460</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container navbar-main">
        {/* Brand Wordmark */}
        <Link to="/" className="navbar-brand">
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '9px',
              background: '#0D0F14',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '15px',
              letterSpacing: '0.06em',
            }}
          >
            TC
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, color: 'var(--ink)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              TailorConnect
            </span>
            <span style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600 }}>
              Spatial Atelier
            </span>
          </div>
        </Link>

        {/* Location Picker */}
        <div className="nav-location-picker">
          <button
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-pill)',
              padding: '7px 13px',
              fontSize: 12.5,
              fontWeight: 500,
              color: 'var(--ink)',
            }}
          >
            <MapPinIcon size={14} />
            <span>{selectedCity}</span>
          </button>

          {showLocationDropdown && (
            <div
              style={{
                position: 'absolute',
                top: '112%',
                left: 0,
                background: '#FFFFFF',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-lg)',
                padding: '6px 0',
                minWidth: 164,
                zIndex: 100,
              }}
            >
              <div style={{ padding: '4px 14px', fontSize: 10.5, fontWeight: 600, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Select City
              </div>
              {cities.map((c) => (
                <div
                  key={c}
                  onClick={() => handleSelectCity(c)}
                  style={{
                    padding: '8px 14px',
                    fontSize: 13,
                    cursor: 'pointer',
                    background: c === selectedCity ? 'var(--bg-subtle)' : 'transparent',
                    color: 'var(--ink)',
                    fontWeight: c === selectedCity ? 600 : 400,
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="nav-search">
          <span style={{ color: 'var(--ink-muted)', marginRight: 8, display: 'flex' }}>
            <SearchIcon size={15} />
          </span>
          <input
            type="text"
            placeholder="Search tailors, garments, fabrics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        {/* Desktop Nav Links */}
        <nav className="desktop-nav">
          <Link
            to="/virtual-try-on"
            style={{
              color: location.pathname === '/virtual-try-on' ? '#FFFFFF' : 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: location.pathname === '/virtual-try-on' ? 'var(--brass)' : 'var(--brass-light)',
              padding: '7px 14px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--brass-border)',
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            <CameraIcon size={14} />
            <span>3D Try-On</span>
          </Link>

          <Link
            to="/tailors"
            style={{
              color: location.pathname === '/tailors' ? 'var(--ink)' : 'var(--ink-muted)',
              fontWeight: location.pathname === '/tailors' ? 600 : 500,
            }}
          >
            Tailors
          </Link>

          <Link
            to="/fabrics"
            style={{
              color: location.pathname === '/fabrics' ? 'var(--ink)' : 'var(--ink-muted)',
              fontWeight: location.pathname === '/fabrics' ? 600 : 500,
            }}
          >
            Fabrics
          </Link>

          <Link
            to="/alterations"
            style={{
              color: location.pathname === '/alterations' ? 'var(--ink)' : 'var(--ink-muted)',
              fontWeight: location.pathname === '/alterations' ? 600 : 500,
            }}
          >
            Alterations
          </Link>

          <div style={{ width: 1, height: 22, background: 'var(--border)' }} />

          {!user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm btn-pill">
                Book Fitting
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Link
                to={user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard'}
                className="btn btn-outline btn-sm btn-pill"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <UserIcon size={14} />
                <span>{user.name?.split(' ')[0] || 'Account'}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                Sign out
              </button>
            </div>
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer open">
          <Link
            to="/virtual-try-on"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#1A1140',
              color: '#FFFFFF',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CameraIcon size={16} />
              <span>3D Spatial &amp; Camera Try-On</span>
            </span>
            <span style={{ fontSize: 11, opacity: 0.8 }}>Open</span>
          </Link>

          <Link to="/tailors" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 14.5, fontWeight: 500, padding: '4px 0' }}>Explore Master Tailors</Link>
          <Link to="/fabrics" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 14.5, fontWeight: 500, padding: '4px 0' }}>Fabric Catalog</Link>
          <Link to="/alterations" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 14.5, fontWeight: 500, padding: '4px 0' }}>Alteration Services</Link>
          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 14.5, fontWeight: 500, padding: '4px 0' }}>Orders &amp; Measurements</Link>
          <Link to="/corporate" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 14.5, fontWeight: 500, padding: '4px 0' }}>Corporate Orders</Link>

          {!user ? (
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-outline btn-sm" style={{ flex: 1 }}>Log in</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary btn-sm btn-pill" style={{ flex: 1 }}>Book Fitting</Link>
            </div>
          ) : (
            <button onClick={handleLogout} className="btn btn-outline btn-sm btn-pill" style={{ marginTop: 8 }}>Sign Out</button>
          )}
        </div>
      )}
    </header>
  );
}
