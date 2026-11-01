import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#FFFFFF',
        borderTop: '1px solid var(--border)',
        paddingTop: 54,
        paddingBottom: 36,
        color: 'var(--ink-secondary)',
        fontSize: 14,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr',
            gap: 40,
            paddingBottom: 40,
            borderBottom: '1px solid var(--border)',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <img
                src="/images/logo.png"
                alt="ThreadCraft Tailor Connect Logo"
                style={{ height: 42, width: 42, objectFit: 'contain' }}
              />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: 'var(--ink)' }}>
                  Thread<span style={{ color: 'var(--thread)' }}>Craft</span>
                </div>
                <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass-dark)', fontWeight: 700 }}>
                  Tailor Connect
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', maxWidth: 300, lineHeight: 1.55 }}>
              A digital-first tailor onboarding and service platform connecting master craftsmen with customers for custom stitching, alterations, and fabric sourcing.
            </p>
            <div style={{ marginTop: 14, fontSize: 13, color: 'var(--ink)' }}>
              <strong>Motto:</strong> <em>"Custom tailoring at your fingertips"</em>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontWeight: 700, color: 'var(--ink)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.08em', marginBottom: 14 }}>
              Services
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
              <li><Link to="/tailors">Find a Tailor</Link></li>
              <li><Link to="/virtual-try-on">Virtual Try-On Studio</Link></li>
              <li><Link to="/smart-suggestions">Smart Style Recommender</Link></li>
              <li><Link to="/fabrics">Fabric Sourcing Store</Link></li>
              <li><Link to="/alterations">Alterations &amp; Hemming</Link></li>
            </ul>
          </div>

          {/* Business & Deck */}
          <div>
            <div style={{ fontWeight: 700, color: 'var(--ink)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.08em', marginBottom: 14 }}>
              Company &amp; Deck
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
              <li><Link to="/market-insights">Market Size (₹42,400 Cr)</Link></li>
              <li><Link to="/market-insights">Monetization Breakdown</Link></li>
              <li><Link to="/corporate">Corporate Uniforms</Link></li>
              <li><Link to="/register">Tailor Onboarding</Link></li>
              <li>
                <a href="https://tailorconnect.my.canva.site/" target="_blank" rel="noopener noreferrer">
                  Pitch Presentation ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Slide 13 Contact Information */}
          <div>
            <div style={{ fontWeight: 700, color: 'var(--ink)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.08em', marginBottom: 14 }}>
              Connect With Us
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
              <div>
                <strong>Presented by:</strong> Pratik &amp; Team
              </div>
              <div>
                <strong>Email:</strong> <a href="mailto:rajpratik440@gmail.com" style={{ color: 'var(--thread)' }}>rajpratik440@gmail.com</a>
              </div>
              <div>
                <strong>Call us:</strong> <a href="tel:6201670460" style={{ color: 'var(--ink)' }}>6201670460</a>
              </div>
              <div>
                <strong>Social Media:</strong> <a href="https://instagram.com/pratik_barnawal" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brass-dark)' }}>@pratik_barnawal</a>
              </div>
              <div style={{ color: 'var(--ink-muted)', fontSize: 12, marginTop: 4 }}>
                Regional Hubs: Bhagalpur &bull; Patna &bull; Ranchi
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 24,
            fontSize: 12.5,
            color: 'var(--ink-muted)',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} ThreadCraft (Tailor Connect). All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <span>Verified 15% Platform Mediation Guarantee</span>
            <span>Doorstep Measurement Visits</span>
            <span>Transparent Pricing in INR (₹)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
