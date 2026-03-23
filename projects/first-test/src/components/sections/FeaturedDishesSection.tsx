import type { DishHighlight } from '../../lib/content'

type FeaturedDishesSectionProps = {
  dishes: DishHighlight[]
}

export default function FeaturedDishesSection({ dishes }: FeaturedDishesSectionProps) {
  return (
    <section className="section" id="platos-destacados">
      <div className="section-heading">
        <p className="eyebrow">Platos destacados</p>
        <h2>Sabores emblematicos para recorrer Colombia bocado a bocado</h2>
      </div>
      <div className="dish-grid">
        {dishes.map((dish) => (
          <article key={dish.title} className="dish-card">
            <img className="dish-image" src={dish.image} alt={dish.alt} loading="lazy" />
            <div className="dish-body">
              <p className="dish-region">{dish.region}</p>
              <h3>{dish.title}</h3>
              <p>{dish.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
