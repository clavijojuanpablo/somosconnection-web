# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Rediseño del sitio de **Somos Connection** (agencia de marketing digital, Madrid) en Astro 5.
Sitio estático multipágina en **español**. Todo el contenido visible, los comentarios y los nombres
de datos van en español; el código (variables, funciones) en inglés.

Estado: **inicio**, **nosotros** y las cinco páginas de servicio (**redes-sociales**,
**paginas-web**, **marca-y-branding**, **inteligencia-artificial** y **accesibilidad**) están
maquetadas por completo; las cuatro últimas van sin portafolio, pendiente. El **blog** (42 entradas replicadas de WordPress) también está completo. Las páginas legales
(**política de privacidad** y **términos y condiciones**) también están completas. Un slug de servicio
sin archivo de datos sigue cayendo en `ComingSoon`. Además, **todas** las páginas llevan el widget de
accesibilidad (botón fijo abajo a la izquierda).

## Comandos

```bash
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # astro check + astro build → dist/
npm run preview  # sirve dist/ para validar el build final
npm run check    # solo diagnósticos TypeScript/Astro
```

No hay test runner. La verificación es `npm run check` (debe dar 0 errores) más una revisión
visual en `npm run dev`. Nunca des por buena una maquetación sin haber ejecutado `npm run build`.

## Arquitectura

**Stack:** Astro 5 (output estático) · Tailwind CSS v4 · TypeScript strict · cero frameworks de UI.

El principio que gobierna todo el proyecto: **cero JavaScript salvo lo imprescindible**. Todo el
sitio compilado pesa ~8 KB de JS, de los cuales ~6 KB son el widget de accesibilidad (el único
script grande, y justificado). Las páginas de servicio no añaden nada: sus interruptores,
pestañas y demos son CSS puro con radios/checkboxes y `:has()`. Cada interacción se resuelve con HTML nativo + CSS y un script
`<script>` de Astro (que se bundlea y se inlinea automáticamente si es pequeño). Antes de añadir
una dependencia de UI o un framework, busca la solución nativa: `<dialog>` para modales,
`scroll-snap` para carruseles, `IntersectionObserver` para animaciones.

### Flujo de datos

`src/data/*.ts` es el punto único de verdad. Los componentes nunca llevan contenido a fuego:

| Archivo | Alimenta |
| --- | --- |
| `site.ts` | SEO, contacto, navegación, redes, endpoint del formulario, demo reel |
| `services.ts` | home, `/servicios`, submenú del header, footer y las 5 páginas de `/servicios/[slug]` |
| `service-pages/` | el contenido largo de cada página de servicio (una por archivo, ver más abajo) |
| `projects.ts` | carrusel de la home y la rejilla de `/portafolio` |
| `testimonials.ts`, `stats.ts` | secciones homónimas |
| `team.ts` | rejilla de líderes de `/nosotros` (+ el JSON-LD de empleados) |
| `clients.ts` | franja de logos de clientes de `/nosotros` |
| `legal.ts` | fecha de revisión y datos del titular de los textos legales (campos fiscales aún vacíos) |
| `content/blog/*.md` + `blog.ts` | las 42 entradas del blog (colección de Astro) y sus categorías, orden y autora |

Añadir un servicio en `services.ts` genera su página estática y lo propaga a menú, home y footer
sin tocar nada más. `Service.icon` y `Stat.icon` están tipados contra `IconName`, así que un icono
inexistente rompe el `check` en vez de fallar en silencio.

### Estilos

Tailwind v4 se configura **en CSS, no en `tailwind.config.js`** (ese archivo no existe). Los tokens
viven en el bloque `@theme` de `src/styles/global.css`: paleta `mint-*` (verde de marca `#4ecfb0`),
`ink-*` (negros), `deep-*` (verde profundo de tarjetas), fuentes y easings. Usa siempre esas clases
(`bg-ink-950`, `text-mint-400`); no metas hex sueltos en los componentes. El gris secundario
`ink-400` es `#8a938f` a propósito: el original (`#6b7370`) daba 3,8:1 sobre las tarjetas y no
cumplía AA (4,5:1); no lo oscurezcas.

Utilidades propias definidas con `@utility`: `container-page` (ancho máximo + padding lateral),
`bg-parallax` (fondo fijo que degrada a `scroll` en táctil, donde `background-attachment: fixed`
está roto) y `skip-link`.

### Páginas de servicio

`/servicios/[slug]` no lleva maquetación propia: compone bloques genéricos de
`src/components/service/` con el contenido de `src/data/service-pages/<slug>.ts`. El contrato está
en `service-pages/types.ts` y todos los bloques son opcionales salvo el hero y la oferta final, así
que **maquetar el siguiente servicio es escribir un archivo de datos y registrarlo en
`service-pages/index.ts`**; un slug sin archivo sigue cayendo en `ComingSoon` solo.

El embudo de redes sociales, que es el patrón a repetir: hero con promesa y métricas → diagnóstico
→ entregables → plataformas → proceso → portafolio → FAQ → oferta de entrada. La referencia del
cliente vendía características; el orden de aquí vende el problema primero.

**Cada bloque tiene una metáfora del oficio, y ahí está medio trabajo de diseño.** Se pidieron
expresamente porque la primera versión —listas de «antes / después», tres tarjetas con checklist,
círculos numerados— era correcta y anodina. Al maquetar otro servicio, busca su equivalente en vez
de copiar estas cuatro:

- **`Diagnosis.astro` es un hilo de mensajes:** cada objeción del cliente entrecomillada a la
  izquierda y nuestra respuesta a la derecha, con verificado azul incluido, y la frase que cierra
  la sección como «mensaje fijado». El hilo va centrado y estrecho (`max-w-3xl`) porque a todo lo
  ancho deja de leerse como una conversación.
- **`Deliverables.astro` enseña la parrilla del mes** —28 celdas, una barra por pieza publicada y
  leyenda por tipo— y deja los entregables debajo como ficha técnica de dos columnas, no como
  tarjetas. La jerarquía de color no es decorativa: reel `mint-400`, publicación `mint-700`,
  stories `ink-600`, informe `ink-100`. Si acercas esos tonos entre sí, la parrilla deja de leerse.
- **`Process.astro` es un diagrama de fases sobre el calendario:** la barra de cada fase ocupa los
  días que ocupa (`from`/`to` en los datos, colocados con `grid-column` sobre una rejilla de 30
  columnas, sin JS). La fase que no termina lleva `recurring` y se pinta rayada y a lo ancho. Esto
  es lo que convierte «Días 11-20» en algo que se ve.
