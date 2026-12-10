/**
 * Idiomas del sitio: español (por defecto, sin prefijo) e inglés (bajo /en, con rutas en inglés).
 *
 * Las rutas «canónicas» del código son las españolas: los componentes escriben `/servicios/paginas-web`
 * y pasan por `localize(path, lang)`, que devuelve `/en/services/web-design` en inglés. Así, añadir un
 * enlace solo exige envolverlo, y el mapa de rutas vive en un único sitio.
 *
 * El blog NO se traduce (decisión del cliente, dic 2026): en inglés, `localize('/blog…')` deja la ruta
 * española y el menú lo marca con «ES».
 */

export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

/** Para `Intl` (fechas, números) */
export const INTL_LOCALE: Record<Lang, string> = { es: 'es-ES', en: 'en-GB' };
/** Para Open Graph */
export const OG_LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_GB' };

/** Slug en inglés de cada servicio (la clave es el slug español, que es el id interno) */
export const SERVICE_SLUGS_EN: Record<string, string> = {
  'redes-sociales': 'social-media',
  'paginas-web': 'web-design',
  'marca-y-branding': 'branding',
  'inteligencia-artificial': 'artificial-intelligence',
  accesibilidad: 'accessibility',
};

/** Páginas fijas: ruta española → ruta inglesa */
const STATIC_ROUTES: Record<string, string> = {
  '/': '/en',
  '/servicios': '/en/services',
  '/portafolio': '/en/portfolio',
  '/nosotros': '/en/about',
  '/contacto': '/en/contact',
  '/politica-de-privacidad': '/en/privacy-policy',
  '/terminos-y-condiciones': '/en/terms-and-conditions',
};

/** Rutas que solo existen en español */
const SPANISH_ONLY = /^\/(blog|\d{4})(\/|$)/;

const trim = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

/** El idioma de la página que se está pintando (Astro lo saca de la URL con la config `i18n`) */
export const getLang = (astro: { currentLocale?: string | undefined }): Lang =>
  astro.currentLocale === 'en' ? 'en' : 'es';

/**
 * Traduce una ruta española al idioma pedido. Conserva el ancla (`#contacto`) y la query.
 * Las rutas sin equivalente (blog) se quedan en español.
 */
export const localize = (path: string, lang: Lang): string => {
  if (lang === 'es' || !path.startsWith('/')) return path;

  const match = path.match(/^([^?#]*)(.*)$/)!;
  const base = trim(match[1] || '/');
  const rest = match[2];

  if (SPANISH_ONLY.test(base)) return path;
  if (STATIC_ROUTES[base]) return STATIC_ROUTES[base] + rest;

  const service = base.match(/^\/servicios\/([^/]+)$/);
  if (service && SERVICE_SLUGS_EN[service[1]]) return `/en/services/${SERVICE_SLUGS_EN[service[1]]}${rest}`;

  return `/en${base}${rest}`;
};

/** Lo contrario: de una ruta inglesa a su ruta española */
export const unlocalize = (path: string): string => {
  const base = trim(path);
  if (!base.startsWith('/en')) return base;

  const found = Object.entries(STATIC_ROUTES).find(([, en]) => en === base);
  if (found) return found[0];

  const service = base.match(/^\/en\/services\/([^/]+)$/);
  if (service) {
    const es = Object.entries(SERVICE_SLUGS_EN).find(([, en]) => en === service[1]);
    if (es) return `/servicios/${es[0]}`;
  }
  return base.replace(/^\/en/, '') || '/';
};

/**
 * Las dos versiones de la página actual, para el selector de idioma y los `hreflang`.
 * `null` si la página no existe en ese idioma (el blog en inglés).
 */
export const alternates = (pathname: string): Record<Lang, string | null> => {
  const es = unlocalize(pathname);
  const hasEnglish = !SPANISH_ONLY.test(es) && es !== '/404';
  return { es, en: hasEnglish ? localize(es, 'en') : null };
};

/** Elige la variante del idioma: `pick(lang, { es: 'Hola', en: 'Hello' })` */
export const pick = <T>(lang: Lang, variants: Record<Lang, T>): T => variants[lang];
