import type { IconName } from '@components/ui/icons';
import type { Lang } from '@/i18n';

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

/** Los mismos servicios en inglés. `slug` sigue siendo el español: es el id interno (la ruta la da `localize`). */
export const SERVICES_EN: Service[] = [
  {
    ...SERVICES[0],
    title: 'Social Media',
    lead: 'Get seen. Get followed. Get bought from.',
    description:
      'We manage your social media with a real strategy: content that connects, campaigns that convert and communities that grow.',
    highlights: ['Content calendar', 'Reels and stories', 'Monthly report'],
  },
  {
    ...SERVICES[1],
    title: 'Web Design',
    lead: 'Your website, your best salesperson.',
    description:
      'We design and build websites that look great, load fast and are made to turn visitors into customers.',
    highlights: ['Custom design', 'SEO from day one', 'Hosting and support'],
  },
  {
    ...SERVICES[2],
    title: 'Accessibility',
    lead: 'Reach everyone. No exceptions.',
    description:
      'We help make your digital presence accessible, inclusive and compliant with the standards more and more companies are required to meet.',
    highlights: ['WCAG audit', 'Accessibility widget', 'Ongoing monitoring'],
  },
  {
    ...SERVICES[3],
    title: 'Branding',
    lead: 'An identity that speaks before you say a word.',
    description:
      'We create your brand image from scratch or refresh it: logo, palette, materials and everything you need to look professional.',
    highlights: ['Logo and identity', 'Brand guidelines', 'Palette and typography'],
  },
  {
    ...SERVICES[4],
    title: 'Artificial Intelligence',
    lead: 'AI working for your business, not the other way round.',
    description:
      'We automate processes, integrate AI tools and build solutions that save time and multiply results.',
    highlights: ['Chatbots and assistants', 'Process automation', 'AI video and images'],
  },
];

export const getServices = (lang: Lang): Service[] => (lang === 'en' ? SERVICES_EN : SERVICES);

export const getService = (slug: string, lang: Lang = 'es'): Service | undefined =>
  getServices(lang).find((service) => service.slug === slug);
