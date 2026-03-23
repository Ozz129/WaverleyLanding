type Pillar = {
  title: string
  description: string
}

type PillarsSectionProps = {
  pillars: Pillar[]
}

export default function PillarsSection({ pillars }: PillarsSectionProps) {
  return (
    <section className="section" id="propuesta">
      <div className="section-heading">
        <p className="eyebrow">Propuesta de valor</p>
        <h2>Sabores que preservan identidad, territorio y tradicion</h2>
      </div>
      <div className="cards-grid">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="content-card">
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
