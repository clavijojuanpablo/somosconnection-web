import type { ImageMetadata } from 'astro';

import { IA_VIDEOS, formatDuration, videoText } from './ia-videos';
import type { Lang } from '@/i18n';

import matrizCover from '@assets/images/portafolio/matriz-solidaria-portada.png';
import matrizP1 from '@assets/images/portafolio/matriz-solidaria-pagina-1.jpg';
import ecovidaCover from '@assets/images/portafolio/ecovida-portada.png';
import ecovidaP1 from '@assets/images/portafolio/ecovida-pagina-1.png';
import ecovidaP2 from '@assets/images/portafolio/ecovida-pagina-2.png';
import ecovidaRedes from '@assets/images/portafolio/ecovida-redes.png';
import splCover from '@assets/images/portafolio/spl-consulting-portada.png';
import splP1 from '@assets/images/portafolio/spl-consulting-pagina-1.png';
import splP2 from '@assets/images/portafolio/spl-consulting-pagina-2.jpg';
import blacksoilCover from '@assets/images/portafolio/blacksoil-portada.png';
import blacksoilP1 from '@assets/images/portafolio/blacksoil-pagina-1.png';
import uenCover from '@assets/images/portafolio/un-estado-natural-portada.png';
import uenP1 from '@assets/images/portafolio/un-estado-natural-pagina-1.jpg';
import integradosCover from '@assets/images/portafolio/grupolisman-integrados-portada.png';
import integradosP1 from '@assets/images/portafolio/grupolisman-integrados-pagina-1.jpg';
import integradosRedes from '@assets/images/portafolio/grupolisman-integrados-redes.png';
import matrizRedes from '@assets/images/portafolio/matriz-solidaria-redes.png';
import agroCover from '@assets/images/portafolio/agrocompany-portada.png';
import agroP1 from '@assets/images/portafolio/agrocompany-pagina-1.jpg';
import zoeCover from '@assets/images/portafolio/clinica-zoe-portada.png';
import zoeP1 from '@assets/images/portafolio/clinica-zoe-pagina-1.jpg';

export interface ProjectCategory {
  id: string;
  label: string;
  /** Color del badge sobre la miniatura */
  color: string;
}

export interface Project {
  id: string;
  /** Nombre del proyecto o de la marca */
  title: string;
  /** Una línea de contexto bajo el título (sector o qué hace el cliente) */
  client: string;
  category: ProjectCategory['id'];
  /**
   * Portada. Los proyectos reales traen un `ImageMetadata` de src/assets (se optimiza con
   * <Image />); los de relleno, una ruta de /public (SVG) con su `width`/`height`.
   */
  image: ImageMetadata | string;
  width?: number;
  height?: number;
  alt: string;
  /**
   * Capturas de página completa de la web. Si las hay, la tarjeta abre el visor de proyectos
   * (portada + capturas con scroll); si no, el Lightbox de una sola imagen.
   */
  pages?: ImageMetadata[];
  /** Sitio real, si está en línea y se quiere enlazar desde el visor */
  href?: string;
  /**
   * Reel de vídeo vertical (9:16). La tarjeta pinta la portada en vertical y, al pulsar, abre el reproductor de
   * reels (`ia/ReelPlayer.astro`) en vez del visor de capturas.
   */
  video?: { slug: string; duration: string };
  /** Proyecto de relleno: se conserva en el archivo pero NUNCA se publica (ver PUBLISHED_PROJECTS) */
  placeholder?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  { id: 'todos', label: 'Todos', color: '#4ecfb0' },
  { id: 'redes-sociales', label: 'Redes Sociales', color: '#a8324a' },
  { id: 'paginas-web', label: 'Páginas Web', color: '#2563a8' },
  { id: 'branding', label: 'Branding', color: '#b65a0c' },
  { id: 'accesibilidad', label: 'Accesibilidad', color: '#1e7462' },
  { id: 'inteligencia-artificial', label: 'Inteligencia Artificial', color: '#6d4aa8' },
];

