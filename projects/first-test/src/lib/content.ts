export type RegionDish = {
  region: string
  dishes: string
}

export type CookingTechnique = {
  name: string
  examples: string
}

export type DishHighlight = {
  title: string
  region: string
  description: string
  image: string
  alt: string
}

import heroImage from '../assets/4.jpg'
import dishSamplerImage from '../assets/1.jpeg'
import roastedDishImage from '../assets/2.jpeg'
import seafoodDishImage from '../assets/3.jpeg'

export const landingContent = {
  brand: 'Sabores de Colombia',
  hero: {
    eyebrow: 'Patrimonio culinario vivo',
    title: 'Descubre Colombia a traves de sus sabores tradicionales',
    description:
      'Vive experiencias gastronomicas que conectan historia, territorio y memoria colectiva. Desde las cocinas del Caribe hasta los fogones andinos, cada plato cuenta una historia.',
    primaryCta: 'Explorar rutas gastronomicas',
    secondaryCta: 'Ver platos por region',
    stats: [
      { label: 'Regiones culinarias destacadas', value: '10+' },
      { label: 'Tecnicas tradicionales vivas', value: '7' },
      { label: 'Origenes culturales que se fusionan', value: '4' },
    ],
    image: heroImage,
    imageAlt: 'Bandeja paisa tradicional servida con frijoles, arroz, huevo y platano',
  },
  featuredDishes: [
    {
      title: 'Bandeja paisa',
      region: 'Antioquia',
      description:
        'Un icono de la cocina montanera: frijoles, arroz, huevo, chicharron, chorizo, arepa y aguacate.',
      image: heroImage,
      alt: 'Bandeja paisa completa con frijoles, arroz, arepa y aguacate',
    },
    {
      title: 'Picada para compartir',
      region: 'Andina y Caribe',
      description:
        'Tabla abundante para mesa familiar, con fritos, carnes y acompanamientos para celebrar en comunidad.',
      image: dishSamplerImage,
      alt: 'Picada colombiana surtida en plato redondo',
    },
    {
      title: 'Asado campesino',
      region: 'Orinoquia',
      description:
        'Preparaciones doradas y de fuego directo que resaltan la tradicion del asado en celebraciones llaneras.',
      image: roastedDishImage,
      alt: 'Plato asado con guarniciones de papas y vegetales',
    },
  ] as DishHighlight[],
  valuePillars: [
    {
      title: 'Tradicion que se transmite',
      description:
        'La cocina tradicional colombiana se aprende haciendo, de generacion en generacion, en hogares, plazas y cocinas familiares.',
    },
    {
      title: 'Diversidad regional autentica',
      description:
        'Cada territorio expresa su identidad con ingredientes locales, tecnicas propias y formas de compartir la comida.',
    },
    {
      title: 'Cultura, sabor y pertenencia',
      description:
        'Las cocinas tradicionales son patrimonio cultural inmaterial y fortalecen el sentido de identidad y orgullo por lo propio.',
    },
  ],
  techniques: [
    { name: 'Horneado', examples: 'Amasijos, galletas y arepas' },
    { name: 'Asado o a la plancha', examples: 'Arepas y carnes de coccion directa' },
    { name: 'Hervido', examples: 'Sancocho, ajiaco, chupi y mazamorra chiquita' },
    { name: 'Al vapor', examples: 'Tamales y envueltos' },
    { name: 'A la parrilla', examples: 'Carne a la llanera y chorizos' },
    { name: 'Frito', examples: 'Arepa de huevo, aborrajados y tajadas de platano' },
    { name: 'Estofado', examples: 'Cocido boyacense' },
  ] as CookingTechnique[],
  regionalDishes: [
    {
      region: 'Amazonia',
      dishes: 'Casabe, farina, pescado moqueado, mojojoy asado, tucupi y frutos nativos.',
    },
    {
      region: 'Region Cundiboyacense',
      dishes: 'Ajiaco, changua, cuchucos, cocido boyacense y papas chorreadas.',
    },
    {
      region: 'Pacifico',
      dishes: 'Sancocho de pescado, encocados, tapao de pescado y patacon verde.',
    },
    {
      region: 'Antioquia y Viejo Caldas',
      dishes: 'Bandeja paisa, frijoles con arroz, hogao, pandequeso y mazamorra.',
    },
    {
      region: 'Valle del Cauca',
      dishes: 'Sancocho valluno, arroz atollado, pandebono, lulada y champus.',
    },
    {
      region: 'Caribe',
      dishes: 'Arroz con camarones, arepa de huevo, butifarra, mote de name y bollos.',
    },
    {
      region: 'Tolima y Huila',
      dishes: 'Lechona, asado huilense y viudos de pescado.',
    },
    {
      region: 'Orinoquia',
      dishes: 'Ternera a la llanera, casabe y hallaca criolla.',
    },
  ] as RegionDish[],
  storytelling: {
    title: 'Una experiencia para viajeros que quieren comer con contexto',
    description:
      'No solo pruebas platos: entiendes tecnicas, ingredientes y simbolos que hacen parte de la vida cotidiana colombiana. Nuestra curaduria conecta cocina, territorio y cultura para una experiencia memorable.',
    bullets: [
      'Relatos de origen: indigena, iberico, africano y mestizo.',
      'Ingredientes y productos agropecuarios locales de economia campesina.',
      'Contexto cultural de cada preparacion: celebracion, union y supervivencia.',
    ],
    image: seafoodDishImage,
    imageAlt: 'Plato de fideos con mariscos y tomate en presentacion contemporanea',
  },
  testimonials: [
    {
      quote:
        'Cada parada fue una clase viva de cultura colombiana. Aprendi por que un sancocho es mucho mas que una receta.',
      author: 'Lucia P., viajera gastronomica',
    },
    {
      quote:
        'Me encanto conocer la diversidad regional en un solo viaje: sabores distintos, misma calidez en cada mesa.',
      author: 'Marc D., foodie internacional',
    },
  ],
  faqs: [
    {
      question: 'Que hace unica a la gastronomia colombiana?',
      answer:
        'Su diversidad regional y la fusion historica de tradiciones indigenas, africanas, europeas y mestizas, visibles en ingredientes, tecnicas y formas de compartir la comida.',
    },
    {
      question: 'La experiencia es apta para turistas sin conocimiento culinario?',
      answer:
        'Si. El recorrido esta pensado para food lovers y viajeros curiosos, con explicaciones simples sobre historia, platos y contextos culturales.',
    },
    {
      question: 'Incluyen opciones vegetarianas o ajustes alimentarios?',
      answer:
        'Si. Podemos adaptar parte de la experiencia segun preferencias alimentarias y disponibilidad local en cada region.',
    },
  ],
  cta: {
    title: 'Vive Colombia plato a plato',
    description:
      'Reserva una experiencia gastronomica autentica y descubre por que la cocina tradicional colombiana es memoria, territorio y celebracion.',
    primary: 'Reservar experiencia',
    secondary: 'Solicitar itinerario',
  },
}
