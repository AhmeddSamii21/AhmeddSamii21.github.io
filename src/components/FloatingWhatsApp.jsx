import { contact } from '../data/contact.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { whatsappLink } from '../utils/contact.js'
import ContactIcon from './ContactIcon.jsx'

export default function FloatingWhatsApp() {
  const { t } = useLang()
  const text = t()

  if (!contact.whatsapp) return null

  const href = whatsappLink(contact.whatsapp, text.whatsappMessage)
  if (!href) return null

  return (
    <a
      className="floating-whatsapp"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text.contact.whatsappAria}
      title={text.contact.whatsappAria}
    >
      <ContactIcon id="whatsapp" size={28} />
    </a>
  )
}