export const PROJECTS: Project[] = [
  // ── Proyectos reales (web). Portadas y capturas importadas de la web anterior.
  {
    id: 'matriz-solidaria',
    title: 'Matriz Solidaria',
    client: 'Inclusión laboral',
    category: 'paginas-web',
    image: matrizCover,
    alt: 'Mockup de la web de Matriz Solidaria en monitor, tablet y móvil sobre un escritorio de trabajo',
    pages: [matrizP1],
  },
  {
    id: 'ecovida',
    title: 'Ecovida',
    client: 'Ecografías 4D y 5D en Leganés',
    category: 'paginas-web',
    image: ecovidaCover,
    alt: 'Mockup de la web de Ecovida en monitor curvo, tablet y móviles junto a un ecógrafo',
    pages: [ecovidaP1, ecovidaP2],
  },
  {
    id: 'spl-consulting',
    title: 'SPL Consulting',
    client: 'Subvenciones a la contratación',
    category: 'paginas-web',
    image: splCover,
    alt: 'Mockup de la web de SPL Consulting en portátil, tablet y móvil sobre una mesa de oficina',
    pages: [splP1, splP2],
  },
  {
    id: 'blacksoil',
    title: 'BlackSoil',
    client: 'Fertilizantes líquidos',
    category: 'paginas-web',
    image: blacksoilCover,
    alt: 'Mockup de la web de BlackSoil en portátil y tablet sobre una mesa de madera',
    pages: [blacksoilP1],
  },
  {
    id: 'grupolisman-integrados',
    title: 'Grupolisman Integrados',
    client: 'Inclusión laboral',
    category: 'paginas-web',
    image: integradosCover,
    alt: 'Mockup de la web de Grupolisman Integrados en portátil, tablet y móvil junto a una tableta gráfica',
    pages: [integradosP1],
  },
  {
    id: 'agrocompany',
    title: 'AgroCompany',
    client: 'Agricultura sostenible',
    category: 'paginas-web',
    image: agroCover,
    alt: 'Mockup de la web de AgroCompany en monitor, tablet y móvil frente a un campo de cultivo',
    pages: [agroP1],
  },
  {
    id: 'clinica-zoe',
    title: 'Clínica Zoe',
    client: 'Fisioterapia y pilates',
    category: 'paginas-web',
    image: zoeCover,
    alt: 'Mockup de la web de Clínica Zoe en portátil, tablet y móvil sobre una mesa de trabajo',
    pages: [zoeP1],
  },
  {
    id: 'un-estado-natural',
    title: 'Un Estado Natural',
    client: 'Web corporativa',
    category: 'paginas-web',
    image: uenCover,
    alt: 'Mockup de la web de Un Estado Natural en un monitor',
    pages: [uenP1],
  },

  // ── Proyectos reales (redes sociales). Solo portada: la pieza se ve en grande en el Lightbox.
  {
    id: 'ecovida-redes',
    title: 'Ecovida',
    client: 'Redes sociales · Ecografías 4D y 5D',
    category: 'redes-sociales',
    image: ecovidaRedes,
    alt: 'Portada de redes sociales de Ecovida: un móvil con su perfil de Instagram sobre fondo oscuro, con iconos de Instagram y gráficas de crecimiento en verde',
  },
  {
    id: 'grupolisman-integrados-redes',
    title: 'Grupolisman Integrados',
    client: 'Redes sociales · Inclusión laboral',
    category: 'redes-sociales',
    image: integradosRedes,
    alt: 'Portada de redes sociales de Grupolisman Integrados: un móvil con el escudo de Lisman, iconos de Instagram, Facebook y LinkedIn y gráficas de crecimiento',
  },
  {
    id: 'matriz-solidaria-redes',
    title: 'Matriz Solidaria',
    client: 'Redes sociales · Inclusión laboral',
    category: 'redes-sociales',
    image: matrizRedes,
    alt: 'Portada de redes sociales de Matriz Solidaria: su logotipo azul junto a un móvil con el perfil, iconos de Instagram, Facebook y LinkedIn y gráficas de crecimiento',
  },

  // ── Relleno (NO se publica). Se conserva por si se quiere rescatar alguno.
  {
    id: 'zoe-fisioterapia',
    title: 'Las manos de Zoé',
    client: 'Zoé Fisioterapia',
    category: 'redes-sociales',
    image: '/portafolio/proyecto-01.svg',
    width: 1200,
    height: 800,
    alt: 'Mockup de la campaña de redes sociales de Zoé Fisioterapia en portátil, tablet y móvil',
    placeholder: true,
  },
  {
    id: 'agro-sostenible',
    title: 'Cultivamos productividad',
    client: 'AG Agro',
    category: 'branding',
    image: '/portafolio/proyecto-02.svg',
    width: 1200,
    height: 800,
    alt: 'Mockup de la web corporativa de AG Agro en monitor, tablet y móvil',
    placeholder: true,
  },
  {
    id: 'grupolisman',
    title: 'Grupolisman Integrados',
    client: 'Grupolisman',
    category: 'accesibilidad',
    image: '/portafolio/proyecto-03.svg',
    width: 1200,
    height: 800,
    alt: 'Mockup del portal accesible de Grupolisman Integrados sobre un escritorio de trabajo',
    placeholder: true,
  },
  {
    id: 'tienda-nube',
    title: 'E-commerce Nube',
    client: 'Nube Store',
    category: 'paginas-web',
    image: '/portafolio/proyecto-04.svg',
    width: 1200,
    height: 800,
    alt: 'Mockup de la tienda online Nube Store en distintos dispositivos',
    placeholder: true,
  },
  {
    id: 'asistente-ia',
    title: 'Asistente virtual 24/7',
    client: 'Clínica Vitalis',
    category: 'inteligencia-artificial',
    image: '/portafolio/proyecto-05.svg',
    width: 1200,
    height: 800,
    alt: 'Interfaz de un asistente virtual con inteligencia artificial para Clínica Vitalis',
    placeholder: true,
  },
  {
    id: 'identidad-nordic',
    title: 'Identidad Nordic Coffee',
    client: 'Nordic Coffee',
    category: 'branding',
    image: '/portafolio/proyecto-06.svg',
    width: 1200,
    height: 800,
    alt: 'Manual de marca y packaging de Nordic Coffee',
    placeholder: true,
  },
  {
    id: 'campana-verano',
    title: 'Campaña Verano',
    client: 'Sunset Club',
    category: 'redes-sociales',
    image: '/portafolio/proyecto-07.svg',
    width: 1200,
    height: 800,
    alt: 'Piezas gráficas de la campaña de verano de Sunset Club para redes sociales',
    placeholder: true,
  },
  {
    id: 'portal-inclusivo',
    title: 'Portal inclusivo',
    client: 'Fundación Abre',
    category: 'accesibilidad',
    image: '/portafolio/proyecto-08.svg',
    width: 1200,
    height: 800,
    alt: 'Portal web accesible de Fundación Abre con navegación por teclado y alto contraste',
    placeholder: true,
  },
];

