# MAPA

Dónde está cada cosa. Para el porqué de cada decisión de diseño, `CLAUDE.md`. Para el estado, `ESTADO.md`.

## Páginas (`src/pages/`)

| Ruta | Archivo | Datos que la alimentan |
| --- | --- | --- |
| `/` | `index.astro` | `site`, `services`, `projects` (HOME_PROJECTS), `testimonials`, `stats` |
| `/nosotros` | `nosotros.astro` | `team`, `clients` |
| `/contacto` | `contacto.astro` | `site` (CONTACT) |
| `/portafolio` | `portafolio.astro` | `projects` (PUBLISHED_PROJECTS) |
| `/servicios` | `servicios/index.astro` | `services`, hero de cada `service-pages/*` |
| `/servicios/<slug>` | `servicios/[slug].astro` | `service-pages/<slug>.ts` (sin archivo → `ComingSoon`) |
| `/blog`, `/blog/pagina/N`, `/blog/categoria/<slug>`, `/blog/<slug>` | `blog/` | colección `src/content/blog/*.md` + `blog.ts` |
| `/AAAA/MM/DD/slug` | `[year]/[month]/[day]/[slug].astro` | respaldo de las URLs antiguas del blog (noindex) |
| `/politica-de-privacidad`, `/terminos-y-condiciones` | páginas homónimas | `legal.ts`, `site.ts` |

Layout único: `layouts/BaseLayout.astro` (SEO, JSON-LD, fuentes, reveal, widget de accesibilidad, view transitions).

## Datos (`src/data/`): punto único de verdad

`site.ts` (SEO, contacto, navegación, redes, `FORM_TO`/`FORM_ENDPOINT`, demo reel) · `services.ts` · `service-pages/` (`types.ts` = contrato, `index.ts` = registro, un archivo por servicio) · `projects.ts` · `ia-videos.ts` + `ia-videos-meta.json` · `service-images.ts` · `testimonials.ts` · `stats.ts` · `team.ts` · `clients.ts` · `blog.ts` · `legal.ts`.

## Componentes (`src/components/`)

| Carpeta | Contenido |
| --- | --- |
| `layout/` | Header, Footer, PageHeader (migas + BreadcrumbList) |
| `home/` | Hero, Services (bento), Stats, Portfolio (carrusel), Testimonials, Contact (formulario), VideoModal |
| `about/` · `contact/` · `legal/` · `seo/` | piezas de Nosotros, mapa OSM, plantilla legal, SEO |
| `blog/` | PostCard, BlogListing, CategoryNav, Pagination, TableOfContents, ShareLinks, AuthorBox |
| `service/` | bloques genéricos de servicio (hero, diagnóstico, entregables, proceso, FAQ, oferta, portafolio) y heros ilustrados (`SocialPhone`, `BrowserMock`, `BrandBoard`, `AiCore`, `WidgetPreview`) |
| `web/` · `branding/` · `ai/` · `access/` | cuerpo propio de cada servicio (ver CLAUDE.md) |
| `ia/` | `ReelPlayer` (un `<dialog>` por página) y `ReelsShowcase` |
| `a11y/` | `AccessibilityWidget.astro` (+ `styles/a11y.css`) |
| `ui/` | Button, Icon + `icons.ts`, ImageSlot, Aurora, Lightbox, ProjectCard, ProjectViewer, CtaBand (sin uso), ComingSoon |

## Estilos (`src/styles/`)

`global.css` (tokens `@theme`, utilidades, view transitions) · `blog.css` (`.post-prose`) · `a11y.css` (sin `@layer`, a propósito).

## Recursos

- `src/assets/images/`: `blog/` (68), `portafolio/`, `equipo/`, `clientes/`, `ia-videos/` (portadas) y `web/`, `branding/`, `ia/` (huecos para imágenes por generar, con su `LEEME.md`).
- `public/`: `_redirects` (42 × 301 del blog), `video/ia/*.mp4` (66 MB, generados), favicon, robots, avatares.
- `scripts/`: `preparar-videos.mjs` (originales → mp4 720×1280 + portada), `capturar-webs.mjs`, `normalizar-retratos.mjs`, `normalizar-logos.mjs`; sus datos: `videos-ia.json`, `webs-portafolio.json`.
- `docs/referencias/`: capturas del diseño aprobado y material del cliente (`ref-*.png`). `docs/blogs/`: los 3 Word de las entradas nuevas. `docs/referencias/Portafolio IA Diego/` (554 MB) está en `.gitignore`.

## Recetas rápidas

| Quiero… | Toco… |
| --- | --- |
| Añadir un servicio | `services.ts` + `service-pages/<slug>.ts` + registro en `service-pages/index.ts` (+ componente del hero en `VISUALS` de `servicios/index.astro`) |
| Añadir un proyecto web | `projects.ts` (imágenes en `assets/images/portafolio/`) |
| Añadir un reel | video en `docs/…` → `scripts/videos-ia.json` → `node scripts/preparar-videos.mjs` → `ia-videos.ts` |
| Añadir una entrada de blog | `src/content/blog/<slug>.md` (categoría = uno de los 7 `label` de `blog.ts`; fecha del 25 al 30, una por mes) |
| Cambiar el destino del formulario | `FORM_TO` / `FORM_ENDPOINT` en `site.ts` |
| Cambiar un icono / color | `ui/icons.ts` / tokens en `global.css` (nunca hex sueltos) |
| Datos fiscales de los textos legales | `legal.ts` |
