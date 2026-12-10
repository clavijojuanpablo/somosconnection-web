# BACKLOG

Lo que falta, lo que hay que confirmar con el cliente y las ideas que aún no vamos a desarrollar.
Estado general en `ESTADO.md`. Última revisión: **18 nov 2026**.

Convención: `[ ]` pendiente · `[x]` hecho (déjalo una sesión y bórralo) · 🔴 bloquea publicar · 🟡 mejora clara · ⚪ puede esperar.

## 1. Antes de publicar (🔴)

- [ ] 🔴 **Activar el formulario de contacto.** Los mensajes van a `juan.clavijo@somosconnection.com` por FormSubmit.
  La primera prueba real (18 nov) dejó el formulario pendiente de activación: hay que abrir el correo de
  FormSubmit en esa bandeja (mirar también spam) y pulsar «Activate Form». Después, enviar un mensaje desde
  la web y comprobar que llega. Luego cambiar el correo de la URL de `FORM_ENDPOINT` (`site.ts`) por el código
  alfanumérico que da FormSubmit, para que el correo no quede en el HTML.
- [ ] 🔴 **Datos fiscales del titular** en `data/legal.ts` (razón social, NIF/CIF, registro mercantil). La LSSI-CE los exige.
- [ ] 🔴 **Revisión legal** de política de privacidad y términos por un abogado.
- [ ] 🔴 **Firmar el contrato de encargado (art. 28 RGPD) con FormSubmit** y revisar su tratamiento fuera del EEE.
- [ ] 🔴 **Confirmar permiso** para mostrar a la persona real de «Cambio de personajes» (reel).
- [ ] 🔴 **Verificar o quitar las cifras sin fuente** (ver «Por confirmar con el cliente» abajo): métricas de los heros, ADA, 96 % de webs.
- [ ] 🔴 **Retirar de `/servicios/accesibilidad` lo que no es cierto aún**: «se instala con una línea de código» (no hay build distribuible) y «WCAG 2.2 AA» sin auditoría externa.

## 2. Contenido que falta (🟡)

- [ ] 🟡 Imagen Open Graph `public/og-default.jpg`.
- [ ] 🟡 Cuatro imágenes de las entradas nuevas del blog (ago, sep, oct y nov 2026): hoy llevan portada de reserva.
- [ ] 🟡 Imágenes reservadas para generar: `web-24-7`, seis `branding-*`, siete `ia-*` (ver `LEEME.md` de cada carpeta en `src/assets/images/`).
- [ ] 🟡 URLs reales (`href`) de los proyectos web del portafolio; varias webs están caídas.
- [ ] 🟡 Portafolio en Marca y Branding, IA y Accesibilidad (pendiente a petición del cliente; pasos abajo).
- [ ] 🟡 Retrato y LinkedIn de Juan Pablo y LinkedIn del equipo en `/nosotros`.
- [ ] 🟡 Dirección con número de portal en `CONTACT` (afina el mapa y el JSON-LD).
- [ ] 🟡 Testimonios reales, etiquetados por servicio.
- [ ] ⚪ Vídeo del demo reel real (`DEMO_REEL.youtubeId` es de ejemplo) y colibrí de fondo en `/nosotros`.

## 3. Verificación técnica (🟡)

- [ ] 🟡 Probar el widget de accesibilidad con NVDA / VoiceOver y solo teclado en Firefox y Safari (solo se ha probado en Chromium).
- [ ] 🟡 «Pausar animaciones» no detiene el autoplay de los testimonios de la home.
- [ ] ⚪ Redirecciones: `public/_redirects` solo vale en Netlify / Cloudflare Pages; traducir a la sintaxis del hosting definitivo.
- [ ] ⚪ Los vídeos de IA (66 MB) están en el propio proyecto; moverlos a un CDN o bucket cambiando `VIDEO_BASE` en `ia-videos.ts`.

## 3b. Anotado por el usuario el 18 nov 2026 (para después)

