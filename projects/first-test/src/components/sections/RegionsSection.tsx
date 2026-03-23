import type { RegionDish } from '../../lib/content'

type RegionsSectionProps = {
  regions: RegionDish[]
}

export default function RegionsSection({ regions }: RegionsSectionProps) {
  return (
    <section className="section" id="regiones">
      <div className="section-heading">
        <p className="eyebrow">Diversidad regional</p>
        <h2>Un mapa de sabores para explorar Colombia desde el plato</h2>
      </div>
      <div className="regions-grid">
        {regions.map((item) => (
          <article key={item.region} className="region-card">
            <h3>{item.region}</h3>
            <p>{item.dishes}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