- **`ServiceOffer.astro` enseña el entregable de la oferta:** una hoja de informe de ejemplo,
  ligeramente girada. Va rotulada como muestra y con una cuenta ficticia **a propósito**: no puede
  parecer un análisis real de quien está mirando la página.

- **`ServicePortfolio.astro` es el bloque reutilizable de portafolio de todos los servicios:** filtra
  `PROJECTS` por `category`, se pinta como rejilla con tres proyectos o menos y como carrusel a
  partir de cuatro, y **no pinta nada si el servicio todavía no tiene proyectos**, para poder
  publicar una página antes de que lleguen las imágenes. La página debe montar `<Lightbox />`.
- **`Faq.astro`** es `<details>`/`<summary>` puro: sin JS, con `::details-content` para el
  despliegue suave, y emite él mismo el JSON-LD de `FAQPage`.
- **`ServiceHero.astro`** sustituye a `PageHeader` en estas páginas (emite sus mismas migas y su
  `BreadcrumbList`). Su ilustración se elige con `hero.visual`: `'social-phone'`
  (`SocialPhone.astro`) y `'browser'` (`BrowserMock.astro`, una ventana de navegador con un móvil
  que la repite). Son HTML y CSS: cero peticiones y nítidos en cualquier pantalla. Para otro
  servicio, añade una variante nueva en vez de meter una imagen al hero.
- Los colores de marca de las plataformas (`PlatformItem.color`) entran por la variable `--brand` y
  siempre se usan mezclados con `color-mix` contra el fondo: nunca como color de texto directo, que
  se cargaría el contraste sobre negro.

**Páginas Web, Marca y Branding e Inteligencia Artificial son la excepción a todo lo anterior, a
propósito.** El cliente pidió que no se parecieran a redes sociales ni entre sí, así que solo
comparten con ella el hero, el portafolio, la FAQ y la oferta. Cada una elige su cuerpo en
`[slug].astro` (`page.web` / `page.brand` / `page.ai`); un servicio nuevo debería hacer lo mismo con componentes propios y una idea propia,
no copiar estos. El cuerpo de Páginas Web (`page.web` en `service-pages/paginas-web.ts`, tipos `WebBodyData`) **sustituye** a
diagnóstico / entregables / plataformas / proceso y vive en `src/components/web/`:

- **`BeforeAfter.astro`:** un interruptor «Tu web hoy / Con Somos Connection» que transforma un
  mismo navegador (y un móvil) de web que no vende a web que vende. Sin JS: dos radios y `:has()`;
  todo lo que cambia lleva `data-state="bad|good"`. Los mockups escalan en `cqw`.
- **`AlwaysOn.astro`:** banda a sangre «Tú duermes. Tu web vende.» con reloj y notificaciones
  que entran de madrugada. Su fondo es un hueco de imagen (ver abajo).
- **`Features.astro` + `tiles/`:** el «qué incluye» como bento de ocho mosaicos, cada uno con una
  miniatura animada de lo que promete (cuentasegundos, web que se recompone con `@container`,
  resultado que sube en Google, editor, orbitas de integraciones, chat de soporte). `WebFeatureId`
  liga cada dato con su mosaico.
- **`BuildTabs.astro`:** el proceso como ventana de navegador con pestañas (radios + `:has()`);
  cada fase construye algo distinto dentro (mapa web, diseño, código, «Publicar»). Los paneles
  inactivos van en `display:none` para que sus animaciones se reinicien al abrirse.
- Todas llevan rama `prefers-reduced-motion` y sus mockups son decorativos (`aria-hidden`).
- `--color-alert-400` (`global.css`) existe solo para lo que «está mal» en `BeforeAfter`.

**Marca y Branding** (`page.brand` en `service-pages/marca-y-branding.ts`, `BrandBodyData`,
componentes en `src/components/branding/`). Sus dos ejes, pedidos por el cliente, son **«marca
viva»** (la identidad como sistema que se adapta, no un PDF estático) y **muy visual** (huecos de
imagen por todas partes). El hero usa `visual: 'brand-board'` (`BrandBoard.astro`, con el logo real
de BLACKSOIL, como en la web original).

- **`Iceberg.astro`:** «El logo es la punta». Es la única sección **clara** del sitio, a propósito.
  Cielo pálido, punta de hielo, olas SVG que se desplazan y agua profunda con burbujas y las seis
  capas de lo que «se siente». Las olas son un SVG de `200 %` de ancho: necesita `max-w-none`
  (el reset base lo limita a `100 %`) y un periodo que encaje exacto en `-50 %`.
- **`BrandLab.astro`:** el laboratorio de marca viva. Cuatro «personalidades» (radios + `:has()`)
  reajustan a la vez logotipo, tarjeta, post, iconos, diapositiva y sello. Las variables de marca
  (`--b1`, `--r`, `--fw`…) están registradas con `@property` para animar el paso entre ellas. Las
  reglas por personalidad **se generan desde los datos** (`moods`) con `<style is:inline set:html>`
  (un `<style>` normal lo procesa Astro y no evalúa la expresión). Los radios van junto a los
  botones: si estuvieran lejos, al enfocarlos el navegador desplazaría la página hasta ellos.
- **`Workbench.astro`:** «Todo lo que tu marca necesita» como mesa de trabajo: seis impresos de
  papel esparcidos y girados. Cada uno es un `ImageSlot` con su versión dibujada en CSS.
  Cuidado en esas ilustraciones: `cqw` se resuelve contra el contenedor **antepasado**, nunca contra
  el propio elemento con `container-type`, por eso el padding/gap va en un hijo.
- **`BrandBook.astro`:** el proceso como manual de marca, cinco páginas en escalera que van del
  negro al verde de marca (móvil: tira con `scroll-snap`).

**Inteligencia Artificial** (`page.ai` en `service-pages/inteligencia-artificial.ts`, `AiBodyData`,
componentes en `src/components/ai/`). Es la página que define cuán modernos somos: tiene que sentirse
**viva**, no leerse. Añade a `global.css` el acento `--color-volt-*` (violeta eléctrico), que se
mezcla con el verde de marca en brillos y degradados y nunca lo sustituye. Hero: `visual: 'ai-core'`
(`AiCore.astro`, esfera de luz con órbitas, herramientas flotando y el saludo escribiéndose).

- **`Race.astro`:** «Sin IA vs con IA» como carrera: cuatro pruebas, dos pistas cada una; el corredor
  de la IA cruza la meta con destello y «Listo» mientras el otro apenas se mueve. Cada tarjeta lleva
  un desfase (`--i`) para que no vayan a la vez.
