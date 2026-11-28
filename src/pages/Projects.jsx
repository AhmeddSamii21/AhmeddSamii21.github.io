import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Section from '../components/Section.jsx'
import { projects } from '../data/projects.js'
import { pick, useLang } from '../i18n/LanguageContext.jsx'

export default function Projects() {
  const { t, lang } = useLang()
  const text = t('projectsPage')

  return (
    <Section eyebrow={text.eyebrow} title={text.title} description={text.description}>
      <div className="grid grid--two">
        {projects.map((project) => {
          const title = pick(project.title, lang)

          return (
            <Card key={project.id} className="project-card">
              <span className="project-card__category">{pick(project.category, lang)}</span>
              <h2 className="card__title">{title}</h2>
              <p className="card__text">{pick(project.description, lang)}</p>
              <div className="project-card__tech" aria-label={text.technologiesAria}>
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
                    aria-label={text.liveDemoAria.replace('{title}', title)}
                  >
                    {text.liveDemo}
                  </Button>
                ) : (
                  <span
                    className="button button--primary button--disabled"
                    aria-disabled="true"
                    aria-label={text.demoSoonAria.replace('{title}', title)}
                  >
                    {text.demoSoon}
                  </span>
                )}
                <Button
                  href={project.repoUrl}
                  variant="outline"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={text.sourceCodeAria.replace('{title}', title)}
                >
                  {text.sourceCode}
                </Button>
              </div>
              {project.note ? <p className="project-card__note">{pick(project.note, lang)}</p> : null}
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