/** Lo que se pinta en el sitio: los proyectos de relleno quedan fuera */
/** Los reels de IA, como proyectos más del portafolio (categoría «Inteligencia Artificial») */
const reelProjects = (lang: Lang): Project[] =>
  IA_VIDEOS.map((video) => {
    const text = videoText(video, lang);
    return {
      id: `reel-${video.slug}`,
      title: text.title,
      client: `Reel · ${text.category}`,
      category: 'inteligencia-artificial',
      image: video.poster,
      alt: lang === 'en' ? `Cover of the reel “${text.title}”` : `Portada del reel «${text.title}»`,
      video: { slug: video.slug, duration: formatDuration(video.duration) },
    };
  });
const REEL_PROJECTS = reelProjects('es');

const REAL_PROJECTS = PROJECTS.filter((project) => !project.placeholder);

/** Cada tipo de trabajo (web, redes, reels) en su propia lista, en el orden en que se escribieron */
const byType = () => [
  REAL_PROJECTS.filter((p) => p.category === 'paginas-web'),
  REAL_PROJECTS.filter((p) => p.category !== 'paginas-web'),
  REEL_PROJECTS,
];

/**
 * Mezcla repartida: cada proyecto se coloca según la fracción de su lista que lleva recorrida, así que
 * los tipos quedan intercalados en proporción a cuántos hay (sin racimos de reels seguidos).
 */
const mixProportional = (lists: Project[][]) =>
  lists
    .flatMap((list, order) => list.map((project, i) => ({ project, key: (i + 0.5) / list.length, order })))
    .sort((a, b) => a.key - b.key || a.order - b.order)
    .map((entry) => entry.project);

/** Uno de cada tipo por turno: para la home, donde caben pocos y interesa ver los tres tipos enseguida */
const mixRoundRobin = (lists: Project[][]) => {
  const out: Project[] = [];
  for (let i = 0; lists.some((list) => i < list.length); i++) lists.forEach((list) => list[i] && out.push(list[i]));
  return out;
};

/** Todo lo que se publica, mezclado: webs, redes sociales y reels de IA */
export const PUBLISHED_PROJECTS = mixProportional(byType());

