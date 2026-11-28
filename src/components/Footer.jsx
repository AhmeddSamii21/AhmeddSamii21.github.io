import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { getContactMethods } from '../utils/contact.js'
import ContactIcon from './ContactIcon.jsx'

export default function Footer() {
  const { t, lang } = useLang()
  const text = t()
  const methods = getContactMethods(lang)

  return (
    <footer className="footer">
      <div className="footer__inner">
        <Link className="footer__brand" to="/">
          {text.brand}
        </Link>
        <p className="footer__note">{text.footer.note}</p>
        {methods.length > 0 ? (
          <div className="footer__contacts" aria-label={text.footer.contactsAria}>
            {methods.map((method) => {
              const external = method.href.startsWith('http')

              return (
                <a
                  key={method.id}
                  className="footer__icon-link"
                  href={method.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={method.label}
                >
                  <ContactIcon id={method.id} size={18} />
                </a>
              )
            })}
          </div>
        ) : null}
        <p className="footer__rights">{text.footer.rights}</p>
      </div>
    </footer>
  )
}
