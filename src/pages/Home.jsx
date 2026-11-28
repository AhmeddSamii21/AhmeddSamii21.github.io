import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import ContactIcon from '../components/ContactIcon.jsx'
import Section from '../components/Section.jsx'
import { projects } from '../data/projects.js'
import { pick, useLang } from '../i18n/LanguageContext.jsx'
import { getContactMethods } from '../utils/contact.js'

export default function Home() {
  const { hash } = useLocation()
  const { t, lang } = useLang()
  const { hero, services, projects: preview, contact: contactText } = t('home')
  const projectText = t('projectsPage')
  const contactUi = t('contact')
  const methods = getContactMethods(lang)
  const direct = methods.filter((method) => method.kind === 'direct')
  const social = methods.filter((method) => method.kind === 'social')

  useEffect(() => {
    if (hash === '#contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <>
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">{hero.eyebrow}</p>
            <h1 className="hero__title">{hero.name}</h1>
            <p className="hero__tagline">{hero.tagline}</p>
            <p className="hero__description">{hero.description}</p>
            <div className="hero__actions">
              <Button to="/projects">{hero.primaryCta}</Button>
              <Button to="/#contact" variant="outline">
                {hero.secondaryCta}
              </Button>
            </div>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__window">
              <div className="hero__window-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="hero__window-body">
                <div className="hero__window-lines">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="hero__window-tiles">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
            <span className="hero__visual-label">{hero.visualLabel}</span>
          </div>
        </div>
      </section>

      <Section eyebrow={services.eyebrow} title={services.title} description={services.description}>
        <div className="grid grid--three">
          {services.items.map((item) => (
            <Card key={item.title} className="service-card">
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow={preview.eyebrow} title={preview.title} description={preview.description}>
        <div className="grid grid--two">
          {projects.map((project) => {
            const title = pick(project.title, lang)

            return (
              <Card key={project.id} className="project-card">
                <span className="project-card__category">{pick(project.category, lang)}</span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{pick(project.description, lang)}</p>
                <div className="project-card__tech" aria-label={projectText.technologiesAria}>
                  {project.tech.map((item) => (
                    <span key={item} className="project-card__chip">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="project-card__actions">
                  {project.liveUrl ? (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={projectText.liveDemoAria.replace('{title}', title)}
                    >
                      {projectText.liveDemo}
                    </Button>
                  ) : (
                    <span
                      className="button button--primary button--disabled"
                      aria-disabled="true"
                      aria-label={projectText.demoSoonAria.replace('{title}', title)}
                    >
                      {projectText.demoSoon}
                    </span>
                  )}
                  <Button
                    href={project.repoUrl}
                    variant="outline"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={projectText.sourceCodeAria.replace('{title}', title)}
                  >
                    {projectText.sourceCode}
                  </Button>
                </div>
                {project.note ? <p className="project-card__note">{pick(project.note, lang)}</p> : null}
              </Card>
            )
          })}
        </div>
        <div className="section__actions">
          <Button to="/projects" variant="outline">
            {preview.cta}
          </Button>
        </div>
      </Section>

      <Section
        id="contact"
        className="contact"
        eyebrow={contactText.eyebrow}
        title={contactText.title}
        description={contactText.description}
      >
        <div className="contact__direct">
          {direct.map((method) => {
            const external = method.href.startsWith('http')

            return (
              <a
                key={method.id}
                className={`contact-card${method.id === 'whatsapp' ? ' contact-card--primary' : ''}`}
                href={method.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={method.text}
              >
                <span className="contact-card__icon">
                  <ContactIcon id={method.id} size={26} />
                </span>
                <span className="contact-card__label">{method.label}</span>
                <span className="contact-card__text">{method.text}</span>
              </a>
            )
          })}
        </div>
        {social.length > 0 ? (
          <div className="contact__social">
            {social.map((method) => (
              <a
                key={method.id}
                className="contact-chip"
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${method.label} ${contactUi.opensInNewTab}`}
              >
                <ContactIcon id={method.id} size={18} />
                {method.label}
              </a>
            ))}
          </div>
        ) : null}
      </Section>
    </>
  )
}
