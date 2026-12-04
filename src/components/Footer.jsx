import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      {/* OLX-style Light Grey Directory Footer */}
      <div style={{ background: '#EBEEEF', padding: '36px 0 40px', color: '#002F34', fontSize: 12.5 }}>
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase' }}>
                Popular Locations
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7, color: '#5C7A7D' }}>
                <li><Link to="/tailors?city=Patna">Patna</Link></li>
                <li><Link to="/tailors?city=Bhagalpur">Bhagalpur</Link></li>
                <li><Link to="/tailors?city=Ranchi">Ranchi</Link></li>
                <li><Link to="/tailors?city=Kolkata">Kolkata</Link></li>
                <li><Link to="/tailors?city=New+Delhi">New Delhi</Link></li>
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase' }}>
                Trending Services
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7, color: '#5C7A7D' }}>
                <li><Link to="/tailors?service=Suits">Two-Piece Suits</Link></li>
                <li><Link to="/tailors?service=Women">Bridal Blouses</Link></li>
                <li><Link to="/alterations">Express Alterations</Link></li>
                <li><Link to="/fabrics">Mill Fabric Store</Link></li>
                <li><Link to="/corporate">Corporate Uniforms</Link></li>
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase' }}>
                3D Try-On Studio
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7, color: '#5C7A7D' }}>
                <li><Link to="/virtual-try-on?mode=camera">Live Camera Mirror</Link></li>
                <li><a href="/virtualfit.html" target="_blank" rel="noopener noreferrer">VirtualFit Spatial Arc</a></li>
                <li><a href="/vellum.html" target="_blank" rel="noopener noreferrer">VELLUM 360° Turntable</a></li>
                <li><Link to="/smart-suggestions">Smart Style Advisor</Link></li>
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase' }}>
                TailorConnect
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7, color: '#5C7A7D' }}>
                <li><Link to="/register">Register as Tailor</Link></li>
                <li><Link to="/connect">Contact Concierge</Link></li>
                <li><Link to="/market-insights">Market Insights</Link></li>
                <li><Link to="/dashboard">Track Orders</Link></li>
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase' }}>
                Support
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, color: '#5C7A7D' }}>
                <span className="num">Helpline: +91 6201670460</span>
                <span>Email: rajpratik440@gmail.com</span>
                <span>Mon–Sat · 9 AM to 9 PM</span>
                <div style={{ marginTop: 6 }}>
                  <Link to="/virtual-try-on" className="btn btn-primary btn-sm">
                    Launch 3D Try-On
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OLX Deep Teal Bottom Strip */}
      <div style={{ background: '#002F34', color: '#FFFFFF', padding: '16px 0', fontSize: 12 }}>
        <div className="container flex-between">
          <div>TailorConnect India &bull; Custom Tailoring &amp; Spatial Fitting</div>
          <div>All rights reserved &copy; {new Date().getFullYear()} TailorConnect</div>
        </div>
      </div>
    </footer>
  );
}
