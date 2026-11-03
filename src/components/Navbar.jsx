import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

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
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Top micro bar */}
      <div
        style={{
          background: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border)',
          fontSize: '12px',
          color: 'var(--ink-secondary)',
          padding: '6px 0',
        }}
      >
        <div className="container topbar-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span>✂️ <strong>100% Fit Guarantee</strong> &bull; Free Alterations if Not Perfectly Fitted</span>
            <span className="tape-badge hide-mobile">Doorstep Fitting Available</span>
          </div>
          <div className="topbar-right">
            <span>📞 Concierge: <strong>+91 6201670460</strong></span>
            <span style={{ color: 'var(--border-strong)' }}>|</span>
            <Link to="/virtual-try-on" style={{ color: 'var(--thread)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span>🎥</span>
              <span>Lenskart 3D Camera Try-On</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container navbar-main">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--thread) 0%, var(--thread-dark) 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              boxShadow: '0 4px 10px var(--thread-glow)',
            }}
          >
            ✂️
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 21, color: 'var(--ink)', lineHeight: 1.1 }}>
              Tailor<span style={{ color: 'var(--thread)' }}>Connect</span>
            </span>
            <span style={{ fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brass-dark)', fontWeight: 700 }}>
              Custom Fitting &amp; 3D AR App
            </span>
          </div>
        </Link>

        {/* Location Picker Pill */}
        <div className="nav-location-picker">
          <button
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-pill)',
              padding: '7px 14px',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--ink)',
            }}
          >
            <span>📍</span>
            <span>{selectedCity}</span>
            <span style={{ fontSize: 10, color: 'var(--ink-muted)' }}>▼</span>
          </button>

          {showLocationDropdown && (
            <div
              style={{
                position: 'absolute',
                top: '110%',
                left: 0,
                background: '#FFFFFF',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-lg)',
                padding: '8px 0',
                minWidth: 160,
                zIndex: 100,
              }}
            >
              <div style={{ padding: '4px 14px', fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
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
                    background: c === selectedCity ? 'var(--thread-light)' : 'transparent',
                    color: c === selectedCity ? 'var(--thread)' : 'var(--ink)',
                    fontWeight: c === selectedCity ? 700 : 500,
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="nav-search">
          <span style={{ color: 'var(--ink-muted)', marginRight: 8, fontSize: 15 }}>🔍</span>
          <input
            type="text"
            placeholder="Search tailors, suits, alterations, fabrics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        {/* Desktop Nav Links */}
        <nav className="desktop-nav">
          <Link
            to="/virtual-try-on"
            style={{
              color: location.pathname === '/virtual-try-on' ? 'var(--thread)' : 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'var(--thread-light)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--thread-border)',
            }}
          >
            <span style={{ fontSize: 14 }}>🎥</span>
            <span style={{ fontWeight: 700, color: 'var(--thread)' }}>3D Camera Try-On</span>
            <span style={{ background: '#EF4444', color: '#FFFFFF', fontSize: 9, padding: '1px 5px', borderRadius: 10, fontWeight: 800 }}>LIVE</span>
          </Link>

          <Link
            to="/tailors"
            style={{
              color: location.pathname === '/tailors' ? 'var(--thread)' : 'var(--ink-secondary)',
            }}
          >
            Explore Tailors
          </Link>

          <Link
            to="/fabrics"
            style={{
              color: location.pathname === '/fabrics' ? 'var(--thread)' : 'var(--ink-secondary)',
            }}
          >
            Fabrics
          </Link>

          <Link
            to="/alterations"
            style={{
              color: location.pathname === '/alterations' ? 'var(--thread)' : 'var(--ink-secondary)',
            }}
          >
            Alterations
          </Link>

          <div style={{ width: 1, height: 26, background: 'var(--border)', margin: '0 2px' }} />

          {/* User Auth Buttons */}
          {!user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm btn-pill">
                Book Fitting
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link
                to={user.role === 'tailor' ? '/tailor-dashboard' : '/dashboard'}
                className="btn btn-outline btn-sm btn-pill"
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <span>👤</span>
                <span>{user.name?.split(' ')[0] || 'Dashboard'}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm" title="Log out">
                Sign Out
              </button>
            </div>
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-menu-btn"
          aria-label="Toggle mobile navigation menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Drawer (Responsive Navigation) */}
      {mobileMenuOpen && (
        <div className="mobile-drawer open">
          {/* Quick 3D Camera Try-on highlight in mobile drawer */}
          <Link
            to="/virtual-try-on"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'linear-gradient(135deg, var(--thread) 0%, var(--thread-dark) 100%)',
              color: '#FFFFFF',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 15,
              boxShadow: '0 4px 12px var(--thread-glow)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 20 }}>🎥</span>
              <span>Lenskart 3D Camera Try-On</span>
            </div>
            <span style={{ background: '#FFFFFF', color: 'var(--thread)', fontSize: 11, padding: '2px 8px', borderRadius: 99 }}>LIVE AR</span>
          </Link>

          <Link to="/tailors" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>✂️ Explore Master Tailors</Link>
          <Link to="/fabrics" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>🧵 Fabrics Marketplace</Link>
          <Link to="/alterations" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>✂️ Express Alterations</Link>
          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>📦 My Fittings &amp; Orders</Link>
          <Link to="/corporate" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>🏢 Corporate Bulk Uniforms</Link>

          {!user ? (
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-outline btn-sm" style={{ flex: 1 }}>Log in</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary btn-sm btn-pill" style={{ flex: 1 }}>Book Fitting</Link>
            </div>
          ) : (
            <button onClick={handleLogout} className="btn btn-outline btn-sm btn-pill" style={{ marginTop: 10 }}>Sign Out</button>
          )}
        </div>
      )}
    </header>
  );
}
