import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#0D0F14',
        color: '#D1D5DB',
        paddingTop: 64,
        paddingBottom: 36,
        fontSize: 13.5,
      }}
    >
      <div className="container">
        <div
          className="footer-grid"
          style={{
            paddingBottom: 44,
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '8px',
                  background: '#FFFFFF',
                  color: '#0D0F14',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '0.06em',
                }}
              >
                TC
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: '#FFFFFF' }}>
                  TailorConnect
                </div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9CA3AF', fontWeight: 600 }}>
                  Spatial Tailoring Studio
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: '#9CA3AF', lineHeight: 1.6, marginBottom: 18 }}>
              Bespoke custom tailoring, 3D spatial try-on, 360-degree fabric inspection, and doorstep measurement trials.
            </p>
            <div style={{ fontSize: 12, color: '#E5E7EB', background: 'rgba(255, 255, 255, 0.06)', padding: '6px 12px', borderRadius: 'var(--radius-xs)', display: 'inline-block', border: '1px solid rgba(255,255,255,0.1)' }}>
              100% Precision Fit Guarantee
            </div>
          </div>

          {/* Spatial & Services */}
          <div>
            <div style={{ fontWeight: 600, color: '#FFFFFF', textTransform: 'uppercase', fontSize: 11, letterSpacing: '0.1em', marginBottom: 16 }}>
              Spatial &amp; Services
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link to="/virtual-try-on" style={{ color: '#9CA3AF' }}>3D Camera Mirror</Link></li>
              <li><a href="/virtualfit.html" target="_blank" rel="noopener noreferrer" style={{ color: '#9CA3AF' }}>VirtualFit Spatial Arc</a></li>
              <li><a href="/vellum.html" target="_blank" rel="noopener noreferrer" style={{ color: '#9CA3AF' }}>VELLUM 360° Turntable</a></li>
              <li><Link to="/tailors" style={{ color: '#9CA3AF' }}>Master Tailors</Link></li>
              <li><Link to="/alterations" style={{ color: '#9CA3AF' }}>Precision Alterations</Link></li>
            </ul>
          </div>

          {/* Garments & Sourcing */}
          <div>
            <div style={{ fontWeight: 600, color: '#FFFFFF', textTransform: 'uppercase', fontSize: 11, letterSpacing: '0.1em', marginBottom: 16 }}>
              Garments &amp; Mills
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link to="/tailors?service=Suits" style={{ color: '#9CA3AF' }}>Two &amp; Three-Piece Suits</Link></li>
              <li><Link to="/tailors?service=Sherwani" style={{ color: '#9CA3AF' }}>Bandhgalas &amp; Sherwanis</Link></li>
              <li><Link to="/tailors?service=Couture" style={{ color: '#9CA3AF' }}>Bridal Blouses &amp; Couture</Link></li>
              <li><Link to="/fabrics" style={{ color: '#9CA3AF' }}>Pure Fabric Catalog</Link></li>
              <li><Link to="/corporate" style={{ color: '#9CA3AF' }}>Corporate Uniforms</Link></li>
            </ul>
          </div>

          {/* Concierge */}
          <div>
            <div style={{ fontWeight: 600, color: '#FFFFFF', textTransform: 'uppercase', fontSize: 11, letterSpacing: '0.1em', marginBottom: 16 }}>
              Concierge
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: '#9CA3AF' }}>
              <div className="num">Phone: <strong style={{ color: '#FFFFFF' }}>+91 6201670460</strong></div>
              <div>Email: <a href="mailto:rajpratik440@gmail.com" style={{ color: '#E5E7EB' }}>rajpratik440@gmail.com</a></div>
              <div>Hubs: Patna, Bhagalpur, Ranchi, Delhi</div>
              <div style={{ marginTop: 6 }}>
                <Link to="/register" className="btn btn-outline btn-sm btn-pill" style={{ color: '#FFFFFF', background: 'transparent', borderColor: 'rgba(255,255,255,0.25)', width: '100%', textAlign: 'center' }}>
                  Join as Master Tailor
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 24,
            fontSize: 12,
            color: '#6B7280',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>&copy; {new Date().getFullYear()} TailorConnect. Precision Bespoke Tailoring.</div>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link to="/connect">Contact</Link>
            <Link to="/smart-suggestions">Style Advisor</Link>
            <Link to="/market-insights">Industry Data</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
