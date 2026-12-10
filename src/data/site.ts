/**
 * Configuración global del sitio.
 * Punto único de verdad para SEO, datos de contacto y navegación.
 */

export const SITE = {
  name: 'Somos Connection',
  shortName: 'Somos Connection',
  url: 'https://somosconnection.com',
  locale: 'es_ES',
  lang: 'es',
  title: 'Somos Connection | Agencia de Marketing Digital',
  titleTemplate: '%s | Somos Connection',
  description:
    'Agencia de marketing digital que combina gestión de redes, desarrollo web, branding e inteligencia artificial para que tu negocio se vea mejor, llegue más lejos y venda más.',
  themeColor: '#4ecfb0',
  defaultOgImage: '/og-default.jpg',
  twitterHandle: '',
} as const;

export const CONTACT = {
  address: 'Calle Fuerteventura, Planta 0 oficina 1, 28703 San Sebastián de los Reyes, Madrid',
  addressShort: 'Calle Fuerteventura, Planta 0 oficina 1 28703, San Sebastián de Los Reyes, Madrid',
  locality: 'San Sebastián de los Reyes',
  region: 'Madrid',
  postalCode: '28703',
  country: 'ES',
  /**
   * Coordenadas de Calle de Fuerteventura (geocodificadas con Nominatim/OSM).
   * Es el centro de la calle: la dirección no trae número, así que la chincheta
   * marca la vía, no el portal. Al tener el número, afínalas.
   */
  latitude: 40.5569437,
  longitude: -3.6192816,
  phone: '(+34) 679 77 92 84',
  phoneHref: '+34679779284',
  email: 'info@somosconnection.com',
  whatsappHref: 'https://wa.me/34679779284',
} as const;

/** Perfiles reales de la agencia. Hoy solo hay estos tres: no inventes más (el JSON-LD y el pie los leen de aquí). */
export const SOCIALS = [
  { name: 'Facebook', href: 'https://www.facebook.com/SOMOSCONNECTION2024', icon: 'facebook' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/somosconnection/', icon: 'linkedin' },
  { name: 'Instagram', href: 'https://www.instagram.com/somosconnection_/', icon: 'instagram' },
] as const;

export const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Portafolio', href: '/portafolio' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Blog', href: '/blog' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Políticas de Privacidad', href: '/politica-de-privacidad' },
  { label: 'Términos y Condiciones', href: '/terminos-y-condiciones' },
] as const;

/**
 * Destino del formulario de contacto: los mensajes llegan a `FORM_TO` a través de FormSubmit
 * (https://formsubmit.co), un servicio sin cuenta ni servidor propio, que encaja con un sitio estático.
 *
 * ACTIVACIÓN: la primera vez que se envía un mensaje, FormSubmit manda un correo de activación a `FORM_TO`;
 * hay que pulsar el enlace una vez. En ese correo viene además un código alfanumérico: **cámbialo por el
 * correo en la URL del endpoint** (`/ajax/<código>`) para que la dirección no quede visible en el HTML, donde
 * la leen los robots que recogen correos para enviar spam.
 *
 * Vacío = el formulario avisa en pantalla en vez de fingir el envío (no se pierde ningún mensaje).
 */
export const FORM_TO = 'juan.clavijo@somosconnection.com';
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_TO}`;

/**
 * Demo reel del hero.
 * `youtubeId` carga el iframe solo al abrir el modal (coste inicial = 0).
 * Para servir un MP4 propio, rellena `selfHostedSrc` y déjalo con prioridad.
 */
export const DEMO_REEL = {
  youtubeId: 'ScMzIvxBSi4', // TODO: sustituir por el ID real del demo reel
  selfHostedSrc: '', // p.ej. '/video/demo-reel.mp4'
  title: 'Demo Reel — Somos Connection',
} as const;
