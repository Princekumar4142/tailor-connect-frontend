import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TAILOR_ITEMS } from '../data/tailorItems';
import { getSavedSlugs } from '../utils/savedItems';
import {
  MapPinIcon,
  SearchIcon,
  HeartIcon,
  UserIcon,
  CameraIcon,
  MenuIcon,
  CloseIcon,
  ChevronRightIcon,
} from './Icons';

const CITIES = ['India', 'Patna', 'Bhagalpur', 'Ranchi', 'Kolkata', 'New Delhi', 'Mumbai'];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [selectedCity, setSelectedCity] = useState('India');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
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
    setShowLocationDropdown(false);
  }, [pathname]);

  const searchMatches = searchQuery.trim()
    ? TAILOR_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ).slice(0, 5)
    : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedCity && selectedCity !== 'India') params.set('city', selectedCity);
    navigate(`/tailors?${params.toString()}`);
    setShowSearchBar(false);
    setMobileMenuOpen(false);
  };

  const dashboardPath = user
    ? user.role === 'admin'
      ? '/admin-dashboard'
      : user.role === 'tailor'
      ? '/tailor-dashboard'
      : '/dashboard'
    : '/login';

  return (
    <header className="tc-nav">
      <div className="container">
        <div className="tc-nav-inner">
          {/* Brand Logo */}
          <Link to="/" className="tc-brand" aria-label="TailorConnect Home">
            <span className="tc-brand-mark">
              <img src="/images/logo.png" alt="TailorConnect" />
            </span>
            <span className="tc-brand-name">TailorConnect</span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="tc-nav-links" aria-label="Primary Navigation">
            <Link
              to="/virtual-try-on?mode=camera"
              className={`tc-nav-link ${pathname === '/virtual-try-on' ? 'is-active' : ''}`}
            >
              <span>3D Try-On</span>
              <span className="tc-nav-pill-tag">LIVE</span>
            </Link>
            <Link
              to="/tailors"
              className={`tc-nav-link ${pathname.startsWith('/tailors') ? 'is-active' : ''}`}
            >
              Master Tailors
            </Link>
            <Link
              to="/fabrics"
              className={`tc-nav-link ${pathname === '/fabrics' ? 'is-active' : ''}`}
            >
              Mill Fabrics
            </Link>
            <Link
              to="/alterations"
              className={`tc-nav-link ${pathname === '/alterations' ? 'is-active' : ''}`}
            >
              Alterations
            </Link>
          </nav>

          {/* Desktop Right Cluster */}
          <div className="tc-nav-right">
            {/* Compact City Selector */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setShowLocationDropdown((prev) => !prev)}
                className="tc-loc-btn"
                title="Change Service City"
              >
                <MapPinIcon size={14} />
                <span>{selectedCity}</span>
                <ChevronRightIcon size={13} />
              </button>

              {showLocationDropdown && (
                <div
                  style={{
                    position: 'absolute',
                    top: '115%',
                    right: 0,
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: 12,
                    boxShadow: '0 16px 32px -12px rgba(15, 23, 42, 0.18)',
                    padding: '6px 0',
                    minWidth: 180,
                    zIndex: 1200,
                  }}
                >
                  <div style={{ padding: '6px 14px', fontSize: 10.5, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    Select City
                  </div>
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setSelectedCity(city);
                        setShowLocationDropdown(false);
                      }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '8px 14px',
                        fontSize: 13,
                        background: city === selectedCity ? '#EFF6FF' : 'transparent',
                        color: city === selectedCity ? '#1D4ED8' : '#0F172A',
                        fontWeight: city === selectedCity ? 700 : 500,
                      }}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowSearchBar((prev) => !prev)}
              className="tc-icon-btn"
              aria-label="Search garments and tailors"
              title="Search garments & tailors"
            >
              <SearchIcon size={15} />
              <span>Search</span>
            </button>

            <Link to="/saved" className="tc-icon-btn" title="Saved Designs">
              <HeartIcon size={15} filled={savedCount > 0} />
              <span>{savedCount > 0 ? savedCount : 'Saved'}</span>
            </Link>

            {!user ? (
              <Link to="/login" className="tc-icon-btn">
                <UserIcon size={15} />
                <span>Login</span>
              </Link>
            ) : (
              <>
                <Link to={dashboardPath} className="tc-icon-btn" title="Open Dashboard">
                  <UserIcon size={15} />
                  <span>{user.name?.split(' ')[0] || 'Dashboard'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="tc-icon-btn"
                  style={{ color: '#64748B' }}
                >
                  Logout
                </button>
              </>
            )}

            <Link to="/tailors" className="btn btn-secondary btn-sm btn-pill" style={{ padding: '9px 16px' }}>
              Book Home Fit
            </Link>
          </div>

          {/* Mobile Compact Header Actions */}
          <div className="tc-mobile-actions">
            <Link
              to="/virtual-try-on?mode=camera"
              className="btn btn-primary btn-sm btn-pill"
              style={{ padding: '7px 12px', fontSize: 12 }}
            >
              <CameraIcon size={14} />
              <span>3D Try-On</span>
            </Link>
            <Link
              to="/saved"
              className="tc-icon-btn"
              style={{ width: 38, padding: 0, justifyContent: 'center' }}
              aria-label="Saved designs"
            >
              <HeartIcon size={16} filled={savedCount > 0} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Expandable Quick Search Bar */}
      {showSearchBar && (
        <div className="tc-search-popover">
          <div className="container">
            <form onSubmit={handleSearchSubmit} className="tc-search-bar">
              <SearchIcon size={16} />
              <input
                type="text"
                autoFocus
                placeholder='Search "Bespoke Suit, Bridal Blouse, Sherwani, Patna Tailors..."'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', color: '#64748B', fontSize: 12, padding: '4px 8px' }}
                >
                  Clear
                </button>
              )}
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
            </form>

            {searchQuery.trim().length > 0 && (
              <div
                style={{
                  marginTop: 8,
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: 12,
                  boxShadow: '0 12px 24px -8px rgba(15, 23, 42, 0.14)',
                  overflow: 'hidden',
                }}
              >
                {searchMatches.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/item/${item.slug}`}
                    onClick={() => {
                      setShowSearchBar(false);
                      setSearchQuery('');
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '10px 14px',
                      borderBottom: '1px solid #F1F5F9',
                    }}
                  >
                    <img src={item.images[0]} alt="" style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 6 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0F172A' }}>{item.title}</div>
                      <div style={{ fontSize: 11.5, color: '#64748B' }}>{item.category} &middot; {item.turnaroundDays} Days</div>
                    </div>
                    <strong className="num" style={{ fontSize: 13, color: '#2563EB' }}>
                      ₹{item.startingPrice.toLocaleString('en-IN')}
                    </strong>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 14px',
                    background: '#F8FAFC',
                    color: '#2563EB',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Find verified tailors matching &ldquo;{searchQuery.trim()}&rdquo; &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer open">
          <form onSubmit={handleSearchSubmit} className="tc-search-bar">
            <SearchIcon size={15} />
            <input
              type="text"
              placeholder='Search "Suit, Blouse, Sherwani, Tailor..."'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Go
            </button>
          </form>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className="olx-chip"
                style={{
                  padding: '5px 11px',
                  fontSize: 12,
                  background: c === selectedCity ? '#0F172A' : '#FFFFFF',
                  color: c === selectedCity ? '#FFFFFF' : '#334155',
                  borderColor: c === selectedCity ? '#0F172A' : '#E2E8F0',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 4 }}>
            <Link to="/virtual-try-on?mode=camera" style={{ fontWeight: 700, color: '#2563EB', fontSize: 14.5 }}>
              Photo &amp; Camera 3D Try-On
            </Link>
            <Link to="/tailors" style={{ fontWeight: 600, fontSize: 14, color: '#0F172A' }}>
              Master Tailors &amp; Doorstep Fit
            </Link>
            <Link to="/fabrics" style={{ fontWeight: 600, fontSize: 14, color: '#0F172A' }}>
              Mill Fabric Store
            </Link>
            <Link to="/alterations" style={{ fontWeight: 600, fontSize: 14, color: '#0F172A' }}>
              Express Alterations (24h)
            </Link>
            <Link to="/smart-suggestions" style={{ fontWeight: 600, fontSize: 14, color: '#0F172A' }}>
              Smart Style Advisor
            </Link>
            <Link to="/corporate" style={{ fontWeight: 600, fontSize: 14, color: '#0F172A' }}>
              Corporate Uniforms
            </Link>
            <Link to={dashboardPath} style={{ fontWeight: 700, fontSize: 14, color: '#0F172A' }}>
              {user
                ? `${user.role === 'admin' ? 'Admin Console' : user.role === 'tailor' ? 'Tailor Dashboard' : 'My Orders'} (${user.name?.split(' ')[0]})`
                : 'Login / Sign Up (Customer · Tailor · Admin)'}
            </Link>
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-outline btn-sm"
                style={{ alignSelf: 'flex-start' }}
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
