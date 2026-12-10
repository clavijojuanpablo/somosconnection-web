import type { Lang } from '@/i18n';

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Avatar en /public/avatares. Sustituir por fotos reales cuando las haya. */
  avatar: string;
}

/** Testimonios de ejemplo — pendientes de validar con el cliente. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Un equipo muy profesional. Entendieron nuestra marca desde el primer momento.',
    name: 'Daniel Restrepo',
    role: 'Gerente de Operaciones',
    rating: 5,
    avatar: '/avatares/avatar-01.svg',
  },
  {
    quote:
      'Pasamos de tener una web que no vendía a recibir solicitudes todas las semanas. El cambio fue inmediato.',
    name: 'Laura Méndez',
    role: 'Fundadora, Zoé Fisioterapia',
    rating: 5,
    avatar: '/avatares/avatar-02.svg',
  },
  {
    quote:
      'Nos acompañaron en todo el proceso de accesibilidad. Hoy cumplimos la normativa y nuestros clientes lo notan.',
    name: 'Andrés Gil',
    role: 'Director de Tecnología',
    rating: 5,
    avatar: '/avatares/avatar-03.svg',
  },
  {
    quote:
      'La automatización con IA nos ahorró más de veinte horas al mes. Fue la mejor inversión del año.',
    name: 'Carolina Sánchez',
    role: 'Responsable de Marketing',
    rating: 5,
    avatar: '/avatares/avatar-04.svg',
  },
];

/** Los mismos testimonios en inglés (traducción nuestra; los originales son en español) */
const TEXT_EN: Pick<Testimonial, 'quote' | 'role'>[] = [
  { quote: 'A very professional team. They understood our brand from the very first moment.', role: 'Operations Manager' },
  {
    quote: 'We went from a website that did not sell to receiving enquiries every week. The change was immediate.',
    role: 'Founder, Zoé Fisioterapia',
  },
  {
    quote: 'They guided us through the whole accessibility process. Today we comply with the regulations and our customers notice.',
    role: 'Chief Technology Officer',
  },
  {
    quote: 'AI automation saved us more than twenty hours a month. It was the best investment of the year.',
    role: 'Head of Marketing',
  },
];

export const getTestimonials = (lang: Lang): Testimonial[] =>
  lang === 'en' ? TESTIMONIALS.map((item, index) => ({ ...item, ...TEXT_EN[index] })) : TESTIMONIALS;
