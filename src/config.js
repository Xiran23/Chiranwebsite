/**
 * Set VITE_WHATSAPP_NUMBER in .env (digits only, with country code, no +).
 * Example: VITE_WHATSAPP_NUMBER=9779800000000
 */
const raw = import.meta.env.VITE_WHATSAPP_NUMBER ?? ''

export function whatsappUrl(prefillMessage = '') {
  const digits = String(raw).replace(/\D/g, '')
  if (!digits) return '#'
  const base = `https://wa.me/${digits}`
  if (!prefillMessage.trim()) return base
  return `${base}?text=${encodeURIComponent(prefillMessage)}`
}

export const hasWhatsApp = () => String(import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '').length > 0
