import { Link, NavLink } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Navbar() {
  const { t, lang, toggleLang } = useLang()
  const nav = t('nav')
  const targetLabel = lang === 'ar' ? 'EN' : 'ع'

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/">
          <span className="navbar__brand-mark" aria-hidden="true" />
          {t('brand')}
        </Link>
        <nav className="navbar__links" aria-label={nav.mainAria}>
          <NavLink to="/" end className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}>
            {nav.home}
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}>
            {nav.projects}
          </NavLink>
          <Link className="navbar__link navbar__link--contact" to="/#contact">
            {nav.contact}
          </Link>
        </nav>
        <button
          type="button"
          className="navbar__toggle"
          onClick={toggleLang}
          aria-label={nav.languageAria}
          title={nav.languageAria}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path d="M12 3a15 15 0 0 1 0 18" />
            <path d="M12 3a15 15 0 0 0 0 18" />
          </svg>
          <span className="navbar__toggle-label" aria-hidden="true">
            {targetLabel}
          </span>
        </button>
      </div>
    </header>
  )
}
