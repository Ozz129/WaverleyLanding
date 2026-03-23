import SectionTitle from '../ui/SectionTitle'

const benefits = [
  'Metodologia positiva y progresiva',
  'Sesiones practicas para casa y paseo',
  'Seguimiento semanal con recomendaciones claras',
  'Plan editable segun progreso del perro',
]

function BenefitsSection() {
  return (
    <section className="section section--soft">
      <SectionTitle
        eyebrow="Beneficios"
        title="Resultados que se sienten en el dia a dia"
      />
      <ul className="benefits-list">
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    </section>
  )
}

export default BenefitsSection
