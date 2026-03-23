type FaqItem = {
  question: string
  answer: string
}

type FaqSectionProps = {
  items: FaqItem[]
}

export default function FaqSection({ items }: FaqSectionProps) {
  return (
    <section className="section section-alt" id="faq">
      <div className="section-heading">
        <p className="eyebrow">Preguntas frecuentes</p>
        <h2>Todo lo que necesitas saber antes de reservar</h2>
      </div>
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
