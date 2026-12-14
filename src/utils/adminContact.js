import { getPublicConfig } from '../api/endpoints';

export const ADMIN_CONTACT_FALLBACK = {
  name: 'Pratik Raj',
  phone: '+91 6201670460',
  whatsappNumber: '916201670460',
  email: 'rajpratik440@gmail.com',
};

let cachedContact = null;
let inflightPromise = null;

/**
 * Fetches live admin WhatsApp & phone contact metadata from /api/payments/config
 * with an in-memory cache and safe fallback to Pratik Raj (+91 6201670460).
 */
export async function loadAdminContact() {
  if (cachedContact) return cachedContact;
  if (inflightPromise) return inflightPromise;

  inflightPromise = getPublicConfig()
    .then((res) => {
      const remote = res?.data?.adminContact;
      if (remote && remote.whatsappNumber) {
        cachedContact = {
          name: remote.name || ADMIN_CONTACT_FALLBACK.name,
          phone: remote.phone || ADMIN_CONTACT_FALLBACK.phone,
          whatsappNumber: remote.whatsappNumber || ADMIN_CONTACT_FALLBACK.whatsappNumber,
          email: remote.email || ADMIN_CONTACT_FALLBACK.email,
        };
      } else {
        cachedContact = ADMIN_CONTACT_FALLBACK;
      }
      return cachedContact;
    })
    .catch(() => ADMIN_CONTACT_FALLBACK)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

/**
 * Builds a clean wa.me WhatsApp deep link targeting Admin Pratik Raj.
 */
export function buildAdminWhatsAppUrl(adminContact, message) {
  const digits = String(adminContact?.whatsappNumber || ADMIN_CONTACT_FALLBACK.whatsappNumber).replace(/\D/g, '') || '916201670460';
  const cleanMsg = String(message || '').trim();
  return cleanMsg
    ? `https://wa.me/${digits}?text=${encodeURIComponent(cleanMsg)}`
    : `https://wa.me/${digits}`;
}

/**
 * Strips non-digit characters (preserving leading +) for tel: links.
 */
export function buildAdminTelHref(adminContact) {
  const digits = String(adminContact?.whatsappNumber || ADMIN_CONTACT_FALLBACK.whatsappNumber).replace(/\D/g, '') || '916201670460';
  return `tel:+${digits}`;
}
