import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Entradas del blog, replicadas de somosconnection.com (WordPress).
 * `date` es la fecha de publicación original; `originalUrl` conserva la URL
 * antigua para poder montar redirecciones 301 cuando se publique el sitio nuevo.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.string(),
      extraCategories: z.array(z.string()).default([]),
      excerpt: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      author: z.string().optional(),
      /** Solo las entradas importadas de WordPress la tienen: sirve para redirigir la URL antigua */
      originalUrl: z.string().url().optional(),
    }),
});

export const collections = { blog };
