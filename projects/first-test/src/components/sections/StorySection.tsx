type StorySectionProps = {
  title: string
  description: string
  bullets: string[]
  image?: string
  imageAlt?: string
}

export default function StorySection({
  title,
  description,
  bullets,
  image,
  imageAlt,
}: StorySectionProps) {
  return (
    <section className="section section-alt" id="experiencia">
      <div className="section-heading">
        <p className="eyebrow">Experiencia cultural</p>
        <h2>{title}</h2>
      </div>
      <div className="story-layout">
        <div>
          <p className="section-description">{description}</p>
          <ul className="bullet-list">
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
        {image ? (
          <figure className="story-image-wrap">
            <img className="story-image" src={image} alt={imageAlt ?? 'Plato tradicional colombiano'} loading="lazy" />
          </figure>
        ) : null}
      </div>
    </section>
  )
}
