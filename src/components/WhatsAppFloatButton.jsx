import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocationGeo } from '../context/LocationContext';
import {
  ADMIN_CONTACT_FALLBACK,
  loadAdminContact,
  buildAdminWhatsAppUrl,
  buildAdminTelHref,
} from '../utils/adminContact';

const QUICK_TOPICS = [
  {
    id: 'stitching',
    label: 'Custom Stitching',
    text: 'Namaste Pratik Raj, I want to book custom tailoring on TailorConnect. Please share stitching options & pricing.',
  },
  {
    id: 'measure',
    label: 'Home Measurement',
    text: 'Namaste Pratik Raj, I would like to schedule an at-home measurement / local tailor visit.',
  },
  {
    id: 'order',
    label: 'Order / Support',
    text: 'Namaste Pratik Raj, I need help with an existing stitching order on TailorConnect.',
  },
  {
    id: 'tryon',
    label: '3D Try-On Help',
    text: 'Namaste Pratik Raj, I tried an outfit in 3D Virtual Try-On and want tailor advice before ordering.',
  },
];

function WhatsAppIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

/**
 * Global floating WhatsApp launcher wired directly to Admin Pratik Raj's WhatsApp number.
 */
export default function WhatsAppFloatButton() {
  const { user } = useAuth();
  const { city } = useLocationGeo();
  const { pathname } = useLocation();
  const [adminContact, setAdminContact] = useState(ADMIN_CONTACT_FALLBACK);
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0].id);
  const [draftMessage, setDraftMessage] = useState(QUICK_TOPICS[0].text);

  useEffect(() => {
    let mounted = true;
    loadAdminContact().then((info) => {
      if (mounted && info) setAdminContact(info);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Append active location / customer name context cleanly without mutating typed edits unnecessarily
  const fullWhatsAppText = useMemo(() => {
    const contextParts = [];
    if (user?.name) contextParts.push(`Customer: ${user.name}`);
    if (city) contextParts.push(`Location: ${city}`);
    contextParts.push(`Page: ${pathname}`);
    return `${draftMessage.trim()}\n\n[${contextParts.join(' · ')}]`;
  }, [draftMessage, user?.name, city, pathname]);

  const waUrl = useMemo(
    () => buildAdminWhatsAppUrl(adminContact, fullWhatsAppText),
    [adminContact, fullWhatsAppText]
  );

  const directWaUrl = useMemo(
    () => buildAdminWhatsAppUrl(adminContact, `Namaste ${adminContact.name}, I need assistance on TailorConnect${city ? ` (${city})` : ''}.`),
    [adminContact, city]
  );

  const telHref = useMemo(() => buildAdminTelHref(adminContact), [adminContact]);

  const handleTopicPick = (topic) => {
    setSelectedTopic(topic.id);
    setDraftMessage(topic.text);
  };

  return (
    <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 950 }}>
      {open && (
        <div
          role="dialog"
          aria-label={`WhatsApp Chat with Admin ${adminContact.name}`}
          style={{
            position: 'absolute',
            right: 0,
            bottom: 72,
            width: 'min(360px, calc(100vw - 28px))',
            background: '#FFFFFF',
            borderRadius: 18,
            border: '1px solid #FECACA',
            boxShadow: '0 22px 54px -14px rgba(17, 24, 39, 0.28)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
              color: '#FFFFFF',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.2)',
                  border: '1.5px solid rgba(255,255,255,0.45)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                PR
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: '#FFFFFF' }}>
                    {adminContact.name}
                  </p>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      background: 'rgba(255,255,255,0.22)',
                      padding: '2px 7px',
                      borderRadius: 999,
                      letterSpacing: '0.04em',
                    }}
                  >
                    ADMIN
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: 12, color: '#DCFCE7', fontWeight: 500 }}>
                  WhatsApp · {adminContact.phone}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp Chat"
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                border: 'none',
                background: 'rgba(255,255,255,0.18)',
                color: '#FFFFFF',
                cursor: 'pointer',
                fontSize: 16,
                lineHeight: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: 14, background: '#F8FAFC' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: 12,
                padding: '10px 12px',
                fontSize: 13,
                color: '#1E293B',
                lineHeight: 1.5,
                marginBottom: 10,
              }}
            >
              Namaste{user?.name ? ` ${user.name.split(' ')[0]}` : ''}! Chat directly with{' '}
              <strong>{adminContact.name}</strong> ({adminContact.phone}) on WhatsApp for custom stitching,
              pricing, or urgent order help.
            </div>

            <div style={{ marginBottom: 10 }}>
              <p style={{ margin: '0 0 6px', fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Quick Topics
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {QUICK_TOPICS.map((topic) => {
                  const active = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicPick(topic)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: 999,
                        border: active ? '1px solid #16A34A' : '1px solid #CBD5E1',
                        background: active ? '#DCFCE7' : '#FFFFFF',
                        color: active ? '#166534' : '#334155',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label style={{ display: 'block', marginBottom: 10 }}>
              <span style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                Your WhatsApp Message
              </span>
              <textarea
                rows={3}
                value={draftMessage}
                onChange={(e) => setDraftMessage(e.target.value)}
                placeholder={`Write your message for ${adminContact.name}...`}
                style={{
                  width: '100%',
                  borderRadius: 10,
                  border: '1px solid #CBD5E1',
                  padding: '9px 11px',
                  fontSize: 13,
                  lineHeight: 1.45,
                  color: '#0F172A',
                  background: '#FFFFFF',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                }}
              />
            </label>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: '100%',
                padding: '11px 14px',
                borderRadius: 10,
                background: '#25D366',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 14,
                textDecoration: 'none',
                boxShadow: '0 8px 18px -6px rgba(22, 163, 74, 0.55)',
              }}
            >
              <WhatsAppIcon size={18} />
              <span>Send Message on WhatsApp →</span>
            </a>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginTop: 10,
                paddingTop: 10,
                borderTop: '1px solid #E2E8F0',
                fontSize: 12,
              }}
            >
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#15803D', fontWeight: 600, textDecoration: 'none' }}
              >
                Open Quick Chat
              </a>
              <a
                href={telHref}
                style={{ color: '#991B1B', fontWeight: 600, textDecoration: 'none' }}
              >
                Call {adminContact.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp FAB button (reuses .ct-wa-float position reset inside container) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Message Admin ${adminContact.name} on WhatsApp (${adminContact.phone})`}
        aria-expanded={open}
        title={`WhatsApp ${adminContact.name} (${adminContact.phone})`}
        className="ct-wa-float"
        style={{
          position: 'relative',
          right: 'auto',
          bottom: 'auto',
          border: open ? '2px solid #FFFFFF' : 'none',
          cursor: 'pointer',
        }}
      >
        <WhatsAppIcon size={28} />
      </button>
    </div>
  );
}
