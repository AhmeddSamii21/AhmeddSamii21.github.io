import Button from '../components/Button.jsx'
import Section from '../components/Section.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLang()
  const text = t('notFound')

  return (
    <Section className="centered-section" eyebrow={text.code} title={text.title} description={text.description}>
      <Button to="/">{text.back}</Button>
    </Section>
  )
}
