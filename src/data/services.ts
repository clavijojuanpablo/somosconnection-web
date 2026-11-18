import type { IconName } from '@components/ui/icons';

export interface Service {
  slug: string;
  title: string;
  /** Frase en negrita que abre la descripción */
  lead: string;
  description: string;
  icon: IconName;
  /** Resalta la tarjeta con el verde profundo de marca */
  featured?: boolean;
  /** Tres etiquetas de lo que incluye, para el índice de /servicios (salen del contenido de su página) */
  highlights: [string, string, string];
}

/**
 * Los 5 servicios. Cada uno tendrá su página en /servicios/[slug].
 * El orden aquí manda en la home, el menú y el footer.
 */
export const SERVICES: Service[] = [
  {
    slug: 'redes-sociales',
    title: 'Redes Sociales',
    lead: 'Que te vean. Que te sigan. Que te compren.',
    description:
      'Gestionamos tus redes sociales con estrategia real: contenido que conecta, campañas que convierten y comunidades que crecen.',
    icon: 'social',
    featured: true,
    highlights: ['Calendario de contenido', 'Reels y stories', 'Informe mensual'],
  },
  {
    slug: 'paginas-web',
    title: 'Páginas Web',
    lead: 'Tu web, tu mejor vendedor.',
    description:
      'Diseñamos y desarrollamos sitios web que se ven bien, cargan rápido y están pensados para convertir visitas en clientes.',
    icon: 'web',
    highlights: ['Diseño a medida', 'SEO desde el primer día', 'Hosting y soporte'],
  },
  {
    slug: 'accesibilidad',
    title: 'Accesibilidad',
    lead: 'Llega a todos. Sin excepción.',
    description:
      'Te ayudamos a que tu presencia digital sea accesible, inclusiva y cumpla con los estándares que cada vez más empresas necesitan cumplir.',
    icon: 'accessibility',
    featured: true,
    highlights: ['Auditoría WCAG', 'Widget de accesibilidad', 'Monitoreo continuo'],
  },
  {
    slug: 'marca-y-branding',
    title: 'Marca y Branding',
    lead: 'Una identidad que habla antes de que tú digas nada.',
    description:
      'Creamos tu imagen de marca desde cero o la actualizamos: logo, paleta, materiales y todo lo que necesitas para proyectar profesionalismo.',
    icon: 'branding',
    highlights: ['Logo e identidad', 'Manual de marca', 'Paleta y tipografía'],
  },
  {
    slug: 'inteligencia-artificial',
    title: 'Inteligencia Artificial',
    lead: 'La IA al servicio de tu negocio, no al revés.',
    description:
      'Automatizamos procesos, integramos herramientas de IA y construimos soluciones que ahorran tiempo y multiplican resultados.',
    icon: 'ai',
    highlights: ['Chatbots y asistentes', 'Automatización de procesos', 'Vídeo e imagen con IA'],
  },
];

export const getService = (slug: string): Service | undefined =>
  SERVICES.find((service) => service.slug === slug);