- **`Network.astro`:** los seis servicios como red conectada, no como tarjetas sueltas. Núcleo «Tu
  negocio» al centro, los que atienden y deciden a la izquierda, los que crean a la derecha, y cables
  SVG (100×100 estirado, `vector-effect: non-scaling-stroke`) por los que fluyen los datos. Los
  extremos de los cables solo caen bien si las tres filas miden lo mismo. Cada tarjeta lleva su
  miniatura viva (chat, flujo n8n, predicción, tira de vídeo, antes/después, redacción).
- **`ChatDemo.astro`:** el «asistente IA en vivo» de la original, jugable y sin JS: radios + `:has()`
  con las reglas generadas desde `topics` (`<style is:inline set:html>`). Las animaciones solo
  arrancan con `.chat.is-visible`, que pone el observer de reveal, para que la escena empiece cuando
  el chat ya se ve. Radios junto a las preguntas, por el mismo motivo que en `BrandLab`.
- **`Studio.astro`:** «Creado con IA». Una foto de producto que cambia de escenario (4 huecos, con un
  barrido de luz que se repite al elegir) y tres reels 9:16 con interfaz dibujada encima. Todos son
  `ImageSlot`, con escenas en CSS de reserva.
- **`Pipeline.astro`:** el proceso como flujo de n8n que se ejecuta solo: un pulso recorre la línea, cada
  nodo y su tarjeta se encienden al llegar, y al final todo se apaga y reinicia. Los fotogramas se
  **generan desde el número de pasos** (2 s por paso + 4 s de reposo). En móvil pasa a vertical y sin
  pulso. Ojo: en un `<style is:inline set:html>` las clases no llevan el hash de Astro; usa
  prefijos propios (`.pipe`) para no chocar con otros componentes.

**Imágenes reservadas para generar (Higgsfield):** `src/assets/images/<servicio>/` (`web/`,
`branding/`, `ia/`), cada carpeta con su `LEEME.md` (nombre exacto, medida, proporción y prompt sugerido de
cada hueco). `getServiceImage(nombre)` (`data/service-images.ts`) las localiza por nombre sin
extensión y `ui/ImageSlot.astro` las pinta optimizadas; si el archivo no existe, el componente
pinta su versión en CSS y en `npm run dev` avisa con una etiqueta (en producción no se ve nada).
Huecos hoy: `web-24-7` (fondo de `AlwaysOn`), los seis de `branding-*` (mesa de trabajo) y los siete
de `ia-*` (`Studio`: cuatro escenarios de imagen 4:5 y tres reels 9:16).

**Accesibilidad** (`page.access` en `service-pages/accesibilidad.ts`, `AccessBodyData`, componentes
en `src/components/access/`). Su protagonista NO es una sección: es el **widget real**, que vive en
todo el sitio (ver «Widget de accesibilidad» abajo). La página lo enseña y lo vende. Hero:
`visual: 'a11y-widget'` (`WidgetPreview.astro`, una copia dibujada del panel con las seis opciones
de la original y un puntero que las va encendiendo); el secundario «Probar el widget» lleva
`href: '#a11y-widget'`, que el widget intercepta para abrirse. Cualquier enlace del sitio puede
hacer lo mismo.

- **`Reality.astro`:** «De cada 100 webs, 96 fallan»: cuadrícula de cien webs que se escanean en
  oleada, con línea de escaneo y errores que saltan. Arranca con `.is-visible`.
- **`WidgetLab.astro`:** características de la original, línea de instalación (ilustrativa) y un
  banco de pruebas: una web de muestra a propósito mal hecha que se arregla al activar ajustes
  (checkboxes dentro de su chip + `:has()`, cero JS; variables `--fs`, `--bg`, `--fg`…). Necesita
  `min-w-0` en las columnas del grid o el `<pre>` las ensancha y el `body` recorta el contenido.
- **`ScreenReader.astro`:** «Así lee tu web un lector de pantalla»: una interfaz y dos
  transcripciones (hoy / accesible) que se iluminan a la vez. Fotogramas generados desde el número
  de elementos (prefijo `.rd`). Las transcripciones son texto real; el dibujo, aria-hidden.
- **`Layers.astro`:** los cuatro servicios como capas que se apilan con `position: sticky` al
  hacer scroll (solo desde `lg`; en móvil van sueltas). Miniaturas vivas: informe con contador
  animado (`@property --err`), escudo con normativas en órbita, contenido accesible con subtítulos,
  radar de monitorización.

### Blog

42 entradas replicadas de somosconnection.com (WordPress, jul 2022 – jun 2026) como **colección de
contenido de Astro**: `src/content/blog/<slug>.md` + `src/content.config.ts` (esquema Zod: el build
falla si una fecha, categoría o imagen no cuadra). La imagen destacada es el `image` del frontmatter
y las del cuerpo se referencian en relativo; todas en `src/assets/images/blog/`.

- **Datos:** `data/blog.ts` (categorías, orden, tiempo de lectura, relacionadas, autora). La
  taxonomía son **7 categorías propias**, porque las de WordPress eran incoherentes («Esencia Social»
  estaba en Literatura): una entrada nueva solo tiene que usar uno de esos `label` en `category`.
- **Rutas, todas estáticas y sin JS:** `/blog` (última entrada destacada + rejilla, 12 por página),
  `/blog/pagina/N`, `/blog/categoria/<slug>` y `/blog/<slug>`. El filtro y la paginación son enlaces.
- **Artículo:** la tipografía vive en `styles/blog.css` (`.post-prose`: el primer párrafo hace de
  entradilla, los h2 llevan la barra verde de la marca). Índice lateral fijo desde 3 subtítulos (en
  móvil, un `<details>`), compartir sin scripts, barra de progreso de lectura con scroll-driven
  animations (solo CSS, se oculta sin soporte o con `prefers-reduced-motion`) y JSON-LD
  `BlogPosting` + migas.
- **Fechas** como día (`2026-06-29`) formateadas en UTC: no las pases a datetime con zona o se
  correrán de día. **No son las de WordPress**: a petición del cliente se reasignaron a una entrada
  por mes, con el día entre el 25 y el 30, de feb 2023 a oct 2026 (las 42 importadas hasta jul 2026,
  las 3 nuevas en ago, sep y oct). Una entrada nueva sigue ese ritmo. `updated` se eliminó: quedaba
  anterior a la nueva fecha de publicación.
- **Alt:** las destacadas llevan alt vacío a propósito (decorativas, junto al título); las 25 del
  cuerpo llevan alt escrito a mano.
