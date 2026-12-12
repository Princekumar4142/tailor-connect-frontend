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

function BrandMark({ dark = true }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect
        width="32"
        height="32"
        rx="9"
        fill={dark ? '#0B0F19' : '#FFFFFF'}
      />
      <path
        d="M9.5 11.5h13M16 11.5v11"
        stroke={dark ? '#FFFFFF' : '#0B0F19'}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M11 20.5c1.4 1.6 3.1 2.2 5 2.2 3.2 0 5.5-2.1 5.5-4.9"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
          {/* Clean Brand Mark */}
          <Link to="/" className="tc-brand" aria-label="TailorConnect Home">
            <BrandMark />
            <span className="tc-brand-name">TailorConnect</span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="tc-nav-links" aria-label="Primary Navigation">
            <Link
              to="/virtual-try-on?mode=camera"
              className={`tc-nav-link ${pathname === '/virtual-try-on' ? 'is-active' : ''}`}
            >
              <span className="tc-live-dot" />
              <span>3D Try-On</span>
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
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setShowLocationDropdown((prev) => !prev)}
                className="tc-loc-btn"
                title="Change City"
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
                    border: '1px solid #E5E7EB',
                    borderRadius: 14,
                    boxShadow: '0 18px 36px -12px rgba(11, 15, 25, 0.18)',
                    padding: '6px 0',
                    minWidth: 180,
                    zIndex: 1200,
                  }}
                >
                  <div style={{ padding: '6px 14px', fontSize: 10.5, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>
                    Service City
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
                        background: city === selectedCity ? '#F6F5F2' : 'transparent',
                        color: '#0B0F19',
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
                <span>Sign In</span>
              </Link>
            ) : (
              <>
                <Link to={dashboardPath} className="tc-icon-btn" title="Dashboard">
                  <UserIcon size={15} />
                  <span>{user.name?.split(' ')[0] || 'Account'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="tc-icon-btn"
                  style={{ color: '#6B7280' }}
                >
                  Logout
                </button>
              </>
            )}

            <Link to="/tailors" className="btn btn-primary btn-sm btn-pill" style={{ padding: '9px 17px' }}>
              Book Tailor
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
              style={{ width: 38, padding: 0, justifyContent: 'center', border: '1px solid #E5E7EB' }}
              aria-label="Saved designs"
            >
              <HeartIcon size={16} filled={savedCount > 0} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="mobile-menu-btn"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Expandable Quick Search */}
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
                  style={{ background: 'none', color: '#6B7280', fontSize: 12, padding: '4px 10px' }}
                >
                  Clear
                </button>
              )}
              <button type="submit" className="btn btn-primary btn-sm btn-pill">
                Search
              </button>
            </form>

            {searchQuery.trim().length > 0 && (
              <div
                style={{
                  marginTop: 8,
                  background: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: 14,
                  boxShadow: '0 14px 30px -10px rgba(11, 15, 25, 0.14)',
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
                      borderBottom: '1px solid #F3F4F6',
                    }}
                  >
                    <img src={item.images[0]} alt="" style={{ width: 38, height: 38, objectFit: 'cover', borderRadius: 8 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0B0F19' }}>{item.title}</div>
                      <div style={{ fontSize: 11.5, color: '#6B7280' }}>{item.category} &middot; {item.turnaroundDays} Days</div>
                    </div>
                    <strong className="num" style={{ fontSize: 13, color: '#0B0F19' }}>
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
                    background: '#F6F5F2',
                    color: '#1D4ED8',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Find tailors for &ldquo;{searchQuery.trim()}&rdquo; &rarr;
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
              placeholder='Search "Suit, Blouse, Sherwani..."'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm btn-pill">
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
                  background: c === selectedCity ? '#0B0F19' : '#FFFFFF',
                  color: c === selectedCity ? '#FFFFFF' : '#374151',
                  borderColor: c === selectedCity ? '#0B0F19' : '#E5E7EB',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, paddingTop: 4 }}>
            <Link to="/virtual-try-on?mode=camera" style={{ fontWeight: 700, color: '#1D4ED8', fontSize: 14.5 }}>
              Photo &amp; Camera 3D Try-On
            </Link>
            <Link to="/tailors" style={{ fontWeight: 600, fontSize: 14, color: '#0B0F19' }}>
              Master Tailors &amp; Doorstep Fit
            </Link>
            <Link to="/fabrics" style={{ fontWeight: 600, fontSize: 14, color: '#0B0F19' }}>
              Mill Fabric Store
            </Link>
            <Link to="/alterations" style={{ fontWeight: 600, fontSize: 14, color: '#0B0F19' }}>
              Express Alterations (24h)
            </Link>
            <Link to="/smart-suggestions" style={{ fontWeight: 600, fontSize: 14, color: '#0B0F19' }}>
              Style Advisor
            </Link>
            <Link to="/corporate" style={{ fontWeight: 600, fontSize: 14, color: '#0B0F19' }}>
              Corporate Orders
            </Link>
            <Link to={dashboardPath} style={{ fontWeight: 700, fontSize: 14, color: '#0B0F19' }}>
              {user
                ? `${user.role === 'admin' ? 'Admin Console' : user.role === 'tailor' ? 'Tailor Studio' : 'My Orders'} (${user.name?.split(' ')[0]})`
                : 'Sign In (Customer · Tailor · Admin)'}
            </Link>
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-outline btn-sm btn-pill"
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
