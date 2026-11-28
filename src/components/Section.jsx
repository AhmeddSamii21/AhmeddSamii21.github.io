export default function Section({ id, eyebrow, title, description, className = '', children }) {
  const hasHeader = eyebrow || title || description

  return (
    <section id={id} className={`section ${className}`.trim()}>
      <div className="section__inner">
        {hasHeader && (
          <header className="section__header">
            {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
            {title && <h2 className="section__title">{title}</h2>}
            {description && <p className="section__description">{description}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