- **URLs antiguas:** `public/_redirects` lleva los 42 **301** de `/AAAA/MM/DD/slug` a `/blog/slug`
  (formato Netlify / Cloudflare Pages; en Vercel, Apache o nginx hay que traducir esa lista). Como
  respaldo, `pages/[year]/[month]/[day]/[slug].astro` genera esas rutas con `meta refresh` y `noindex`,
  fuera del sitemap (filtro en `astro.config.mjs`); un meta refresh no traspasa el posicionamiento.
  `originalUrl` solo existe en las importadas: las entradas nuevas no tienen URL antigua.
- **Sin imagen:** una entrada sin `image` pinta una portada de reserva (verde profundo con el icono
  de su categoría) en las tarjetas y no muestra la imagen grande en el artículo.
- **Limpieza editorial:** tras importar se corrigieron erratas, tildes omitidas, títulos y subtítulos
  a mayúscula de frase, líneas en negrita pasadas a h2 y restos de WordPress («External link.»).
  Si vuelves a importar desde WordPress, esa limpieza se pierde.

### Páginas legales

`/politica-de-privacidad` y `/terminos-y-condiciones` comparten `components/legal/LegalPage.astro`: el
mismo `PageHeader`, la tipografía del blog (`.post-prose` + el modificador `.post-prose--legal`, sin
entradilla grande) y un índice lateral fijo (en móvil, un `<details>`). **El texto se escribe en cada
página con `<h2 id="…">`** y `LegalPage` lo renderiza (`Astro.slots.render`) para sacar el índice de esos
h2: no hay que mantener una lista de secciones aparte. Los datos de contacto salen de `CONTACT`; los del
titular, de `data/legal.ts` (un campo vacío no se pinta).

- **La política describe lo que el sitio hace de verdad:** no hay analítica ni cookies (solo
  `localStorage` para los ajustes del widget, que no requiere consentimiento), las fuentes van
  autoalojadas, el mapa es de OpenStreetMap y el vídeo de `youtube-nocookie` solo carga al pulsar. Por
  eso no hay banner de cookies. **Si se añade analítica, publicidad, un píxel, un proveedor de
  formularios o cualquier otro tercero, hay que actualizar la política (apartados 5 y 7) y, si deja
  cookies, añadir banner de consentimiento.** Cambia también `LEGAL.updated`.
- El formulario de la home lleva bajo el botón el aviso de privacidad con enlace (primera capa).

### Widget de accesibilidad (site-wide)

`components/a11y/AccessibilityWidget.astro` + `styles/a11y.css`, montado en `BaseLayout` (fuera de
`<main>`, hijo directo de `<body>`). Es de los pocos scripts «imprescindibles» del proyecto
(~6 KB): sin JS no habría panel ni persistencia. Se descarga la fuente legible (Atkinson
Hyperlegible, `@fontsource/atkinson-hyperlegible`) solo cuando se activa.

- **Arquitectura:** el estado son atributos `data-a11y-<clave>` en `<html>`; **todo el efecto lo
  hace `a11y.css`** y el JS solo escribe atributos, guarda en `localStorage` (`somos-a11y`) y
  gestiona lo que el CSS no puede (la guía de lectura y la voz). Un mini-script `is:inline` en el
  `<head>` aplica lo guardado ANTES del primer pintado, sin parpadeo.
- **Ajustes:** tamaño (5 niveles), espaciado de letras, interlineado, fuente legible, contraste
  (normal / alto / claro), escala de grises, invertir, resaltar enlaces y títulos, foco reforzado,
  cursor grande, guía de lectura, pausar animaciones, ocultar imágenes, leer en voz alta (Web Speech
  API; se oculta si no existe) y cuatro perfiles (baja visión, dislexia, foco, motriz). Alt + A abre
  el panel; hay un enlace de salto al inicio del documento.
- **Contraste = remapeo de tokens.** `html[data-a11y-contrast]` redefine `--color-ink-*`,
  `--color-mint-*`… y los componentes (que usan `var(--color-*)`) cambian solos. Por eso **no metas
  hex sueltos en los componentes**: no se remapearían. Excepción conocida: la banda clara de
  `Iceberg` tiene su propio remapeo en `a11y.css`.
- **El CSS del widget está SIN capa (`@layer`)**, a propósito: así gana a las utilidades de Tailwind
  (que sí están en capa) sin `!important`. Los ajustes de espaciado/filtro/resaltado apuntan a
  `body > :not(#a11y-root, #a11y-guide)` para dejar fuera al propio panel. Los filtros van sobre
  esos bloques y **no sobre `<html>`**, para no descolocar el botón fijo.
- **Tamaño de texto:** se escala el `font-size` raíz (todo en rem crece) y los `text-[Npx]` de
  Tailwind se compensan en `a11y.css` con `[class~='text-[11px]']`… **Si añades un `text-[Npx]`
  nuevo, añade su regla allí**.
- **«Pausar animaciones» duplica la rama `prefers-reduced-motion`** de los componentes (una media
  query no se puede activar a mano): deja visible lo que nace oculto y en su estado final lo que se
  dibuja. **Al añadir una animación que nazca oculta, mantén alineado el bloque `data-a11y-stop`
  de `a11y.css`** además de su `prefers-reduced-motion`.
- **Accesibilidad del propio widget:** botón con `aria-expanded`, panel `role="dialog"` no modal (se
  puede usar la página con él abierto), `role="switch"`/`radiogroup`, región `aria-live`, Esc cierra
  y devuelve el foco, objetivos de 44 px, tamaños en rem.
- Cualquier página con un elemento `data-a11y-nudge` hace que el botón lata y enseñe su etiqueta
  unos segundos al cargar (lo usa el hero de Accesibilidad).

### Patrones transversales

- **Reveal on scroll:** añade `data-reveal` a cualquier elemento y opcionalmente
  `style="--reveal-delay:120ms"`. Un único `IntersectionObserver` en `BaseLayout.astro` los gestiona
  todos y deja de observar cada uno tras revelarlo.
- **Lightbox:** `Lightbox.astro` se monta una vez por página y actúa por delegación sobre cualquier
  elemento con `data-lightbox-item` + `data-src` / `data-alt` / `data-caption` / `data-tag`. Al abrir
  recolecta solo los elementos visibles, así respeta el filtro de categorías activo.
