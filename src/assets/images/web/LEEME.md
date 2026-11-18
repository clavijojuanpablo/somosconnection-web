# Imágenes de la página de Páginas Web

Suelta aquí los archivos con **el nombre exacto** de la tabla. Se detectan solos
(`src/data/service-images.ts`), pasan por el optimizador de Astro y sustituyen a la
versión en CSS. Formatos admitidos: `.webp`, `.jpg`, `.png`, `.avif`.

Mientras no exista el archivo, la página se publica igual con un fondo dibujado
en CSS; en `npm run dev` un aviso muestra qué archivo falta.

| Archivo        | Dónde va                                   | Medida        | Notas                                                                 |
| -------------- | ------------------------------------------ | ------------- | --------------------------------------------------------------------- |
| `web-24-7.webp` | Fondo a sangre de la banda «Tú duermes. Tu web vende.» | 1920×1080 (16:9) | Escena nocturna. **La mitad izquierda va cubierta por un velo oscuro** (ahí está el texto), así que lo importante de la imagen debe quedar a la derecha o repartido. Sin texto, sin logos. |

## Sugerencia de prompt (Higgsfield)

**web-24-7** — Cinematic night scene, a quiet modern office or living room at
3 a.m., a laptop open and glowing softly on a desk, city lights blurred through
the window, deep black and dark teal palette with mint-green (#4ecfb0) accent
light, shallow depth of field, moody, high contrast, no people, no text, no logos,
wide 16:9 composition with the brightest area on the right.

## Cómo añadir más huecos

1. Pide la imagen con `getServiceImage('nombre')` (ver `AlwaysOn.astro`).
2. Deja siempre una versión en CSS de reserva, como hace esa banda.
3. Añade una fila a la tabla de arriba.
