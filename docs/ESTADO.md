# ESTADO

Foto del proyecto para retomarlo sin releer nada. **Actualízalo al cerrar cada sesión** (sobrescribe, no acumules historial; el historial está en git).

- **Última actualización:** 18 nov 2026
- **Rama / remoto:** `main` → `github.com/clavijojuanpablo/somosconnection-web` (2 commits subidos; sin coautores de Claude, a petición del usuario)
- **Verificación:** `npm run check` = 0 errores · `npm run build` = 111 páginas · no hay tests (revisión visual + axe)

## Qué es

Rediseño del sitio de Somos Connection (agencia de marketing digital, Madrid). Astro 5 estático, Tailwind v4, TypeScript, **sin frameworks de UI y casi sin JS**. Todo en español. Las reglas y decisiones de diseño están en `CLAUDE.md`.

## Hecho (maquetado y verificado)

| Área | Estado |
| --- | --- |
| Inicio, Nosotros, Contacto, Portafolio, 404 | Completas |
| Servicios: índice + 5 páginas (redes, web, branding, IA, accesibilidad) | Completas, **las 4 últimas sin portafolio** (a petición del cliente) |
| Blog | 42 entradas migradas + 4 nuevas, 7 categorías, paginación, redirecciones 301 |
| Legales | Política de privacidad y términos, redactados por nosotros (sin revisión legal) |
| Widget de accesibilidad | En todas las páginas |
| Portafolio | 8 webs + 3 redes + 14 reels de IA mezclados, visor continuo tipo PDF |
| Accesibilidad (axe) | 13 páginas OK en escritorio y móvil, salvo la demo a propósito mal hecha |
| Formulario de contacto | Envía a `juan.clavijo@somosconnection.com` vía FormSubmit, con antispam en 6 capas; **falta activarlo** |

## Último trabajo (sesión del 18 nov)

1. Reels de IA mezclados en el portafolio y la home, portadas 16:10, orden por filas para repartir tipos. Se quitó el botón «14 reels».
2. Commit y push a GitHub; se reescribió el primer commit para sacar 554 MB de vídeos originales (ahora en `.gitignore`, siguen en disco).
3. Formulario: destino nuevo, antispam (campo trampa `_honey`, tiempo mínimo 2,5 s, máximo 2 enlaces, 1 minuto entre envíos, `_blacklist` y `maxlength` en servidor/cliente) y aviso en la política de privacidad. Probado con el servidor simulado: las 5 rutas responden bien. **La prueba real devolvió «This form needs Activation».**
4. Documentación en `docs/` (este archivo, `MAPA.md`, `BACKLOG.md`); los pendientes salieron de CLAUDE.md.

## Siguiente paso recomendado

1. Activar FormSubmit (correo de activación en la bandeja de Juan; mirar spam) y probar un envío real. Ver `BACKLOG.md` §1.
2. Hacer commit de los cambios de esta sesión (formulario, política, docs). **Sin líneas `Co-Authored-By`.**
3. Bug anotado: el menú tapa el widget de accesibilidad (BACKLOG §3b).
4. Imágenes con Higgsfield (solo Higgsfield): principales, de servicios y portafolios de redes y branding (BACKLOG §3c).
5. Resolver los 🔴 de `BACKLOG.md` §1 antes de publicar (datos fiscales, revisión legal, cifras sin fuente).

## Cosas que muerden (aprendidas)

- `npm run build` antes de dar nada por bueno. Un fallo de tipos detiene el build y `preview` sirve la versión anterior.
- En Git Bash, las rutas que empiezan por `/` se convierten: usar `MSYS_NO_PATHCONV=1`. Para scripts con comillas, escribir un archivo `.cjs` en vez de `node -e`.
- Las fechas del blog se formatean en UTC: no pasarlas a datetime con zona.
- axe puntúa el contraste del texto `aria-hidden`: el texto decorativo va en un pseudoelemento.
- `scrollTop` se ignora con el `<dialog>` cerrado: fijarlo después de `showModal()`.
- Si se añade un `text-[Npx]` o una animación que nace oculta, hay que tocar `a11y.css` (ver CLAUDE.md).
- Si se añade cualquier tercero (analítica, píxel, proveedor), actualizar la política de privacidad y `LEGAL.updated`.