- **Normalización de imágenes:** los originales del cliente llegan con encuadres y escalas
  dispares. `scripts/normalizar-retratos.mjs` recorta el fondo de estudio e iguala encuadre y
  tamaño de cara de las fotos del equipo (640x570, el sujeto sangra por abajo);
  `scripts/normalizar-logos.mjs` recorta el aire de los logos y los lleva a un mismo peso óptico
  (400x170). Ambos leen de `docs/referencias` y escriben en `src/assets/images`. Al recibir una
  foto o un logo nuevos, pásalos por ahí en vez de ajustar tamaños a mano en el CSS.
  Los retratos se alinean por **la línea de los ojos y la distancia ojos→mentón**, tres medidas
  anotadas a mano en el array `jobs` del script. No vuelvas a medir la cabeza por su silueta: el
  pelo cuenta como cabeza, así que las melenas largas salían con la cara pequeña y los pelos
  cortos con la cara enorme. Para medir un retrato nuevo,
  `node scripts/normalizar-retratos.mjs --reglas` deja en `docs/referencias/_reglas/` una copia de
  cada original con una regla en píxeles del propio archivo encima. El script avisa si el sujeto
  no llega a sangrar por abajo, que es cuando la foto se ve flotando en la tarjeta.
- **Marquesina de logos:** `about/Clients.astro` es un carrusel infinito a sangre, sin JS: el track
  lleva dos copias de `CLIENTS` y se anima a `translateX(-50%)`. Para que ese `-50%` caiga exacto,
  la separación entre logos va como `padding` de cada ficha, nunca como `gap` (con `gap` sobraría
  medio hueco y el bucle daría un salto). Se pausa al pasar el ratón y con `:focus-within`; sin
  movimiento se esconde la copia duplicada y la franja se recorre a mano.
- **Iconos:** SVG inline desde `src/components/ui/icons.ts` (`mode: 'stroke' | 'fill'`). Añade
  iconos ahí y quedan tipados automáticamente; no instales una librería de iconos.
- **SEO:** `BaseLayout` acepta `title`, `description`, `image`, `noindex` y `schema`. Emite siempre
  JSON-LD de `ProfessionalService` + `WebSite`; el prop `schema` añade el específico de la página.
  `PageHeader` genera además el `BreadcrumbList` a partir de sus migas.
- **Imágenes:** las de contenido van en `src/assets/images` y pasan por `<Image />` o `getImage()`
  (Stats las usa como `background-image` optimizado). `public/` es solo para lo que debe servirse
  tal cual: favicon, robots y los placeholders de portafolio y avatares.

- **Vida en la home** (noviembre de 2026, a petición del cliente: «la web está muerta visualmente»).
  Todo CSS, sin imágenes nuevas ni JS:
  - `ui/Aurora.astro`: dos manchas verdes desenfocadas que derivan despacio detrás de una sección
    (solo `transform`). El padre debe ser `relative isolate`. En móvil se quedan quietas.
  - `home/Services.astro` es un **bento de 12 columnas** (7+5 y 4+4+4), con texto a la izquierda,
    numerales de fondo y un borde de luz giratorio en los `featured` (`conic-gradient` con ángulo
    registrado con `@property` + máscara de 1 px; la capa interior translúcida NO sirve para el
    truco de `background-clip`). Un servicio nuevo se ensancha solo (4 columnas).
  - Hero: el retrato se desplaza y crece al bajar (scroll-driven animation, solo Chromium/Safari).
  - **View Transitions entre documentos** (`@view-transition` en `global.css`): fundido suave entre
    páginas; el header y el widget llevan `view-transition-name` para quedarse quietos. «Pausar
    animaciones» y `prefers-reduced-motion` las apagan.
  - **El texto decorativo con poco contraste va en un pseudoelemento** (`content: attr(data-n)`),
    no en el DOM: axe evalúa el contraste aunque el texto sea `aria-hidden`.

- **`/servicios` (índice)** ya no repite la rejilla de la home: son cinco **paneles a todo el ancho** que en
  escritorio se **apilan al hacer scroll** (`position: sticky`, cada uno 1,1 rem más abajo que el
  anterior), con atajos arriba. Cada panel enseña la **misma ilustración viva que el hero de su página**
  (`getServicePage(slug).hero.visual`), así que no cuesta ni una imagen: un servicio nuevo con `visual`
  entra solo, pero hay que añadir su componente al mapa `VISUALS`. Los paneles miden **todos lo mismo**
  (`lg:h-[48rem]`, lo que pide el móvil de Redes Sociales): con alturas distintas, los bajos dejan
  asomar el fondo del panel anterior. Las tres etiquetas de cada servicio (`highlights` en
  `services.ts`) salen del contenido de su página; no inventes otras. `WidgetPreview` lleva `nudge`
  (por defecto `true`): en el índice va a `false` para que no haga latir el botón del widget.

- **Portafolio real (web).** `projects.ts` publica los 8 proyectos web de la web anterior (portadas de mockup
  + capturas de página completa en `src/assets/images/portafolio/`). Los de relleno siguen en el archivo con
  `placeholder: true` y **no se muestran** (`PUBLISHED_PROJECTS`). `ui/ProjectCard.astro` es la tarjeta única
  (home, `/portafolio`, páginas de servicio); si el proyecto tiene `pages` abre `ui/ProjectViewer.astro`
  (**una sola vista continua, como un PDF**: la portada y, debajo, las capturas completas separadas por un
  rótulo, con scroll hasta el final; sin flechas ni miniaturas, a petición del cliente; se monta junto al
  `<Lightbox />`). **El scroll del visor se fija a 0 DESPUÉS de `showModal()`**: con el diálogo oculto el navegador ignora `scrollTop` y la segunda apertura conservaba la posición del proyecto anterior.. Páginas Web
  ya tiene su bloque de portafolio. **Origen de las imágenes:** `docs/referencias/portafolio/` (originales del cliente, muchos con varias copias
  del mismo contenido: se usó siempre la menos comprimida). Las capturas de página completa miden ~1285 px de
  ancho; las de Integrados, AgroCompany y Zoe son las únicas disponibles (963-980 px). La portada de «Un Estado
  Natural» **no es del cliente**: se compuso con `sharp` (ventana de navegador sobre fondo oscuro) a partir de su
  captura, cuyas primeras ~640 px son una foto decorativa. Las portadas de **redes sociales** (Ecovida,
  Grupolisman Integrados y Matriz Solidaria) son de la misma carpeta y abren en el Lightbox; `somos-cover.png` y
  `abccc.png` (portadas de Somos Connection) están sin usar. **Pendiente:** faltan las URLs para el campo `href`
  (varias webs ya están caídas).
- **Capturas de las webs en vivo:** `scripts/capturar-webs.mjs` (usa `puppeteer-core` y el Chrome del equipo, o
  `CHROME_PATH`) abre cada web, la recorre para que cargue todo, quita avisos de cookies, botones flotantes y
  barras fijas, y guarda **una imagen continua a 2x** (`src/assets/images/portafolio/<slug>-web.webp`, 1600 px
  de ancho; se capta en tramos y se cose porque Chrome no deja capturas de más de ~16.000 px). Las direcciones
  van en `scripts/webs-portafolio.json` (hoy vacías: no se han podido localizar). `alto` recorta por el final de
  la última sección que cabe (9.000 px por defecto) para webs muy largas. `--probar <url>` hace una prueba
  suelta. Con esas imágenes se sustituyen las capturas antiguas en `pages` de `projects.ts`.

