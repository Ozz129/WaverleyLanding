import type { CookingTechnique } from '../../lib/content'

type TechniquesSectionProps = {
  techniques: CookingTechnique[]
}

export default function TechniquesSection({ techniques }: TechniquesSectionProps) {
  return (
    <section className="section section-alt" id="tecnicas">
      <div className="section-heading">
        <p className="eyebrow">Tecnicas tradicionales</p>
        <h2>La cocina colombiana se expresa en formas de preparacion diversas</h2>
      </div>
      <div className="cards-grid">
        {techniques.map((technique) => (
          <article key={technique.name} className="content-card">
            <h3>{technique.name}</h3>
            <p>{technique.examples}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
