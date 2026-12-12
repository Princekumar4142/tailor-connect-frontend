import { Link } from 'react-router-dom';
import { PlumTailorLogo } from './Navbar';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #F3F5F9', background: '#FFFFFF' }}>
      <div className="container-page" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="footer-grid">
          <div style={{ minWidth: 0 }}>
            <PlumTailorLogo />
            <p style={{ marginTop: 12, maxWidth: '36ch', fontSize: 12.5, lineHeight: 1.65, color: '#4B566B' }}>
              Personalised tailoring for women and men, with live 3D outfit try-on and a free designer consultation on every order.
            </p>
            <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Link
                to="/virtual-try-on?mode=camera"
                className="btn btn-primary btn-sm"
                style={{ fontSize: 12 }}
              >
                Try 3D Fit Studio
              </Link>
              <Link
                to="/tailors"
                className="btn btn-secondary btn-sm"
                style={{ fontSize: 12 }}
              >
                Find Master Tailors
              </Link>
            </div>
          </div>

          <nav aria-label="Services">
            <p style={{ marginBottom: 12, fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#141726' }}>
              Help &amp; Services
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8, fontSize: 13.5, color: '#4B566B' }}>
              <li><Link to="/dashboard">Track your order</Link></li>
              <li><Link to="/alterations">Express Alterations</Link></li>
              <li><Link to="/fabrics">Mill Fabric Store</Link></li>
              <li><Link to="/tailors">Book home measurement</Link></li>
            </ul>
          </nav>

          <nav aria-label="Portals">
            <p style={{ marginBottom: 12, fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#141726' }}>
              Platform Portals
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8, fontSize: 13.5, color: '#4B566B' }}>
              <li><Link to="/login">Customer · Tailor · Admin Login</Link></li>
              <li><Link to="/register">Register Your Tailoring Studio</Link></li>
              <li><Link to="/smart-suggestions">Smart Style Advisor</Link></li>
              <li><Link to="/corporate">Corporate Bulk Uniforms</Link></li>
            </ul>
          </nav>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #F3F5F9' }}>
        <div
          className="container-page"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
            paddingTop: 16,
            paddingBottom: 24,
            fontSize: 12,
            color: '#4B566B',
          }}
        >
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} TailorConnect Studio</p>
          <p style={{ margin: 0 }} className="num">
            rajpratik440@gmail.com &middot; +91 6201670460
          </p>
        </div>
      </div>
    </footer>
  );
}
