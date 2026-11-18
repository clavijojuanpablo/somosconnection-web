# Somos Connection — Web

Rediseño del sitio de Somos Connection con [Astro](https://astro.build). Sitio estático,
multipágina y en español, pensado para cargar rápido y posicionar bien.

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Comprueba tipos y compila a `dist/` |
| `npm run preview` | Sirve `dist/` tal y como quedará en producción |
| `npm run check` | Solo diagnósticos de TypeScript/Astro |

## Estructura

```
src/
├─ assets/images/     Imágenes optimizadas por Astro
├─ components/
│  ├─ home/           Secciones de la portada
│  ├─ layout/         Header, Footer, PageHeader
│  ├─ seo/            Metadatos y JSON-LD
│  └─ ui/             Botón, iconos, lightbox, logo…
├─ data/              Contenido editable (servicios, proyectos, contacto…)
├─ layouts/           BaseLayout
├─ pages/             Rutas del sitio
└─ styles/            Tokens de diseño y estilos base
```

## Editar contenido

Casi todo se cambia sin tocar componentes, desde `src/data/`:

- **`site.ts`** — nombre, dominio, teléfono, email, dirección, redes sociales, menú y el
  endpoint del formulario de contacto.
- **`services.ts`** — los 5 servicios. Añadir uno crea su página automáticamente.
- **`projects.ts`** — proyectos del portafolio y sus categorías.
- **`testimonials.ts`** — opiniones de clientes.
- **`stats.ts`** — las cifras de la sección de estadísticas.

## Antes de publicar

1. Sustituir el logotipo de `src/components/ui/Logo.astro` por el SVG oficial.
2. Poner el ID real del demo reel (o un MP4 propio) en `DEMO_REEL`, dentro de `site.ts`.
3. Configurar `FORM_ENDPOINT` en `site.ts` para que el formulario envíe de verdad.
4. Reemplazar las imágenes placeholder de `public/portafolio` y `public/avatares`.
5. Añadir `public/og-default.jpg` (1200×630) y `public/apple-touch-icon.png`.
6. Redactar las páginas legales y confirmar `site` en `astro.config.mjs`.

## Rendimiento

Todo el sitio compilado sirve unos **2 KB de JavaScript**. Las interacciones (modal del vídeo,
lightbox, carruseles, menú móvil) usan APIs nativas del navegador en lugar de librerías. El vídeo
de YouTube solo se carga cuando el usuario pulsa play. Mantén ese criterio al añadir secciones.
