import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#0B0F19', color: '#E5E7EB', fontSize: 13 }}>
      <div style={{ padding: '52px 0 44px' }}>
        <div className="container">
          <div className="footer-grid">
            {/* Brand Summary */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect width="32" height="32" rx="8" fill="#FFFFFF" />
                  <path d="M9.5 11.5h13M16 11.5v11" stroke="#0B0F19" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M11 20.5c1.4 1.6 3.1 2.2 5 2.2 3.2 0 5.5-2.1 5.5-4.9" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                  TailorConnect
                </span>
              </div>
              <p style={{ margin: '0 0 18px', color: '#9CA3AF', fontSize: 13, lineHeight: 1.65, maxWidth: 270 }}>
                Try custom bespoke garments on your own photo in 3D before stitching, then book a verified master tailor to measure and deliver at home.
              </p>
              <Link
                to="/virtual-try-on?mode=camera"
                className="btn btn-sm btn-pill"
                style={{ background: '#FFFFFF', color: '#0B0F19', padding: '8px 16px' }}
              >
                Open 3D Try-On
              </Link>
            </div>

            {/* Services */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 11.5, color: '#FFFFFF', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Custom Stitching
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9, color: '#9CA3AF' }}>
                <li><Link to="/item/two-three-piece-bespoke-suit">Bespoke Suits</Link></li>
                <li><Link to="/item/bridal-zardozi-saree-blouse">Bridal Blouses</Link></li>
                <li><Link to="/item/royal-wedding-sherwani">Wedding Sherwani</Link></li>
                <li><Link to="/alterations">Express Alterations</Link></li>
                <li><Link to="/fabrics">Mill Fabric Store</Link></li>
              </ul>
            </div>

            {/* 3D Lab */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 11.5, color: '#FFFFFF', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                3D Fit Studio
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9, color: '#9CA3AF' }}>
                <li><Link to="/virtual-try-on?mode=camera">Photo &amp; Camera Mirror</Link></li>
                <li><Link to="/virtual-try-on?mode=arc">Spatial Photo Arc</Link></li>
                <li><Link to="/saved">Saved Designs</Link></li>
                <li><Link to="/smart-suggestions">Style Advisor</Link></li>
              </ul>
            </div>

            {/* Portals */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 11.5, color: '#FFFFFF', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Platform Portals
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9, color: '#9CA3AF' }}>
                <li><Link to="/login">Customer · Tailor · Admin</Link></li>
                <li><Link to="/register">Register Atelier</Link></li>
                <li><Link to="/tailors?city=Patna">Tailors in Patna</Link></li>
                <li><Link to="/tailors?city=Bhagalpur">Tailors in Bhagalpur</Link></li>
                <li><Link to="/corporate">Corporate Contracts</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 11.5, color: '#FFFFFF', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Concierge
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9, color: '#9CA3AF' }}>
                <span className="num">+91 6201670460</span>
                <span>rajpratik440@gmail.com</span>
                <span>Mon–Sat · 9 AM to 9 PM</span>
                <Link to="/connect" style={{ color: '#93C5FD', fontWeight: 600 }}>
                  Contact Tailor Support &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '18px 0', color: '#6B7280', fontSize: 12 }}>
        <div className="container flex-between">
          <div>TailorConnect India &bull; Bespoke Stitching &amp; AI 3D Try-On</div>
          <div>&copy; {new Date().getFullYear()} TailorConnect</div>
        </div>
      </div>
    </footer>
  );
}
