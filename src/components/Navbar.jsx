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
      {/* Top micro bar for bespoke guarantee & quick assistance */}
      <div
        style={{
          background: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border)',
          fontSize: '12px',
          color: 'var(--ink-secondary)',
          padding: '6px 0',
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span>✂️ <strong>100% Fit Guarantee</strong> &bull; Free Adjustments If Not Perfectly Fitted</span>
            <span style={{ display: 'none', md: 'inline' }} className="tape-badge">Doorstep Fitting Available</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span>📞 Support: <strong>+91 6201670460</strong></span>
            <span style={{ color: 'var(--border-strong)' }}>|</span>
            <Link to="/corporate" style={{ color: 'var(--thread)', fontWeight: 600 }}>Bulk &amp; Uniforms</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 74, gap: 20 }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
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
              Custom Fitting App
            </span>
          </div>
        </Link>

        {/* Location Picker Pill */}
        <div style={{ position: 'relative' }}>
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
        <form
          onSubmit={handleSearchSubmit}
          style={{
            flex: 1,
            maxWidth: 380,
            display: 'flex',
            alignItems: 'center',
            background: 'var(--bg)',
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--radius-pill)',
            padding: '4px 14px',
            transition: 'border-color 0.2s',
          }}
        >
          <span style={{ color: 'var(--ink-muted)', marginRight: 8, fontSize: 15 }}>🔍</span>
          <input
            type="text"
            placeholder="Search tailors, suits, alterations, fabrics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: 13.5,
              color: 'var(--ink)',
            }}
          />
        </form>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 14, fontWeight: 600 }}>
          <Link
            to="/tailors"
            style={{
              color: location.pathname === '/tailors' ? 'var(--thread)' : 'var(--ink-secondary)',
            }}
          >
            Explore Tailors
          </Link>
          <Link
            to="/virtual-try-on"
            style={{
              color: location.pathname === '/virtual-try-on' ? 'var(--thread)' : 'var(--ink-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>Custom Studio</span>
            <span style={{ background: 'var(--brass-light)', color: 'var(--brass-dark)', fontSize: 10, padding: '2px 6px', borderRadius: 10 }}>NEW</span>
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
          style={{
            display: 'none',
            background: 'none',
            fontSize: 24,
            color: 'var(--ink)',
          }}
          className="mobile-menu-btn"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            background: '#FFFFFF',
            borderTop: '1px solid var(--border)',
            padding: '18px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <Link to="/tailors" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>Explore Tailors</Link>
          <Link to="/virtual-try-on" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600, color: 'var(--thread)' }}>Custom Studio &amp; Fitting</Link>
          <Link to="/fabrics" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>Fabrics Marketplace</Link>
          <Link to="/alterations" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>Alteration Services</Link>
          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: 15, fontWeight: 600 }}>My Fittings &amp; Orders</Link>
          {!user ? (
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-outline btn-sm" style={{ flex: 1 }}>Log in</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary btn-sm" style={{ flex: 1 }}>Book Fitting</Link>
            </div>
          ) : (
            <button onClick={handleLogout} className="btn btn-outline btn-sm" style={{ marginTop: 10 }}>Sign Out</button>
          )}
        </div>
      )}
    </header>
  );
}