- **Reels de IA** (`/servicios/inteligencia-artificial`, bloque `reels` en `inteligencia-artificial.ts`).
  14 reels verticales 9:16. Los originales (`docs/referencias/Portafolio IA Diego`, 554 MB, uno en 4K HEVC) NO se
  sirven: `node scripts/preparar-videos.mjs` (usa `ffmpeg-static`) los deja en `public/video/ia/<slug>.mp4`
  (720×1280, H.264, `faststart`, **66 MB en total**) y saca la portada a `src/assets/images/ia-videos/`.
  `scripts/videos-ia.json` mapea slug → archivo original y segundo de la portada; títulos, categorías y orden
  van en `data/ia-videos.ts`. **Regla de velocidad: el HTML no lleva ningún `<video>`**; `ia/ReelsShowcase.astro`
  pinta solo portadas (webp, carga diferida) y su reproductor crea el vídeo al pulsar y lo destruye al cerrar
  (quitando el `src`, que corta la descarga). Comprobado: 0 peticiones de vídeo al cargar la página. Los vídeos
  están en el propio proyecto de momento: para llevarlos a un CDN o bucket, cambia `VIDEO_BASE` en
  `ia-videos.ts`. **Pendiente:** confirmar títulos y categorías (propuesta nuestra), y que se tiene permiso para
  mostrar a la persona real que sale en «Cambio de personajes».

- **Los reels también van MEZCLADOS en el portafolio** (a petición del cliente: un solo conjunto de webs, redes y
  reels, no una sección aparte; la sección «Reels creados con IA» sigue además en la página del servicio de IA).
  **Misma proporción y mismo peso visual que el resto**: la portada del reel es APAISADA (16:10), igual que las
  webs y las redes, y solo se hace vertical al abrir el reproductor. `ui/ProjectCard.astro` la compone con un
  recorte a sangre del fotograma de fondo (con color) y el vídeo vertical completo en un marco de móvil con su
  play dentro. Una versión anterior con tarjetas verticales (mosaico en columnas) hacía que la IA pesara mucho más
  que las webs; no la repongas. `projects.ts` convierte los 14 `IA_VIDEOS` en proyectos de categoría
  `inteligencia-artificial` con `video: { slug, duration }` (se probó con solo 8 para igualar las 8 webs; el
  cliente prefirió los 14, bien repartidos). Una tarjeta de reel abre `ia/ReelPlayer.astro`, un único `<dialog>`
  por página que se abre desde cualquier `[data-reel-open="<slug>"]`: **monta `<ReelPlayer />` en cualquier
  página que pinte tarjetas de reel** (home, `/portafolio`; la página de IA lo trae dentro de `ReelsShowcase`).
  **Reparto:** `PUBLISHED_PROJECTS` es una mezcla por proporción (8 web / 14 reel / 3 redes), pero tan regular
  que en 3 columnas dejaba las webs siempre en la del centro. `portafolio.astro` elige, fila a fila, la rotación
  que no repite el tipo de la fila de arriba y menos carga cada columna con un mismo tipo. `HOME_PROJECTS` (12)
  es una mezcla por turnos web / redes / reel. `/portafolio` es una rejilla de 3 columnas con filtros por
  categoría (JS mínimo).

### Rendimiento: reglas que no se rompen

- El demo reel **no** incrusta el iframe de YouTube en el HTML. `VideoModal.astro` lo crea al abrir
  y lo destruye al cerrar. Si el cliente entrega un MP4, rellena `DEMO_REEL.selfHostedSrc` y tiene
  prioridad sobre YouTube.
- El mapa de `/contacto` (`contact/Map.astro`) incrusta OpenStreetMap, no Google Maps: sin clave de
  API y sin cookies de terceros, así que no obliga a un aviso de consentimiento. El iframe va con
  `loading="lazy"`. Si algún día se cambia a Google Maps, hay que revisar la parte legal.
- Ese mapa lleva encima un escudo transparente (`[data-map-shield]`) para que la rueda del ratón no
  se la quede el iframe y siga moviendo la página. Un clic lo levanta; al salir de la banda se
  rearma. En táctil no se levanta nunca: sin `mouseleave` que lo devuelva a su sitio, el dedo se
  quedaría atrapado en el mapa. No intentes resolverlo con ctrl+rueda: ese atajo lo consume el
  navegador para su zoom y un iframe de otro dominio no deja cancelarlo.
- La imagen del hero es el LCP: va con `loading="eager"` + `fetchpriority="high"`. No la pases a lazy.
- `BaseLayout` precarga los dos woff2 críticos (Poppins 800 y Rubik variable). Si cambias de fuente,
  actualiza esos `import ... ?url`.
- Toda animación tiene su rama `prefers-reduced-motion: reduce`.

## Pendientes conocidos

- `FORM_ENDPOINT` en `site.ts` está vacío: el formulario avisa en pantalla en vez de fingir el envío.
- `DEMO_REEL.youtubeId` es un vídeo de ejemplo.
- Los proyectos de `projects.ts` y los testimonios son de relleno, con imágenes placeholder SVG
  generadas en `public/`. Al recibir las reales, muévelas a `src/assets` y cambia `<img>` por
  `<Image />` en `Portfolio.astro` y `portafolio.astro`.
- Falta la imagen Open Graph `public/og-default.jpg`.
- La dirección de `CONTACT` no trae número de portal, así que las coordenadas del mapa y del
  JSON-LD apuntan al centro de Calle de Fuerteventura, no al edificio. Con el número, afina
  `latitude`/`longitude` en `site.ts` y todo lo demás se recoloca solo.
- El mapamundi punteado del formulario (`contact-bg.webp`) es una textura, no una imagen: el alfa
  no pasa del 22 % y de media anda por el 6 %, que es justo lo que muestra la referencia. El
  original del cliente traía el mapa ocupando el 48 % del lienzo, así que **el de `src/assets` va
  recortado a su contenido**; si llega uno nuevo, pásalo por `trim` o volverá a verse diminuto.
  El peso está casi todo en el canal alfa: se guarda con `alphaQuality` bajo (46 kB) porque a esa
  opacidad los artefactos no se ven.
