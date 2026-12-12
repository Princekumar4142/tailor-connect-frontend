import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#0F172A', color: '#E2E8F0', fontSize: 13 }}>
      <div style={{ padding: '48px 0 40px' }}>
        <div className="container">
          <div className="footer-grid">
            {/* Brand Summary */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    overflow: 'hidden',
                    background: '#1E293B',
                    display: 'inline-block',
                  }}
                >
                  <img src="/images/logo.png" alt="TailorConnect" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </span>
                <span style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                  TailorConnect
                </span>
              </div>
              <p style={{ margin: '0 0 16px', color: '#94A3B8', fontSize: 13, lineHeight: 1.6, maxWidth: 280 }}>
                India&rsquo;s custom tailoring &amp; 3D virtual fitting platform. Preview outfits on your own photo before booking a verified master tailor at home.
              </p>
              <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-sm btn-pill">
                Try Outfits in 3D
              </Link>
            </div>

            {/* Services */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 12.5, color: '#FFFFFF', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Stitching Services
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, color: '#94A3B8' }}>
                <li><Link to="/item/two-three-piece-bespoke-suit">Bespoke Suits</Link></li>
                <li><Link to="/item/bridal-zardozi-saree-blouse">Bridal Blouses</Link></li>
                <li><Link to="/item/royal-wedding-sherwani">Wedding Sherwani</Link></li>
                <li><Link to="/alterations">Express Alterations</Link></li>
                <li><Link to="/fabrics">Mill Fabric Store</Link></li>
              </ul>
            </div>

            {/* 3D & Tools */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 12.5, color: '#FFFFFF', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                3D Fitting Lab
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, color: '#94A3B8' }}>
                <li><Link to="/virtual-try-on?mode=camera">Photo &amp; Camera Mirror</Link></li>
                <li><Link to="/virtual-try-on?mode=arc">Spatial Photo Swapper</Link></li>
                <li><Link to="/saved">Saved Designs</Link></li>
                <li><Link to="/smart-suggestions">Smart Style Advisor</Link></li>
              </ul>
            </div>

            {/* Platform Portals */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 12.5, color: '#FFFFFF', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Portals &amp; Cities
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, color: '#94A3B8' }}>
                <li><Link to="/login">Customer, Tailor &amp; Admin</Link></li>
                <li><Link to="/register">Join as Master Tailor</Link></li>
                <li><Link to="/tailors?city=Patna">Tailors in Patna</Link></li>
                <li><Link to="/tailors?city=Bhagalpur">Tailors in Bhagalpur</Link></li>
                <li><Link to="/corporate">Corporate Bulk Orders</Link></li>
              </ul>
            </div>

            {/* Concierge */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 12.5, color: '#FFFFFF', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Customer Support
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, color: '#94A3B8' }}>
                <span className="num">+91 6201670460</span>
                <span>rajpratik440@gmail.com</span>
                <span>Mon–Sat · 9 AM to 9 PM</span>
                <Link to="/connect" style={{ color: '#60A5FA', fontWeight: 600 }}>
                  Contact Tailor Support &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div style={{ borderTop: '1px solid #1E293B', padding: '16px 0', color: '#64748B', fontSize: 12 }}>
        <div className="container flex-between">
          <div>TailorConnect India &bull; Custom Stitching &amp; AI 3D Fitting</div>
          <div>&copy; {new Date().getFullYear()} TailorConnect. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
