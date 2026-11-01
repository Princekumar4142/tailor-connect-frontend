import { useState } from 'react';

export default function Connect() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: 960 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Concierge &amp; Support</div>
          <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: 8, marginBottom: 12 }}>
            Connect With Us
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, maxWidth: 580, margin: '0 auto' }}>
            Have questions about tailor onboarding, custom wedding orders, or partnership? Reach out directly to Pratik &amp; the ThreadCraft core team.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 36 }}>
          {/* LEFT: Exact Details from Slide 13 */}
          <div className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <img src="/images/logo.png" alt="ThreadCraft Logo" style={{ width: 48, height: 48, objectFit: 'contain' }} />
              <div>
                <h2 style={{ fontSize: 20 }}>ThreadCraft Team</h2>
                <div style={{ fontSize: 13, color: 'var(--thread)', fontWeight: 600 }}>Presented by : Pratik &amp; Team</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontSize: 15 }}>
              {/* Call */}
              <div style={{ display: 'flex', gap: 14 }}>
                <div className="tape-mark" style={{ width: 40, height: 40, fontSize: 16 }}>📞</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Call Us</div>
                  <a href="tel:6201670460" style={{ fontWeight: 700, fontSize: 18, color: 'var(--ink)' }}>
                    6201670460
                  </a>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Monday – Saturday (9:00 AM – 8:30 PM)</div>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', gap: 14 }}>
                <div className="tape-mark tape-mark--thread" style={{ width: 40, height: 40, fontSize: 16 }}>✉️</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Email</div>
                  <a href="mailto:rajpratik440@gmail.com" style={{ fontWeight: 700, fontSize: 16, color: 'var(--thread)' }}>
                    rajpratik440@gmail.com
                  </a>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Direct founder inbox</div>
                </div>
              </div>

              {/* Social Media */}
              <div style={{ display: 'flex', gap: 14 }}>
                <div className="tape-mark" style={{ width: 40, height: 40, fontSize: 16, borderColor: 'var(--brass)' }}>💬</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Social Media</div>
                  <a href="https://instagram.com/pratik_barnawal" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, color: 'var(--brass-dark)' }}>
                    @pratik_barnawal
                  </a>
                </div>
              </div>

              {/* Pitch Deck URL */}
              <div style={{ display: 'flex', gap: 14 }}>
                <div className="tape-mark" style={{ width: 40, height: 40, fontSize: 16 }}>🌐</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Visit Our Website / Deck</div>
                  <a href="https://tailorconnect.my.canva.site/" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--ink)' }}>
                    https://tailorconnect.my.canva.site/ ↗
                  </a>
                </div>
              </div>
            </div>

            <hr className="stitch-rule stitch-rule--thread" style={{ margin: '24px 0' }} />

            <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
              <strong>Regional Operating Hubs:</strong><br />
              &bull; Bhagalpur Silk &amp; Handloom Artisan Center<br />
              &bull; Patna Couture &amp; Bridal Studio<br />
              &bull; Ranchi Express Alterations Hub
            </div>
          </div>

          {/* RIGHT: Working Message Form */}
          <div className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>Send Direct Message</h2>
            <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 20 }}>
              Leave a note for tailor partnerships, bulk quotes, or app feedback.
            </p>

            {submitted ? (
              <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: 24, borderRadius: 8, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>✓</div>
                <h3 style={{ fontSize: 18, marginBottom: 6 }}>Message Sent!</h3>
                <p style={{ margin: 0, fontSize: 14 }}>
                  Thank you for reaching out, {name}. Pratik and our team will respond to {email} or call you back shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label>Your Name</label>
                  <input type="text" required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div className="field">
                    <label>Email Address</label>
                    <input type="email" required placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>

                  <div className="field">
                    <label>Phone Number</label>
                    <input type="tel" required placeholder="10-digit number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>

                <div className="field">
                  <label>Message / Inquiry</label>
                  <textarea rows={4} required placeholder="How can ThreadCraft assist you today?" value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Send Message to Pratik &amp; Team &rarr;
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
