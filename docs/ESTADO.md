# ESTADO

Foto del proyecto para retomarlo sin releer nada. **Actualízalo al cerrar cada sesión** (sobrescribe, no acumules historial; el historial está en git).

- **Última actualización:** 10 dic 2026
- **Rama / remoto:** `main` → `github.com/clavijojuanpablo/somosconnection-web` (repo **público**). Commits sin líneas `Co-Authored-By` (regla del dueño); el `6791252` aún la lleva (ver BACKLOG §1).
- **Verificación:** `npm run check` = 0 errores · `npm run build` = 124 páginas · no hay tests (revisión visual + axe)
- **Hosting previsto:** Hostinger (Apache + PHP). Todavía no hay ningún despliegue conectado.

## Qué es

Rediseño del sitio de Somos Connection (agencia de marketing digital, Madrid). Astro 5 estático, Tailwind v4, TypeScript, **sin frameworks de UI y casi sin JS**. **Bilingüe:** español en `/` e inglés en `/en/…`, salvo el blog (solo español). Las reglas y decisiones de diseño están en `CLAUDE.md`.

## Hecho (maquetado y verificado)

| Área | Estado |
| --- | --- |
| Inicio, Nosotros, Contacto, Portafolio, 404 | Completas, en es y en |
| Servicios: índice + 5 páginas (redes, web, branding, IA, accesibilidad) | Completas en es y en, **las 4 últimas sin portafolio** (a petición del cliente) |
| Blog | 42 entradas migradas + 4 nuevas, 7 categorías, paginación, redirecciones 301. Solo en español |
| Legales | Privacidad y términos en es (prevalece) y en, redactados por nosotros (sin revisión legal) |
| Multiidioma | Botón de idioma (globo + ES/EN) en la cabecera; `hreflang`, `og:locale` y sitemap con alternativas |
| Widget de accesibilidad | En todas las páginas, traducido; ya no lo tapa la cabecera; panel usable en pantallas bajas; crédito «Creado por Somos Connection» con el colibrí |
| Formulario de contacto | PHP propio en Hostinger (`public/api/contacto.php`) → `juan.clavijo@somosconnection.com`, con antispam. **Solo se puede probar una vez publicado** |
| Demo reel | Vídeo real de YouTube (`8QDiiUZp0XI`), cargado al pulsar desde youtube-nocookie |
| Hostinger | `public/.htaccess`: 42 × 301 del blog, 404 propia, HTTPS, sin www, caché |

## Último trabajo (sesión del 10 dic)

1. Web en inglés: `src/i18n/` (rutas y diccionarios), páginas en `src/views/` con envoltorios en `pages/` y `pages/en/`, datos traducidos (`services`, `stats`, `team`, `testimonials`, `projects`, `ia-videos`, `service-pages/en/`) y todos los componentes con su diccionario `es`/`en`.
2. Widget de accesibilidad: apilado arreglado (`#a11y-root` con `z-index: 70`), media queries por altura y crédito con el imagotipo.
3. Formulario: de FormSubmit a PHP en Hostinger; política de privacidad actualizada (`LEGAL.updated` = 10 dic 2026).
4. Demo reel real y `.htaccess` para Hostinger.

## Siguiente paso recomendado

1. Publicar en Hostinger y, ya publicado, **probar un envío real del formulario** (BACKLOG §1: buzón remitente, SPF, PHP 8).
2. Que Somos revise las traducciones al inglés (BACKLOG §2).
3. Resolver los 🔴 de `BACKLOG.md` §1 antes de publicar (datos fiscales, revisión legal, cifras sin fuente).
4. Imágenes con Higgsfield (BACKLOG §3c).

## Cosas que muerden (aprendidas)

- `npm run build` antes de dar nada por bueno. Un fallo de tipos detiene el build y `preview` sirve la versión anterior.
- En Git Bash, las rutas que empiezan por `/` se convierten: usar `MSYS_NO_PATHCONV=1`. Para scripts con comillas, escribir un archivo `.cjs` en vez de `node -e`.
- Las fechas del blog se formatean en UTC: no pasarlas a datetime con zona.
- axe puntúa el contraste del texto `aria-hidden`: el texto decorativo va en un pseudoelemento.
- `scrollTop` se ignora con el `<dialog>` cerrado: fijarlo después de `showModal()`.
- Si se añade un `text-[Npx]` o una animación que nace oculta, hay que tocar `a11y.css` (ver CLAUDE.md).
- Si se añade cualquier tercero (analítica, píxel, proveedor), actualizar la política de privacidad **en los dos idiomas** y `LEGAL.updated`.
- Cualquier texto nuevo visible va en los dos idiomas: diccionario `T` del componente o el archivo de `service-pages/en/`. Las cifras viven en las dos versiones de cada servicio.
- `view-transition-name` crea un contexto de apilado: por eso `#a11y-root` lleva su propio `z-index`.
- En dev no hay PHP: el formulario responde con el aviso `dev`. Se prueba en Hostinger.
