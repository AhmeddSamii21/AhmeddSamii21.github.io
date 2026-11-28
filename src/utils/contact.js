import { contact } from '../data/contact.js'
import { siteText } from '../data/siteText.js'
import { pick } from '../i18n/LanguageContext.jsx'

export function toInternationalNumber(raw) {
  if (!raw) return ''
  const digits = String(raw).replace(/\D/g, '')
  if (!digits) return ''
  const number = digits.startsWith('00') ? digits.slice(2) : digits
  if (number.startsWith('0') && number.length === 11) return '20' + number.slice(1)
  if (number.startsWith('20')) return number
  return number
}

export function whatsappLink(value, message) {
  if (!value) return ''
  const text = String(value)
  if (text.startsWith('http')) return text
  if (!/^\+?[\d\s().-]+$/.test(text)) return ''
  const number = toInternationalNumber(text)
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message || '')}` : ''
}

export function telLink(raw) {
  const number = toInternationalNumber(raw)
  return number ? `tel:+${number}` : ''
}

export function mailLink(email, subject) {
  return email ? `mailto:${email}?subject=${encodeURIComponent(subject || '')}` : ''
}

function readableNumber(raw) {
  const digits = String(raw).replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('0')) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`
  }
  return digits
}

const methods = [
  { id: 'whatsapp', label: { ar: 'WhatsApp', en: 'WhatsApp' }, value: contact.whatsapp, kind: 'direct' },
  { id: 'phone', label: { ar: 'مكالمة', en: 'Call' }, value: contact.phone, kind: 'direct' },
  { id: 'email', label: { ar: 'إيميل', en: 'Email' }, value: contact.email, kind: 'direct' },
  { id: 'github', label: { ar: 'GitHub', en: 'GitHub' }, value: contact.github, kind: 'social' },
  { id: 'linkedin', label: { ar: 'LinkedIn', en: 'LinkedIn' }, value: contact.linkedin, kind: 'social' },
  { id: 'facebook', label: { ar: 'Facebook', en: 'Facebook' }, value: contact.facebook, kind: 'social' },
  { id: 'mostaql', label: { ar: 'Mostaql', en: 'Mostaql' }, value: contact.mostaql, kind: 'social' },
  { id: 'khamsat', label: { ar: 'Khamsat', en: 'Khamsat' }, value: contact.khamsat, kind: 'social' },
  { id: 'fiverr', label: { ar: 'Fiverr', en: 'Fiverr' }, value: contact.fiverr, kind: 'social' },
  { id: 'upwork', label: { ar: 'Upwork', en: 'Upwork' }, value: contact.upwork, kind: 'social' },
]

export function getContactMethods(lang = 'ar') {
  const dict = siteText[lang] || siteText.en

  return methods
    .filter((method) => method.value)
    .map((method) => {
      const label = pick(method.label, lang)
      let href = method.value
      let text = label

      if (method.id === 'whatsapp') {
        href = whatsappLink(method.value, dict.whatsappMessage)
        text = String(method.value).startsWith('http') ? dict.contact.whatsappChat : readableNumber(method.value)
      } else if (method.id === 'phone') {
        href = telLink(method.value)
        text = readableNumber(method.value)
      } else if (method.id === 'email') {
        href = mailLink(method.value, dict.emailSubject)
        text = method.value
      }

      return { id: method.id, label, text, href, kind: method.kind }
    })
    .filter((method) => method.href)
}
