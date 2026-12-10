import type { ImageMetadata } from 'astro';
import meta from './ia-videos-meta.json';
import type { Lang } from '@/i18n';

/**
 * Reels del portafolio de IA. Los MP4 y las portadas los genera `scripts/preparar-videos.mjs`
 * (los originales pesaban 554 MB; los publicados, ~66 MB en total):
 *   public/video/ia/<slug>.mp4           → se sirve tal cual
 *   src/assets/images/ia-videos/<slug>.jpg → portada, la optimiza Astro
 *
 * Los vídeos viven en el propio proyecto de momento. Para llevarlos a un CDN o a un bucket basta
 * con cambiar `VIDEO_BASE` (p. ej. 'https://videos.somosconnection.com/ia').
 */
export const VIDEO_BASE = '/video/ia';

export const IA_VIDEO_CATEGORIES = ['Accesibilidad', 'Marketing', 'Creatividad con IA', 'Somos Connection'] as const;
export type IaVideoCategory = (typeof IA_VIDEO_CATEGORIES)[number];

export interface IaVideo {
  slug: string;
  title: string;
  category: IaVideoCategory;
  poster: ImageMetadata;
  src: string;
  /** Segundos */
  duration: number;
}

const posters = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/ia-videos/*.jpg', { eager: true });

/** El orden de aquí es el orden en la web. Títulos y categorías: propuesta nuestra, por confirmar. */
const RAW: { slug: string; title: string; category: IaVideoCategory }[] = [
  { slug: 'somos-noticias', title: 'Somos Noticias', category: 'Creatividad con IA' },
  { slug: 'objetos-hablando', title: 'Objetos que hablan', category: 'Creatividad con IA' },
  { slug: 'cambio-de-personajes', title: 'Cambio de personajes con IA', category: 'Creatividad con IA' },
  { slug: 'colibri', title: 'Colibrí', category: 'Creatividad con IA' },
  { slug: 'ia-en-marketing', title: 'IA en marketing', category: 'Marketing' },
  { slug: 'mitos-marketing-digital', title: 'Mitos del marketing digital', category: 'Marketing' },
  { slug: 'pauta-vs-organico', title: 'Pauta vs. orgánico', category: 'Marketing' },
  { slug: 'cuenta-en-riesgo', title: 'Tu cuenta está en riesgo', category: 'Marketing' },
  { slug: 'primer-reel', title: 'Nuestro primer reel', category: 'Marketing' },
  { slug: 'accesibilidad', title: 'Accesibilidad: 1 de cada 6 personas', category: 'Accesibilidad' },
  { slug: 'beneficios-accesibilidad', title: 'Beneficios de la accesibilidad', category: 'Accesibilidad' },
  { slug: 'claves-de-accesibilidad', title: 'Claves de la accesibilidad', category: 'Accesibilidad' },
  { slug: 'exclusion-accesibilidad', title: 'Exclusión y accesibilidad', category: 'Accesibilidad' },
  { slug: 'servicios-somos', title: 'Estar online no es suficiente', category: 'Somos Connection' },
];

export const IA_VIDEOS: IaVideo[] = RAW.map((item) => ({
  ...item,
  poster: posters[`/src/assets/images/ia-videos/${item.slug}.jpg`].default,
  src: `${VIDEO_BASE}/${item.slug}.mp4`,
  duration: (meta as Record<string, { duration: number }>)[item.slug]?.duration ?? 0,
}));

/** 73 s → «1:13» */
export const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/** Títulos y categorías en inglés. Los vídeos siguen siendo en español: lo dice la ficha del reproductor. */
const CATEGORY_EN: Record<IaVideoCategory, string> = {
  Accesibilidad: 'Accessibility',
  Marketing: 'Marketing',
  'Creatividad con IA': 'AI creativity',
  'Somos Connection': 'Somos Connection',
};

const TITLE_EN: Record<string, string> = {
  'somos-noticias': 'Somos News',
  'objetos-hablando': 'Talking objects',
  'cambio-de-personajes': 'AI character swap',
  colibri: 'Hummingbird',
  'ia-en-marketing': 'AI in marketing',
  'mitos-marketing-digital': 'Digital marketing myths',
  'pauta-vs-organico': 'Paid vs. organic',
  'cuenta-en-riesgo': 'Your account is at risk',
  'primer-reel': 'Our first reel',
  accesibilidad: 'Accessibility: 1 in 6 people',
  'beneficios-accesibilidad': 'The benefits of accessibility',
  'claves-de-accesibilidad': 'Accessibility essentials',
  'exclusion-accesibilidad': 'Exclusion and accessibility',
  'servicios-somos': 'Being online is not enough',
};

/** Título y categoría para mostrar, en el idioma de la página */
export const videoText = (video: IaVideo, lang: Lang) =>
  lang === 'en'
    ? { title: TITLE_EN[video.slug] ?? video.title, category: CATEGORY_EN[video.category] }
    : { title: video.title, category: video.category as string };

export const getIaVideos = (lang: Lang): IaVideo[] =>
  lang === 'en' ? IA_VIDEOS.map((video) => ({ ...video, title: videoText(video, 'en').title })) : IA_VIDEOS;
