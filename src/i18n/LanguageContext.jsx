import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { siteText } from '../data/siteText.js'

const STORAGE_KEY = 'portfolio-lang'
const LanguageContext = createContext(null)

export function pick(field, lang = 'ar') {
  if (field && typeof field === 'object' && ('ar' in field || 'en' in field)) {
    return field[lang] ?? field.en ?? field.ar ?? ''
  }
  return field ?? ''
}

function readStoredLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'ar' || saved === 'en') return saved
  } catch {
    // Storage can be blocked in private mode or by browser settings.
  }
  return 'ar'
}

function valueAt(object, path) {
  if (!path) return object
  return path.split('.').reduce((current, key) => {
    if (current && typeof current === 'object' && current[key] !== undefined) return current[key]
    return undefined
  }, object)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    document.title = siteText[lang]?.pageTitle || siteText.en.pageTitle

    const description = siteText[lang]?.pageDescription || siteText.en.pageDescription
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [lang, dir])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures; the site still works for this session.
    }
  }, [lang])

  const t = useCallback(
    (path) => {
      const current = valueAt(siteText[lang], path)
      if (current !== undefined) return current
      return valueAt(siteText.en, path)
    },
    [lang],
  )

  const toggleLang = useCallback(() => {
    setLang((current) => (current === 'ar' ? 'en' : 'ar'))
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLang must be used inside LanguageProvider')
  return context
}