- El favicon y el `apple-touch-icon` salen del imagotipo real: los mismos trazos que `Logo.astro`,
  sin teja de fondo y ocupando toda la caja. `favicon.svg` lleva su verde dentro de un `<style>`
  con `prefers-color-scheme` —`mint-700` sobre pestaña clara, `mint-200` sobre oscura—, así que si
  cambias el color hay que tocar las dos ramas. El `apple-touch-icon` no admite esa consulta: va
  fijo en `mint-200` y iOS compone el transparente sobre negro en la pantalla de inicio.
- `/nosotros`: falta el retrato de Juan Pablo (su tarjeta pinta el monograma; al llegar la foto,
  mídela con `--reglas` y añádela a `jobs`), los perfiles de LinkedIn de todo el equipo
  (`linkedin` vacío = no se pinta el icono) y confirmar el nombre real de la marca que llega como
  `Logos/jamon.png`.
- `/nosotros` no lleva banda de CTA al final: se quitó a petición del cliente. `ui/CtaBand.astro`
  sigue en el proyecto sin usarse, listo para las páginas que faltan por maquetar.
- `/nosotros`: la referencia lleva un colibrí de fondo en la cabecera y en la sección de equipo.
  No se entregó esa imagen: de momento va el resplandor verde de marca en su lugar.
- `nosotros-creatividad.webp` solo mide 393x512, así que se sirve a 26 rem como máximo. Si el
  cliente entrega el original en grande, sustitúyelo y sube el `widths` de `Creativity.astro`.
- `/servicios/redes-sociales`: el portafolio tira de los dos proyectos de relleno con categoría
  `redes-sociales`. Al llegar las piezas reales (el cliente las manda aparte), añádelas a
  `projects.ts` con esa categoría y la sección pasa sola de rejilla a carrusel a partir del cuarto.
- `/servicios/redes-sociales`: **las tres métricas del hero (340 %, 4.8x, +12k) vienen de la
  referencia y están sin verificar.** Hay que confirmarlas con el cliente y, a ser posible,
  atribuirlas a un caso con nombre: un dato con cliente detrás convierte más que una media anónima.
  Están aisladas en `hero.metrics`, se cambian sin tocar componentes.
- `/servicios/paginas-web`: **portafolio pendiente a petición del cliente.** El proyecto de relleno
  con categoría `paginas-web` (`Nube Store`) existe en `projects.ts`, por eso la página no declara
  bloque `portfolio`: al activarlo saldría ese relleno. Cuando lleguen los proyectos reales,
  añade `portfolio: { category: 'paginas-web', … }` en `paginas-web.ts` y un `secondary` «Ver
  proyectos» → `#portafolio` en el hero (la web original lo tiene).
- `/servicios/paginas-web`: **por confirmar con el cliente.** Las métricas del hero (+69 proyectos,
  15 días, 100 % de garantía) son los contadores de la web actual, sin más contexto: falta saber
  qué cubre la garantía. El reparto de los 15 días entre fases (2/5/6/2) es propuesta nuestra. La
  oferta de «revisión gratuita» con entrega en 48 h es un añadido nuestro que compromete trabajo.
  Antes/después, banda 24/7 y FAQ son redacción propia, no del original (que no tiene ni precios).
  Las notificaciones de la banda 24/7 son de ejemplo y así se rotulan.
- `BrowserMock.astro` enseña «+240% tráfico · Último proyecto», tomado de la web original: es un
  dato decorativo del mockup (`tunegocio.com`), no un caso real.
- `/servicios/marca-y-branding`: **portafolio pendiente a petición del cliente**, igual que en Páginas
  Web. En `projects.ts` ya hay dos proyectos de relleno con categoría `branding` (AG Agro y Nordic
  Coffee). Al activarlo: `portfolio: { category: 'branding', … }` en `marca-y-branding.ts` y un
  `secondary` «Ver proyectos» → `#portafolio` en el hero (la web original lo tiene).
- `/servicios/marca-y-branding`: **por confirmar con el cliente.** Métricas del hero (+21 marcas,
  100 % de confiabilidad, 7 países) = contadores de la web actual, sin saber qué mide
  «confiabilidad». El proceso en cinco capítulos (`book`) **no está en la web original**: es
  propuesta nuestra. La oferta de «revisión de marca» gratuita (48 h) compromete trabajo. Lucas
  Talamoni (BLACKSOIL) sale en el hero porque la web original lo enseña: confirmar que siguen de
  acuerdo. Iceberg, laboratorio, FAQ y textos de oferta son redacción propia.
- `/servicios/marca-y-branding`: faltan las **seis imágenes de la mesa de trabajo**
  (`src/assets/images/branding/`, ver su `LEEME.md`). Sin ellas se ven las versiones en CSS.
- El hero de Marca y Branding usa los dorados y el serif de la marca BLACKSOIL como variables locales
  de `BrandBoard.astro` (no son tokens del sitio: son los de la marca del cliente).
- `/servicios/inteligencia-artificial`: **portafolio pendiente a petición del cliente.** En `projects.ts`
  hay un proyecto de relleno con categoría `inteligencia-artificial` (Clínica Vitalis). Al activarlo:
  `portfolio: { category: 'inteligencia-artificial', … }` y un `secondary` «Ver proyectos» → `#portafolio`
  en el hero (la web original lo tiene).
- `/servicios/inteligencia-artificial`: **por confirmar con el cliente.** Las métricas del hero (80 %
  tiempo ahorrado, 5x más contenido, 24/7) y el «+462 % de respuestas automatizadas» son los contadores
  de la web actual, sin saber de qué medición salen. «2 vídeos al mes» y «30+ vídeos al mes» son de la
  original; se **quitó** la cifra de «2.000 $» de las sesiones de foto (no verificable y en dólares).
  El proceso en cuatro pasos (`pipeline`) **no está en la web original**: propuesta nuestra. La FAQ
  afirma que se revisan los datos y el RGPD antes de conectar nada: confirmar que es lo que se hace.
  La oferta de «mapa de automatización» gratuito (48 h) compromete trabajo. La red, el chat de prueba
  (conversación de ejemplo, rotulada) y el estudio son redacción propia.
- `/servicios/inteligencia-artificial`: faltan las **siete imágenes del Estudio**
  (`src/assets/images/ia/`, ver su `LEEME.md`). Sin ellas se ven las escenas en CSS.
- `/servicios/accesibilidad`: **portafolio pendiente a petición del cliente.** En `projects.ts` hay
  dos proyectos de relleno con categoría `accesibilidad` (Grupolisman y Fundación Abre). Al activarlo:
  `portfolio: { category: 'accesibilidad', … }` y un botón «Ver proyectos» → `#portafolio`.
