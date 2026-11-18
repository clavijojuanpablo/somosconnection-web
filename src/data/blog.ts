import { getCollection, type CollectionEntry } from 'astro:content';
import type { IconName } from '@components/ui/icons';
import authorPhoto from '@assets/images/blog/autora-isabel-granda.png';

export type BlogPost = CollectionEntry<'blog'>;

export interface BlogCategory {
  slug: string;
  /** Debe coincidir con el `category` del frontmatter de cada entrada */
  label: string;
  description: string;
  icon: IconName;
}

/**
 * Taxonomía del blog. Las categorías originales de WordPress eran incoherentes
 * (p. ej. «Esencia Social» estaba en Literatura), así que se reordenaron para que
 * sigan los servicios de la agencia. Una entrada nueva solo tiene que usar uno de
 * estos `label` en su frontmatter.
 */
export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: 'marketing-digital',
    label: 'Marketing Digital',
    description: 'Estrategia, contenidos, copywriting y tendencias para que tu marca se haga notar.',
    icon: 'chart',
  },
  {
    slug: 'redes-sociales',
    label: 'Redes Sociales',
    description: 'Cómo crecer, conectar y vender en redes sin perseguir seguidores vacíos.',
    icon: 'social',
  },
  {
    slug: 'inteligencia-artificial',
    label: 'Inteligencia Artificial',
    description: 'Dónde la IA ayuda a tu marketing y dónde sigue siendo imprescindible el criterio humano.',
    icon: 'ai',
  },
  {
    slug: 'accesibilidad',
    label: 'Accesibilidad',
    description: 'Webs, contenidos y marketing que no dejan a nadie fuera.',
    icon: 'accessibility',
  },
  {
    slug: 'web-y-seo',
    label: 'Web y SEO',
    description: 'Visibilidad en buscadores y webs pensadas para convertir visitas en clientes.',
    icon: 'web',
  },
  {
    slug: 'bienestar-digital',
    label: 'Bienestar Digital',
    description: 'Salud mental, pantallas y un marketing que cuida a las personas.',
    icon: 'heart',
  },
  {
    slug: 'tecnologia',
    label: 'Tecnología',
    description: 'Metaverso, EdTech y otras tecnologías que están cambiando las reglas.',
    icon: 'code',
  },
];

export const getCategoryByLabel = (label: string) => BLOG_CATEGORIES.find((c) => c.label === label);
export const getCategoryBySlug = (slug: string) => BLOG_CATEGORIES.find((c) => c.slug === slug);
export const categoryHref = (label: string) => {
  const category = getCategoryByLabel(label);
  return category ? `/blog/categoria/${category.slug}` : '/blog';
};

/** Autora de las entradas. El cargo es el mismo que figura en /nosotros (data/team.ts). */
export const BLOG_AUTHOR = {
  name: 'Diana Isabel Granda',
  role: 'Directora de Ventas',
  photo: authorPhoto,
};

export const POSTS_PER_PAGE = 12;

/** Todas las entradas, de la más reciente a la más antigua (a igualdad de fecha, por slug) */
export async function getPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

export function getPageCount(total: number) {
  return Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
}

/** Minutos de lectura a ~220 palabras por minuto (mínimo 1) */
export function readingTime(post: BlogPost): number {
  const words = (post.body ?? '').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Las fechas se guardan como día civil (UTC): se formatean en UTC para que no se corran de día */
export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  return new Intl.DateTimeFormat('es-ES', {
    timeZone: 'UTC',
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  }).format(date);
}

/** Entradas para «Sigue leyendo»: primero las de la misma categoría, luego el resto, por fecha */
export function getRelated(post: BlogPost, all: BlogPost[], count = 3): BlogPost[] {
  const others = all.filter((p) => p.id !== post.id);
  const same = others.filter((p) => p.data.category === post.data.category);
  const rest = others.filter((p) => p.data.category !== post.data.category);
  return [...same, ...rest].slice(0, count);
}

export function countByCategory(posts: BlogPost[]) {
  return BLOG_CATEGORIES.map((category) => ({
    ...category,
    count: posts.filter((p) => p.data.category === category.label).length,
  })).filter((c) => c.count > 0);
}
