import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#1C1917',
        color: '#E7E1D8',
        paddingTop: 60,
        paddingBottom: 36,
        fontSize: 14,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 40,
            paddingBottom: 44,
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  background: 'var(--thread)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                }}
              >
                ✂️
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: '#FFFFFF' }}>
                  Tailor<span style={{ color: 'var(--thread)' }}>Connect</span>
                </div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass)', fontWeight: 700 }}>
                  Custom Fitting App
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: '#A8A29E', lineHeight: 1.6, marginBottom: 16 }}>
              India's premier bespoke tailoring and custom fitting platform. Handcrafted garments, digital 9-point measurement profiles, and doorstep trial fittings.
            </p>
            <div style={{ fontSize: 12.5, color: '#FFFFFF', background: 'rgba(255, 255, 255, 0.08)', padding: '8px 12px', borderRadius: 'var(--radius-xs)', display: 'inline-block' }}>
              ✨ <strong>100% Fit Perfection Guarantee</strong>
            </div>
          </div>

          {/* Bespoke Services */}
          <div>
            <div style={{ fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.08em', marginBottom: 16 }}>
              Bespoke Services
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5 }}>
              <li><Link to="/tailors" style={{ color: '#D6CDC0' }}>Explore Master Tailors</Link></li>
              <li><Link to="/virtual-try-on" style={{ color: '#D6CDC0' }}>Custom Studio &amp; Fitting</Link></li>
              <li><Link to="/fabrics" style={{ color: '#D6CDC0' }}>Pure Fabrics Marketplace</Link></li>
              <li><Link to="/alterations" style={{ color: '#D6CDC0' }}>Express Alterations</Link></li>
              <li><Link to="/tailors" style={{ color: '#D6CDC0' }}>Doorstep Measurement Visit</Link></li>
            </ul>
          </div>

          {/* Garments & Styles */}
          <div>
            <div style={{ fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.08em', marginBottom: 16 }}>
              Handcrafted Styles
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5 }}>
              <li><Link to="/tailors?service=Suits" style={{ color: '#D6CDC0' }}>Bespoke 2 &amp; 3-Piece Suits</Link></li>
              <li><Link to="/tailors?service=Sherwani" style={{ color: '#D6CDC0' }}>Royal Bandhgalas &amp; Sherwanis</Link></li>
              <li><Link to="/tailors?service=Couture" style={{ color: '#D6CDC0' }}>Bridal Blouses &amp; Lehengas</Link></li>
              <li><Link to="/tailors?service=Shirts" style={{ color: '#D6CDC0' }}>Tailored Dress Shirts &amp; Trousers</Link></li>
              <li><Link to="/corporate" style={{ color: '#D6CDC0' }}>Corporate &amp; Hotel Uniforms</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <div style={{ fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.08em', marginBottom: 16 }}>
              Support &amp; Concierge
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5, color: '#D6CDC0' }}>
              <div>📞 <strong>+91 6201670460</strong> (9 AM – 9 PM)</div>
              <div>✉️ <a href="mailto:rajpratik440@gmail.com" style={{ color: 'var(--brass)' }}>rajpratik440@gmail.com</a></div>
              <div>📍 Hubs in <strong>Patna, Bhagalpur, Ranchi &amp; New Delhi</strong></div>
              <div style={{ marginTop: 6 }}>
                <Link to="/register" className="btn btn-outline btn-sm" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)', width: '100%', textAlign: 'center' }}>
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
            fontSize: 12.5,
            color: '#A8A29E',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} TailorConnect. All rights reserved. Handcrafted with precision.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Fit Guarantee Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
