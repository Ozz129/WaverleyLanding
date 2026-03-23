type CtaSectionProps = {
  title: string
  description: string
  primary: string
  secondary: string
  brand: string
}

export default function CtaSection({ title, description, primary, secondary, brand }: CtaSectionProps) {
  return (
    <section className="section cta-section" id="reserva">
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="cta-row">
        <button className="btn btn-primary" type="button">
          {primary}
        </button>
        <button className="btn btn-secondary" type="button">
          {secondary}
        </button>
      </div>
      <footer className="footer">
        <p>{brand}</p>
        <p>Cocina tradicional colombiana para turistas y food lovers.</p>
      </footer>
    </section>
  )
}
