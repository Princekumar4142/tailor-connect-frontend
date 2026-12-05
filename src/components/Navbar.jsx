import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

const SUBBAR_CHIPS = [
  { label: 'Photo 3D Try-On', to: '/virtual-try-on?mode=camera' },
  { label: 'Spatial Closet', to: '/virtual-try-on?mode=arc' },
  { label: 'Custom Suits', to: '/tailors?service=Suits' },
  { label: 'Ethnic & Sherwani', to: '/tailors?service=Wedding' },
  { label: 'Bridal & Blouses', to: '/tailors?service=Women' },
  { label: 'Alterations', to: '/alterations' },
  { label: 'Mill Fabrics', to: '/fabrics' },
  { label: 'Corporate Bulk', to: '/corporate' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState('India');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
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
    setMobileMenuOpen(false);
  };

  const todayFormatted = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <header className="olx-header">
      <div className="container">
        <div className="olx-header-top">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>

          {/* OLX-style bold brand mark */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <span
              style={{
                fontWeight: 900,
                fontSize: 24,
                letterSpacing: '-0.06em',
                color: '#002F34',
                lineHeight: 1,
              }}
            >
              t<span style={{ color: '#3A77FF' }}>c</span>x
            </span>
            <span
              className="hide-mobile"
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#002F34',
                letterSpacing: '-0.01em',
                marginLeft: 2,
              }}
            >
              TailorConnect
            </span>
          </Link>

          {/* Location Selector Pill */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              className="olx-loc-btn"
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPinIcon size={16} />
                <span>{selectedCity}</span>
              </span>
              <ChevronRightIcon size={15} />
            </button>

            {showLocationDropdown && (
              <div
                style={{
                  position: 'absolute',
                  top: '108%',
                  left: 0,
                  background: '#FFFFFF',
                  border: '1px solid #D8DFE6',
                  borderRadius: 8,
                  boxShadow: '0 8px 24px rgba(0, 47, 52, 0.14)',
                  padding: '6px 0',
                  minWidth: 210,
                  zIndex: 1200,
                }}
              >
                <div style={{ padding: '6px 14px', fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>
                  Select Location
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
                      padding: '9px 14px',
                      fontSize: 13.5,
                      background: city === selectedCity ? '#EDF3FF' : 'transparent',
                      color: city === selectedCity ? '#285CE0' : '#002F34',
                      fontWeight: city === selectedCity ? 700 : 500,
                    }}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Main Search Pill with Instant Item + Tailor Autocomplete */}
          <form onSubmit={handleSearchSubmit} className="olx-search-pill olx-search-desktop" style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder='Search "Custom Suits, Blouses, Sherwani, Alterations"'
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
            />
            <button type="submit" className="olx-search-circle" aria-label="Search">
              <SearchIcon size={17} />
            </button>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: '108%',
                  left: 0,
                  right: 0,
                  background: '#FFFFFF',
                  border: '1px solid #D8DFE6',
                  borderRadius: 8,
                  boxShadow: '0 12px 28px rgba(0, 47, 52, 0.16)',
                  zIndex: 1200,
                  overflow: 'hidden',
                }}
              >
                {searchMatches.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/item/${item.slug}`}
                    onClick={() => {
                      setSearchFocused(false);
                      setSearchQuery('');
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '9px 14px',
                      borderBottom: '1px solid #F1F5F9',
                      color: '#002F34',
                      textDecoration: 'none',
                    }}
                  >
                    <img src={item.images[0]} alt="" style={{ width: 34, height: 34, objectFit: 'cover', borderRadius: 4 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: 11, color: '#5C7A7D' }}>{item.category}</div>
                    </div>
                    <strong className="num" style={{ fontSize: 12.5, color: '#3A77FF' }}>
                      ₹{item.startingPrice.toLocaleString('en-IN')}
                    </strong>
                  </Link>
                ))}
                <button
                  type="button"
                  onMouseDown={handleSearchSubmit}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 14px',
                    background: '#F7F9FA',
                    color: '#3A77FF',
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Search all verified tailors for &ldquo;{searchQuery.trim()}&rdquo; &rarr;
                </button>
              </div>
            )}
          </form>

          {/* Mobile Right Quick CTA */}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }} className="show-mobile">
            <Link to="/virtual-try-on" style={{ fontSize: 12, fontWeight: 700, color: '#3A77FF' }}>
              3D Try-On
            </Link>
            <Link to="/tailors" className="olx-post-btn" style={{ padding: '5px 12px', fontSize: 12 }}>
              + Book Fit
            </Link>
          </div>

          {/* Desktop Action Cluster */}
          <div className="olx-nav-actions">
            <Link to="/virtual-try-on" className="olx-icon-action" title="3D Virtual Try-On">
              <CameraIcon size={19} />
              <span>3D Try-On</span>
            </Link>

            <Link
              to="/saved"
              className="olx-icon-action"
              title="Saved Tailoring Designs"
            >
              <HeartIcon size={19} filled={savedCount > 0} />
              <span>{savedCount > 0 ? `Saved (${savedCount})` : 'Saved'}</span>
            </Link>

            {!user ? (
              <Link to="/login" className="olx-icon-action">
                <UserIcon size={19} />
                <span>Login</span>
              </Link>
            ) : (
              <>
                <Link
                  to={
                    user.role === 'admin'
                      ? '/admin-dashboard'
                      : user.role === 'tailor'
                      ? '/tailor-dashboard'
                      : '/dashboard'
                  }
                  className="olx-icon-action"
                  title="Open Dashboard"
                >
                  <UserIcon size={19} />
                  <span>{user.name?.split(' ')[0] || 'Account'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="olx-chip"
                  style={{ padding: '4px 10px', fontSize: 11.5, cursor: 'pointer' }}
                  title="Sign Out"
                >
                  Logout
                </button>
              </>
            )}

            <Link to="/tailors" className="olx-post-btn">
              <span>+</span>
              <span>Book Fit</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Search Row */}
      <form onSubmit={handleSearchSubmit} className="olx-mobile-search-row">
        <div className="olx-search-pill" style={{ height: 40 }}>
          <input
            type="text"
            placeholder='Search "Suits, Tailors, Fabrics"'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ fontSize: 13 }}
          />
          <button type="submit" className="olx-search-circle" style={{ width: 32, height: 32 }} aria-label="Search">
            <SearchIcon size={15} />
          </button>
        </div>
      </form>

      {/* Row 2: ALL CATEGORIES blue pill + scrollable category chips + date */}
      <div className="olx-subbar">
        <div className="container olx-subbar-inner">
          <Link to="/tailors" className="olx-all-cat-btn">
            <MenuIcon size={15} />
            <span>ALL CATEGORIES</span>
          </Link>

          <div className="olx-chips-scroll">
            {SUBBAR_CHIPS.map((chip) => (
              <Link key={chip.label} to={chip.to} className="olx-chip">
                {chip.label}
              </Link>
            ))}
          </div>

          <span className="olx-date-tag num" style={{ fontSize: 12, color: '#5C7A7D', whiteSpace: 'nowrap', flexShrink: 0 }}>
            {todayFormatted}
          </span>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer open">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
            {CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className="olx-chip"
                style={{
                  background: c === selectedCity ? '#3A77FF' : '#FFFFFF',
                  color: c === selectedCity ? '#FFFFFF' : '#002F34',
                  borderColor: c === selectedCity ? '#3A77FF' : '#D8DFE6',
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <Link to="/virtual-try-on?mode=camera" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 700, color: '#3A77FF', fontSize: 14.5 }}>
            Photo &amp; Camera 3D Try-On
          </Link>
          <Link to="/virtual-try-on?mode=arc" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, fontSize: 14 }}>
            Spatial Photo Closet
          </Link>
          <Link to="/saved" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, fontSize: 14 }}>
            Saved Designs {savedCount > 0 ? `(${savedCount})` : ''}
          </Link>
          <Link to="/tailors" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, fontSize: 14 }}>
            Browse All Tailors
          </Link>
          <Link to="/fabrics" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, fontSize: 14 }}>
            Pure Fabric Store
          </Link>
          <Link to="/alterations" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, fontSize: 14 }}>
            Alterations &amp; Fitting
          </Link>
          <Link
            to={
              user
                ? user.role === 'admin'
                  ? '/admin-dashboard'
                  : user.role === 'tailor'
                  ? '/tailor-dashboard'
                  : '/dashboard'
                : '/login'
            }
            onClick={() => setMobileMenuOpen(false)}
            style={{ fontWeight: 600, fontSize: 14 }}
          >
            {user
              ? `${user.role === 'admin' ? 'Admin Console' : user.role === 'tailor' ? 'Tailor Dashboard' : 'My Dashboard'} (${user.name?.split(' ')[0]})`
              : 'Login / Register'}
          </Link>
          {user && (
            <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="btn btn-outline btn-sm">
              Sign Out
            </button>
          )}
        </div>
      )}
    </header>
  );
}
