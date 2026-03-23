type Testimonial = {
  quote: string
  author: string
}

type TestimonialsSectionProps = {
  testimonials: Testimonial[]
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="section" id="testimonios">
      <div className="section-heading">
        <p className="eyebrow">Voces de viajeros</p>
        <h2>Historias inspiradas en experiencias gastronomicas reales</h2>
      </div>
      <div className="cards-grid">
        {testimonials.map((testimonial) => (
          <article key={testimonial.author} className="content-card testimonial-card">
            <p className="quote">"{testimonial.quote}"</p>
            <p className="author">{testimonial.author}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