- [ ] 🟡 **Formulario funcionando bien y mejor UX:** activar FormSubmit y confirmar la entrega real (ver §1); añadir loaders / estado de carga, confirmación más visible, errores por campo y demás detalles de experiencia.
- [ ] 🟡 **Demo reel en el inicio:** poner el vídeo real (`DEMO_REEL` en `site.ts` es de ejemplo; el modal ya crea el iframe solo al abrir).
- [ ] 🔴 **Bug: el menú tapa el widget de accesibilidad.** Revisar el apilado (`z-index`) entre el header / menú desplegado y el botón y panel fijos del widget (abajo a la izquierda), en escritorio y móvil.
- [ ] 🟡 **Vídeos en un CDN** para aligerar el deploy: hoy `public/video/ia` pesa 66 MB; cambiar `VIDEO_BASE` en `ia-videos.ts` (ver también §3).
- [ ] 🟡 **Responsividad y detalles:** pasada completa por móvil y tablet de todas las páginas, pulir lo que salga.
- [ ] ⚪ **Chatbot** en la web (idea sin definir: alcance, proveedor, coste y qué datos trata; si es un tercero, actualizar la política de privacidad).
- [ ] ⚪ **Multiidioma** (hoy el sitio es solo en español; decidir idiomas, rutas `/en/…`, `hreflang` y qué se traduce: blog, legales y datos de `src/data`).

## 3c. Plan de imágenes con Higgsfield (anotado el 18 nov 2026)

**Regla: estas tres tareas se hacen SOLO con Higgsfield** (herramientas `mcp__higgsfield__*`, o los prompts que se le pasan al usuario para generarlas allí). No usar otros generadores ni bancos de imágenes. Antes de generar, comprobar saldo (`balance`) y estimar coste, y confirmar con el usuario.

- [ ] 🟡 **1. Cambiar las imágenes principales** (hero de la home y las que el cliente señale como protagonistas; ya hay prompts dados en sesiones anteriores).
- [ ] 🟡 **2. Cambiar imágenes en los servicios donde se necesiten:** los huecos reservados ya tienen nombre, medida y prompt sugerido en `src/assets/images/web/LEEME.md` (`web-24-7`), `branding/LEEME.md` (seis `branding-*`) e `ia/LEEME.md` (siete `ia-*`). Pendiente decidir si Redes Sociales y Accesibilidad necesitan alguna.
- [ ] 🟡 **3. Crear el portafolio de redes sociales y el de branding** con Higgsfield: hoy Redes tiene 3 portadas reales y Branding solo 2 proyectos de relleno (`placeholder: true`). Al tenerlos, activar `portfolio` en `marca-y-branding.ts` (ver §2 y el detalle de abajo). Las piezas generadas deben rotularse como muestra si no son trabajos reales de clientes.

## 4. Ideas aparcadas (no desarrollar sin que se pidan)

- Banda de testimonios filtrada por servicio entre el portafolio y la FAQ (la mejora que más subiría la conversión, según el análisis).
- Atribuir las métricas de los heros a casos con nombre.
- Analítica respetuosa con la privacidad (si se añade, actualizar la política, apartados 5 y 7, y valorar banner de consentimiento).
- Distribuir de verdad el widget de accesibilidad como un script instalable en webs de clientes (hoy solo vive en esta web).
- Respaldo del formulario: guardar los mensajes en un servicio propio si FormSubmit falla o cambia de condiciones.
- Reemplazar las capturas antiguas del portafolio por capturas en vivo con `scripts/capturar-webs.mjs` (faltan las URLs en `scripts/webs-portafolio.json`).

## 5. Descartado por el cliente (no volver a proponerlo)

- Banda de tipografía gigante en movimiento entre el hero y los servicios.
- Visor del portafolio con flechas y miniaturas (se quiere una vista continua, como un PDF).
- Reels como sección aparte o con tarjetas verticales en el portafolio (van mezclados y apaisados).

---

# Detalle de pendientes por área

Texto íntegro de los pendientes que antes estaban en CLAUDE.md. Úsalo para el contexto de cada punto de arriba.

- ~~`FORM_ENDPOINT` vacío~~ → resuelto el 18 nov 2026: el formulario envía a FormSubmit (ver sección 1 de arriba; falta activarlo).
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

- Blog: **las portadas de las cuatro entradas nuevas (ago–nov 2026) se generaron con Higgsfield** (2026-12-10, JPG en `src/assets/images/blog/`): los Word llegaron sin
  fotos. Son ilustrativas, no fotos reales del cliente;
  los docx originales siguen en `docs/blogs/`.
- Blog: **supuestos sobre las cuatro entradas nuevas**: el mes se asignó por el orden en que llegaron
  (Cuando todos cabemos → ago, De los clics a las personas → sep, Tu página web tiene visitas →
  oct, Tienes un ático de lujo → nov), la autora es la misma que en el resto y las categorías son nuestras (Accesibilidad,
  Marketing Digital, Web y SEO y Accesibilidad). «Tienes un ático…» ofrece una auditoría de accesibilidad y menciona la EAA; su CTA enlaza a /servicios/accesibilidad. «Tu página web…» promete «analizamos tu web y te mostramos dónde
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