/** Selección de la home: los primeros turnos de la mezcla por turnos */
export const HOME_PROJECTS = mixRoundRobin(byType()).slice(0, 12);

export const getCategory = (id: string): ProjectCategory | undefined =>
  PROJECT_CATEGORIES.find((category) => category.id === id);

/** Categorías que realmente tienen proyectos, para no pintar filtros vacíos */
export const ACTIVE_CATEGORIES = PROJECT_CATEGORIES.filter(
  (category) => category.id === 'todos' || PUBLISHED_PROJECTS.some((p) => p.category === category.id)
);

/* ───────────────────────────── Inglés ───────────────────────────── */

const CATEGORY_EN: Record<string, string> = {
  todos: 'All',
  'redes-sociales': 'Social Media',
  'paginas-web': 'Web Design',
  branding: 'Branding',
  accesibilidad: 'Accessibility',
  'inteligencia-artificial': 'Artificial Intelligence',
};

/** Sector y texto alternativo de cada proyecto real en inglés (el título es el nombre de la marca) */
const PROJECT_EN: Record<string, Pick<Project, 'client' | 'alt'>> = {
  'matriz-solidaria': {
    client: 'Inclusive employment',
    alt: 'Mockup of the Matriz Solidaria website on a monitor, tablet and phone on a work desk',
  },
  ecovida: {
    client: '4D and 5D ultrasound scans in Leganés',
    alt: 'Mockup of the Ecovida website on a curved monitor, tablet and phones next to an ultrasound machine',
  },
  'spl-consulting': {
    client: 'Hiring grants',
    alt: 'Mockup of the SPL Consulting website on a laptop, tablet and phone on an office table',
  },
  blacksoil: {
    client: 'Liquid fertilisers',
    alt: 'Mockup of the BlackSoil website on a laptop and tablet on a wooden table',
  },
  'grupolisman-integrados': {
    client: 'Inclusive employment',
    alt: 'Mockup of the Grupolisman Integrados website on a laptop, tablet and phone next to a graphics tablet',
  },
  agrocompany: {
    client: 'Sustainable agriculture',
    alt: 'Mockup of the AgroCompany website on a monitor, tablet and phone in front of a crop field',
  },
  'clinica-zoe': {
    client: 'Physiotherapy and Pilates',
    alt: 'Mockup of the Clínica Zoe website on a laptop, tablet and phone on a work table',
  },
  'un-estado-natural': {
    client: 'Corporate website',
    alt: 'Mockup of the Un Estado Natural website on a monitor',
  },
  'ecovida-redes': {
    client: 'Social media · 4D and 5D ultrasound',
    alt: 'Ecovida social media cover: a phone showing its Instagram profile on a dark background, with Instagram icons and green growth charts',
  },
  'grupolisman-integrados-redes': {
    client: 'Social media · Inclusive employment',
    alt: 'Grupolisman Integrados social media cover: a phone with the Lisman crest, Instagram, Facebook and LinkedIn icons and growth charts',
  },
  'matriz-solidaria-redes': {
    client: 'Social media · Inclusive employment',
    alt: 'Matriz Solidaria social media cover: its blue logo next to a phone with the profile, Instagram, Facebook and LinkedIn icons and growth charts',
  },
};

const translateProject = (project: Project): Project => {
  if (project.video) {
    const slug = project.video.slug;
    return reelProjects('en').find((reel) => reel.video?.slug === slug) ?? project;
  }
  return { ...project, ...PROJECT_EN[project.id] };
};

/** Categorías en el idioma pedido */
export const getCategories = (lang: Lang, categories = PROJECT_CATEGORIES): ProjectCategory[] =>
  lang === 'en' ? categories.map((c) => ({ ...c, label: CATEGORY_EN[c.id] ?? c.label })) : categories;

export const getActiveCategories = (lang: Lang) => getCategories(lang, ACTIVE_CATEGORIES);
export const getCategoryLabel = (id: string, lang: Lang) =>
  lang === 'en' ? CATEGORY_EN[id] : getCategory(id)?.label;

/** Listas publicadas en el idioma pedido (mismo orden en los dos idiomas) */
export const getPublishedProjects = (lang: Lang) =>
  lang === 'en' ? PUBLISHED_PROJECTS.map(translateProject) : PUBLISHED_PROJECTS;
export const getHomeProjects = (lang: Lang) => (lang === 'en' ? HOME_PROJECTS.map(translateProject) : HOME_PROJECTS);
