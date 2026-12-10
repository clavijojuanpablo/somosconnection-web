// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://somosconnection.com',
  trailingSlash: 'ignore',
  // Español sin prefijo (como siempre) e inglés bajo /en. Ver src/i18n/index.ts.
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  // Las páginas /AAAA/MM/DD/slug son redirecciones de las URLs antiguas de WordPress:
  // no deben listarse en el sitemap.
  integrations: [sitemap({ filter: (page) => !/\/\d{4}\/\d{2}\/\d{2}\//.test(page) })],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Formatos modernos por defecto en <Image />
    responsiveStyles: true,
  },
  build: {
    // CSS inline para hojas pequeñas: menos requests en el primer render
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
