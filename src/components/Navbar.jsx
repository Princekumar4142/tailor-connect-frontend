import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      style={{
        background: '#FFFFFF',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 8px rgba(24, 35, 48, 0.04)',
      }}
    >
      {/* Top micro-bar for motto from Slide 1 & Slide 13 contact */}
      <div
        style={{
          background: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border)',
          fontSize: '12px',
          color: 'var(--ink-secondary)',
          padding: '4px 0',
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>🧵 <em>"Custom tailoring at your fingertips"</em> — Bhagalpur &amp; Patna Service Hub</span>
          <div style={{ display: 'flex', gap: 16 }}>
            <span>📞 <strong>6201670460</strong></span>
            <span>✉️ rajpratik440@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Brand Logo with Image for genuine visibility */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src="/images/logo.png"
            alt="ThreadCraft Tailor Connect"
            style={{
              height: 48,
              width: 48,
              objectFit: 'contain',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              background: '#FFFFFF',
              padding: '2px',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 21, color: 'var(--ink)', lineHeight: 1.1 }}>
              Thread<span style={{ color: 'var(--thread)' }}>Craft</span>
            </span>
            <span style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brass-dark)', fontWeight: 700 }}>
              Tailor Connect
            </span>
          </div>
        </Link>

        {/* Navigation links mapped to Pitch Deck */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 14, fontWeight: 600, color: 'var(--ink-secondary)' }}>
          <Link to="/tailors" style={{ color: 'var(--ink)' }}>Find Tailors</Link>
          <Link to="/virtual-try-on" style={{ color: 'var(--thread)' }}>✨ Virtual Try-On</Link>
          <Link to="/smart-suggestions">Smart Quiz</Link>
          <Link to="/fabrics">Fabric Store</Link>
          <Link to="/alterations">Alterations</Link>
          <Link to="/market-insights" style={{ opacity: 0.85 }}>Pitch Deck Stats</Link>
          <Link to="/corporate">Corporate Bulk</Link>
          <Link to="/connect">Connect</Link>

          <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 4px' }} />

          {!user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
            </div>
          )}

          {user && user.role === 'customer' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link to="/dashboard" className="btn btn-outline btn-sm">
                👤 My Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm" title="Log out">
                Log out
              </button>
            </div>
          )}

          {user && user.role === 'tailor' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link to="/tailor-dashboard" className="btn btn-secondary btn-sm">
                🪡 My Workshop
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm" title="Log out">
                Log out
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
