type HeroStat = {
  label: string
  value: string
}

type HeroSectionProps = {
  eyebrow: string
  title: string
  description: string
  primaryCta: string
  secondaryCta: string
  stats: HeroStat[]
  image: string
  imageAlt: string
}

export default function HeroSection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  stats,
  image,
  imageAlt,
}: HeroSectionProps) {
  return (
    <section className="section hero" id="inicio">
      <div className="hero-layout">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
          <div className="cta-row">
            <button className="btn btn-primary" type="button">
              {primaryCta}
            </button>
            <button className="btn btn-secondary" type="button">
              {secondaryCta}
            </button>
          </div>
        </div>
        <figure className="hero-image-wrap">
          <img className="hero-image" src={image} alt={imageAlt} />
        </figure>
      </div>
      <div className="stats-grid" aria-label="Metricas principales">
        {stats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