- `/servicios/accesibilidad`: **por confirmar con el cliente.** Las cifras (95,9 % de webs no
  accesibles, 5.114 demandas ADA en 2025, 100 $ de retorno por 1 $, 1.300 M de personas) son las de la
  web actual y **no traen fuente**: citarlas o quitarlas (las de demandas y dólares son de EE. UU. y la
  audiencia es española). «Cumplimiento verificado», «Protección legal ADA + EAA» y «Protección contra
  demandas» son afirmaciones de la original con implicaciones legales. **«Se instala con una sola línea
  de código» no es posible todavía:** el widget de hoy vive en ESTA web y no hay un build distribuible
  para la web de un cliente; la línea de `WidgetLab` es ilustrativa y no lleva URL. Antes de
  publicar el widget como «WCAG 2.2 AA / compatible con lectores de pantalla» conviene una auditoría
  externa. La oferta de auditoría gratuita (48 h) compromete trabajo. FAQ, laboratorio y lector de
  pantalla son redacción propia.
- Widget: **pendiente probarlo con lectores de pantalla reales** (NVDA, VoiceOver) y con navegación
  solo por teclado en todos los navegadores; solo se ha verificado en Chromium. La lectura en voz
  alta depende de las voces que traiga el sistema (`es-ES`). Con «Pausar animaciones», el autoplay
  de los testimonios de la home no se detiene (su JS lee solo `prefers-reduced-motion`).
- Las páginas de servicio no llevan testimonios: los de `testimonials.ts` son de relleno y no están
  clasificados por servicio. Cuando lleguen los reales, etiquetarlos por servicio y meter una banda
  filtrada entre el portafolio y la FAQ es la mejora que más subiría la conversión.

- Blog: **las tres entradas nuevas (ago, sep y oct 2026) no tienen imagen**: llegaron como Word sin
  fotos y llevan la portada de reserva. Hay que generar sus tres imágenes (Higgsfield, 16:9 o 3:2, al
  estilo de las demás) y añadir `image` en su frontmatter. Los docx originales siguen en `docs/blogs/`.
- Blog: **supuestos sobre las tres entradas nuevas**: el mes se asignó por el orden en que llegaron
  (Cuando todos cabemos → ago, De los clics a las personas → sep, Tu página web tiene visitas →
  oct), la autora es la misma que en el resto y las categorías son nuestras (Accesibilidad,
  Marketing Digital y Web y SEO). «Tu página web…» promete «analizamos tu web y te mostramos dónde
  pierdes ventas»: es un compromiso de trabajo, confirmar que se ofrece.
- Blog: **las categorías asignadas son decisión nuestra** (las de WordPress eran incoherentes) y las
  7 entradas «Uncategorized» se clasificaron a criterio.
- Blog: la autora es «Diana Isabel Granda», con el cargo de `/nosotros` («Directora de Ventas»,
  `BLOG_AUTHOR`); en `/nosotros` figura solo como «Isabel». Confirmar que es la misma persona.
- Blog: con las fechas reasignadas algunos títulos con año ya no casan del todo («Tendencias
  digitales en el 2022» sale en may 2023). Los banners del cuerpo (25) son del blog antiguo, con el
  logo viejo: se dejaron tal cual a petición del cliente.
- Blog: el cuerpo de las 20 entradas de Elementor se leyó de la página pública (la API las traía
  vacías), sin una segunda fuente con la que validar; las otras 22 coincidieron con la API.
- Legales: **faltan los datos fiscales del titular** (razón social, NIF/CIF y, si procede, registro
  mercantil) en `data/legal.ts`; la LSSI-CE obliga a mostrarlos y hoy las páginas solo muestran nombre,
  domicilio, correo y teléfono. Al rellenarlos aparecen solos. Los dos textos los redactamos nosotros:
  **conviene que los revise un abogado** antes de publicar, sobre todo el plazo de conservación (12
  meses para consultas sin relación comercial, decisión nuestra) y la cláusula de jurisdicción.
- Legales: cuando se rellene `FORM_ENDPOINT`, el proveedor que reciba los mensajes es un encargado del
  tratamiento: firmar su contrato (art. 28 RGPD) y revisar si trata datos fuera del EEE.
- Redes: el sitio solo enlaza los tres perfiles reales (Instagram, LinkedIn, Facebook); no hay YouTube,
  TikTok ni X. El `DEMO_REEL` sigue siendo un vídeo de ejemplo.
- **Accesibilidad (axe, WCAG 2 A/AA + 2.2 AA + buenas prácticas):** las 13 páginas auditadas (home, servicios y sus
  5 páginas, nosotros, contacto, portafolio, blog y legales), en escritorio y móvil, pasan **salvo la «web de muestra
  a propósito mal hecha» de `/servicios/accesibilidad`** (`.sb__*`): sus contrastes bajos son intencionales (es la
  demostración del widget, va `aria-hidden` y se arregla al activar ajustes). Texto decorativo con poco contraste
  → pseudoelemento; numerales visibles → `mint-400/55` como mínimo; objetivos táctiles ≥ 24 px (los puntos del
  carrusel de testimonios son un botón de 24 px con el punto dentro).

## Referencias de diseño

Las capturas del diseño aprobado están en `docs/referencias/`: `ref-inicio-1..7.png` para la home
(hero, servicios, estadísticas, portafolio, testimonios, contacto, footer), `ref-nosotros-1..4.png`
para Nosotros (cabecera, «¿Qué logramos?», franja de clientes, equipo) y `ref-contact.png` para
Contacto (el mapa va a sangre, en gris y sin nada encima, entre la cabecera y el formulario).
Consúltalas antes de tocar esas páginas; son la fuente de verdad del diseño, no una inspiración.

**Desviaciones deliberadas de las referencias** (a petición del cliente): `/contacto` vuelve a llevar el
mapa entre la cabecera y el formulario, como en `ref-contact.png`; `/nosotros` ya no usa el encabezado
centrado y desnudo de `ref-nosotros-1.png`, sino el `PageHeader` estándar (a la izquierda, con
etiqueta y descripción) como el resto de páginas; y la home lleva el
bento de servicios (ver «Vida en la home»). Se probó una banda de tipografía gigante en movimiento
entre el hero y los servicios y el cliente la descartó: no la repongas.

`ref-redes1..7.png` (redes sociales) es la excepción: el cliente las pasó **como referencia, no como
diseño aprobado**, con el encargo de mejorar el embudo. La página construida se aparta de ellas a
propósito —añade diagnóstico, FAQ y oferta de auditoría, y comprime el timeline de dos pantallas a
una— así que no las uses para «corregir» la maquetación. Las páginas de los otros cuatro servicios
siguen ese mismo criterio.
