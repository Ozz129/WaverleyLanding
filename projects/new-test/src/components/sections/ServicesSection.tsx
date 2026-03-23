import SectionTitle from '../ui/SectionTitle'

const services = [
  {
    title: 'Obediencia basica',
    description: 'Comandos esenciales como sentarse, quedarse, venir al llamado y caminar sin tirar de la correa.',
  },
  {
    title: 'Correccion de conductas',
    description: 'Apoyo para ladridos excesivos, ansiedad por separacion, saltos y conductas que afectan la convivencia.',
  },
  {
    title: 'Socializacion guiada',
    description: 'Rutinas progresivas para mejorar la relacion con personas, otros perros y nuevos entornos.',
  },
]

function ServicesSection() {
  return (
    <section id="servicios" className="section">
      <SectionTitle
        eyebrow="Servicios"
        title="Programas adaptados a cada etapa"
        subtitle="Contenido placeholder editable para ajustar segun edad, raza y objetivos."
      />
      <div className="grid grid--3">
        {services.map((service) => (
          <article className="card" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
