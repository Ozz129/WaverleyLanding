function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="badge">Entrenamiento canino en casa y exterior</span>
      <h1 id="hero-title">Servicios de entrenamiento canino para una convivencia mejor</h1>
      <p>
        Ayudamos a tutores y perros a construir rutinas claras, obediencia basica y
        habitos saludables con sesiones practicas y personalizadas.
      </p>
      <div className="hero__actions">
        <a className="btn btn--primary" href="#contacto">
          Agendar valoracion
        </a>
        <a className="btn btn--ghost" href="#servicios">
          Ver servicios
        </a>
      </div>
    </section>
  )
}

export default HeroSection
