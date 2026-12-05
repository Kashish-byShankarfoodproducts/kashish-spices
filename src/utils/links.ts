/**
 * ==============================================================================
 * KASHISH MASALE - External & Social Link Helpers
 * ==============================================================================
 * Safe URL & WhatsApp number normalization helpers so admin-configured links
 * (Facebook, Instagram, WhatsApp, Website) always work reliably across all views.
 */

/**
 * Ensures an external URL has an http/https protocol and rejects unsafe schemes.
 */
export function normalizeExternalUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed || trimmed === '#') return '';
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Extracts digits only from a WhatsApp number for wa.me links.
 */
export function normalizeWhatsAppNumber(rawPhone?: string): string {
  return (rawPhone || '').replace(/\D/g, '');
}

/**
 * Builds a complete https://wa.me/... link with an optional pre-filled message.
 */
export function buildWhatsAppUrl(rawPhone?: string, message?: string): string {
  const digits = normalizeWhatsAppNumber(rawPhone);
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
