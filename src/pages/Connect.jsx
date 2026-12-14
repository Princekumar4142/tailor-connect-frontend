import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, ScissorsIcon, CheckIcon, CalendarIcon } from '../components/Icons';
import {
  ADMIN_CONTACT_FALLBACK,
  loadAdminContact,
  buildAdminWhatsAppUrl,
  buildAdminTelHref,
} from '../utils/adminContact';

export default function Connect() {
  const [adminContact, setAdminContact] = useState(ADMIN_CONTACT_FALLBACK);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Customer Order Help');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadAdminContact().then((info) => {
      if (mounted && info) setAdminContact(info);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const quickWhatsAppUrl = useMemo(
    () =>
      buildAdminWhatsAppUrl(
        adminContact,
        `Namaste ${adminContact.name}, I need TailorConnect concierge support.`
      ),
    [adminContact]
  );

  const composedInquiryWhatsAppUrl = useMemo(() => {
    const lines = [
      `Namaste ${adminContact.name},`,
      `Topic: ${topic}`,
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      email ? `Email: ${email}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);
    return buildAdminWhatsAppUrl(adminContact, lines.join('\n'));
  }, [adminContact, topic, name, phone, email, message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: '#FFFDFD', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: 960 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Concierge &amp; Admin Support</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', fontWeight: 700, color: '#991B1B', marginTop: 6, marginBottom: 10 }}>
            TailorConnect Helpdesk &amp; Direct WhatsApp
          </h1>
          <p style={{ color: '#475569', fontSize: 15.5, maxWidth: 600, margin: '0 auto' }}>
            Questions about doorstep measurements, bridal fittings, or custom orders? Message Admin{' '}
            <strong>{adminContact.name}</strong> directly on WhatsApp ({adminContact.phone}).
          </p>
        </div>

        <div className="connect-grid">
          {/* LEFT: Direct Channels */}
          <div className="card" style={{ padding: 28, border: '1px solid #FECACA', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: '#DC2626',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ScissorsIcon size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: 19, margin: 0, color: '#991B1B' }}>{adminContact.name} · Admin Concierge</h2>
                <div style={{ fontSize: 12.5, color: '#DC2626', fontWeight: 600 }}>TailorConnect Dedicated Quality Desk</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 14.5 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#FEF2F2', color: '#DC2626', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <CalendarIcon size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    WhatsApp &amp; Helpline (Mon–Sat, 9 AM – 9 PM)
                  </div>
                  <a href={buildAdminTelHref(adminContact)} className="num" style={{ fontWeight: 700, fontSize: 17, color: '#141726', textDecoration: 'none' }}>
                    {adminContact.phone}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#FEF2F2', color: '#DC2626', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <CheckIcon size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Official Admin Email</div>
                  <a href={`mailto:${adminContact.email}`} style={{ fontWeight: 700, fontSize: 15.5, color: '#DC2626', textDecoration: 'none' }}>
                    {adminContact.email}
                  </a>
                  <div style={{ fontSize: 12, color: '#64748B' }}>24-hour resolution guarantee on stitching orders</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#FEF2F2', color: '#DC2626', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <MapPinIcon size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Active Service Hubs</div>
                  <div style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.55, marginTop: 2 }}>
                    Bettiah &bull; Kumarbagh &bull; Chanpatiya &bull; Motihari &bull; Patna
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid #F1F5F9', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-pill"
                style={{ background: '#25D366', color: '#FFFFFF', fontWeight: 600, textDecoration: 'none' }}
              >
                WhatsApp {adminContact.name}
              </a>
              <Link to="/register" className="btn btn-outline btn-sm btn-pill">
                Onboard as Master Tailor
              </Link>
            </div>
          </div>

          {/* RIGHT: Message Form */}
          <div className="card" style={{ padding: 28, border: '1px solid #FECACA', background: '#FFFFFF' }}>
            <h2 style={{ fontSize: 20, marginBottom: 6, color: '#991B1B' }}>Send Message to {adminContact.name}</h2>
            <p style={{ fontSize: 13.5, color: '#64748B', marginBottom: 18 }}>
              Fill out your query and send it directly to {adminContact.name} on WhatsApp ({adminContact.phone}), or log a request below.
            </p>

            {submitted ? (
              <div style={{ background: '#ECFDF5', color: '#166534', padding: 24, borderRadius: 10, textAlign: 'center', border: '1px solid #A7F3D0' }}>
                <div style={{ display: 'inline-flex', padding: 10, borderRadius: '50%', background: '#16A34A', color: '#FFFFFF', marginBottom: 10 }}>
                  <CheckIcon size={18} />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 6 }}>Request Ready to Send</h3>
                <p style={{ margin: '0 0 14px', fontSize: 13.5 }}>
                  Thank you, {name}. Click below to forward this inquiry directly to {adminContact.name} on WhatsApp for instant response.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <a
                    href={composedInquiryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-pill"
                    style={{ background: '#25D366', color: '#FFFFFF', fontWeight: 700, textDecoration: 'none' }}
                  >
                    Open in WhatsApp ({adminContact.phone}) →
                  </a>
                  <button type="button" onClick={() => setSubmitted(false)} className="btn btn-outline btn-sm btn-pill">
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label>Topic</label>
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option>Customer Order Help</option>
                    <option>Custom Stitching &amp; Pricing</option>
                    <option>Tailor Partner Onboarding</option>
                    <option>Bridal / Wedding Group Booking</option>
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
                  <textarea rows={3} required placeholder={`Write your message for ${adminContact.name}...`} value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
                  <a
                    href={composedInquiryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-lg"
                    style={{
                      width: '100%',
                      background: '#25D366',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      textAlign: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    Send Directly on WhatsApp ({adminContact.phone}) →
                  </a>
                  <button type="submit" className="btn btn-outline btn-lg" style={{ width: '100%' }}>
                    Save Request Summary
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
