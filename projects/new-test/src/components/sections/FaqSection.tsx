import SectionTitle from '../ui/SectionTitle'

const faqs = [
  {
    question: 'Cuantas sesiones necesito para ver avances?',
    answer: 'Como referencia inicial, entre 4 y 8 sesiones permiten consolidar bases. Este bloque es editable.',
  },
  {
    question: 'Trabajan con cachorros y perros adultos?',
    answer: 'Si. Adaptamos ejercicios y ritmo segun edad, energia y objetivos de cada familia.',
  },
  {
    question: 'Las sesiones son presenciales o virtuales?',
    answer: 'Puedes combinar sesiones presenciales con seguimiento virtual segun disponibilidad.',
  },
]

function FaqSection() {
  return (
    <section className="section">
      <SectionTitle eyebrow="FAQ" title="Preguntas frecuentes" />
      <div className="faq-list">
        {faqs.map((faq) => (
          <article className="faq-item" key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FaqSection
