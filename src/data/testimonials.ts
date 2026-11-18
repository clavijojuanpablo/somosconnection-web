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
