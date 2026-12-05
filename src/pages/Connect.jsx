import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, ScissorsIcon, CheckIcon, CalendarIcon } from '../components/Icons';

export default function Connect() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Customer Order Help');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: '#F7F9FA', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: 960 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Concierge &amp; Partner Support</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', fontWeight: 700, color: '#002F34', marginTop: 6, marginBottom: 10 }}>
            TailorConnect Customer &amp; Tailor Helpdesk
          </h1>
          <p style={{ color: '#5C7A7D', fontSize: 15.5, maxWidth: 580, margin: '0 auto' }}>
            Questions about doorstep measurements, bridal fittings, tailor onboarding, or corporate bulk orders? Connect with our fitting concierge team.
          </p>
        </div>

        <div className="connect-grid">
          {/* LEFT: Direct Channels */}
          <div className="card" style={{ padding: 28, border: '1px solid #D8DFE6', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: '#002F34',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ScissorsIcon size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: 19, margin: 0, color: '#002F34' }}>TailorConnect India</h2>
                <div style={{ fontSize: 12.5, color: '#3A77FF', fontWeight: 600 }}>Dedicated Fitting &amp; Quality Desk</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 14.5 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#EDF3FF', color: '#3A77FF', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <CalendarIcon size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>Helpline (Mon–Sat, 9 AM – 9 PM)</div>
                  <a href="tel:6201670460" className="num" style={{ fontWeight: 700, fontSize: 17, color: '#002F34' }}>
                    +91 6201670460
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#EDF3FF', color: '#3A77FF', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <CheckIcon size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>Official Support Email</div>
                  <a href="mailto:rajpratik440@gmail.com" style={{ fontWeight: 700, fontSize: 15.5, color: '#3A77FF' }}>
                    rajpratik440@gmail.com
                  </a>
                  <div style={{ fontSize: 12, color: '#5C7A7D' }}>24-hour resolution guarantee on order disputes</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#EDF3FF', color: '#3A77FF', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <MapPinIcon size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#5C7A7D', textTransform: 'uppercase' }}>Active Service Hubs</div>
                  <div style={{ fontSize: 13.5, color: '#2B4B4E', lineHeight: 1.55, marginTop: 2 }}>
                    Patna &bull; Bhagalpur &bull; Ranchi &bull; Kolkata &bull; New Delhi
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid #E5EAEE', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/916201670460"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm btn-pill"
              >
                WhatsApp Concierge
              </a>
              <Link to="/register" className="btn btn-outline btn-sm btn-pill">
                Onboard as Master Tailor
              </Link>
            </div>
          </div>

          {/* RIGHT: Message Form */}
          <div className="card" style={{ padding: 28, border: '1px solid #D8DFE6', background: '#FFFFFF' }}>
            <h2 style={{ fontSize: 20, marginBottom: 6, color: '#002F34' }}>Send an Inquiry</h2>
            <p style={{ fontSize: 13.5, color: '#5C7A7D', marginBottom: 18 }}>
              Share your query regarding custom commissions, tailor onboarding, or bulk corporate contracts.
            </p>

            {submitted ? (
              <div style={{ background: '#ECFDF5', color: '#16794F', padding: 24, borderRadius: 8, textAlign: 'center', border: '1px solid #A7F3D0' }}>
                <div style={{ display: 'inline-flex', padding: 10, borderRadius: '50%', background: '#16794F', color: '#FFFFFF', marginBottom: 10 }}>
                  <CheckIcon size={18} />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 6 }}>Request Received</h3>
                <p style={{ margin: 0, fontSize: 13.5 }}>
                  Thank you, {name}. Our {topic.toLowerCase()} desk will contact you on {phone || email}.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn btn-outline btn-sm btn-pill" style={{ marginTop: 14 }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label>Topic</label>
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option>Customer Order Help</option>
                    <option>Tailor Partner Onboarding</option>
                    <option>Bridal / Wedding Group Booking</option>
                    <option>Corporate Uniforms Quote</option>
                  </select>
                </div>

                <div className="field">
                  <label>Your Name</label>
                  <input type="text" required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="form-grid-2">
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
                  <textarea rows={3} required placeholder="Describe how our fitting team can assist you..." value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
