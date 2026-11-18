# Imágenes de la página de Inteligencia Artificial

Suelta aquí los archivos con **el nombre exacto** de la tabla. Se detectan solos
(`src/data/service-images.ts`), pasan por el optimizador de Astro y sustituyen a
la escena dibujada en CSS de cada hueco. Formatos admitidos: `.webp`, `.jpg`,
`.png`, `.avif`.

Mientras no exista el archivo, la sección «Creado con IA» se publica igual con
escenas dibujadas en CSS; en `npm run dev` una etiqueta en la esquina de cada
hueco muestra el nombre del archivo que falta.

Los siete huecos son los del **Estudio** («Sin cámaras. Sin estudio. Sin límites»).
Se recortan a la proporción de la tabla (`object-cover`): deja aire alrededor
del sujeto.

## Imagen IA — la misma foto de producto en 4 escenarios

Los cuatro deben ser **el mismo producto** (mismo encuadre y tamaño) para que al
cambiar de escenario se note que solo cambia el ambiente. Proporción **4:5**.

| Archivo                     | Escenario                                  | Medida orientativa |
| --------------------------- | ------------------------------------------ | ------------------ |
| `ia-imagen-estudio.webp`    | Estudio minimalista, fondo liso y luz suave | 1200×1500          |
| `ia-imagen-naturaleza.webp` | Exterior natural, luz de atardecer         | 1200×1500          |
| `ia-imagen-hogar.webp`      | Encimera de cocina luminosa                | 1200×1500          |
| `ia-imagen-ciudad.webp`     | Calle urbana de noche, luces de neón       | 1200×1500          |

## Vídeo IA — tres fotogramas verticales

Proporción **9:16**. Son fotogramas fijos (la interfaz de reel se dibuja encima:
etiqueta, botón de play, ondas de audio y barra de progreso); no hace falta un
vídeo. Deja libre el tercio inferior, donde va la barra.

| Archivo                 | Contenido                                         | Medida orientativa |
| ----------------------- | ------------------------------------------------- | ------------------ |
| `ia-video-avatar.webp`  | Avatar presentador hablando a cámara               | 900×1600           |
| `ia-video-ugc.webp`     | Persona sintética enseñando el producto (UGC)     | 900×1600           |
| `ia-video-anuncio.webp` | Anuncio de producto con composición publicitaria  | 900×1600           |

## Recomendaciones de estilo

- Todo generado con IA y **sin texto legible ni logos** de marcas reales.
- Una paleta contenida: negro, verde menta (#4ecfb0) y un acento violeta (#9b8cff) en luces.
  La página es oscura; los fotogramas de vídeo deben aguantar sobre negro.
- Producto neutro y ficticio (un frasco cosmético sirve), sin marca.
- Personas: sintéticas, sin parecido a personas reales.

## Prompts sugeridos (Higgsfield / Nano Banana Pro)

**Imagen (misma semilla/producto en los cuatro)** — *"A minimalist cosmetic bottle
with a matte black cap and mint-green body, product photography, centered, 4:5,
no text, no logo…"* y luego el ambiente:

- **estudio** — *"…on a seamless light-grey studio backdrop, soft diffused light, subtle shadow"*
- **naturaleza** — *"…on a mossy stone outdoors, golden-hour sunlight, blurred green forest"*
- **hogar** — *"…on a bright kitchen counter, morning window light, warm wood tones"*
- **ciudad** — *"…on wet asphalt at night, neon bokeh in violet and mint, cinematic"*

**Vídeo (fotogramas 9:16)**:

- **avatar** — *"Vertical 9:16 portrait of a friendly synthetic presenter talking to camera, soft violet and teal studio light, dark background, shoulders up, room at the bottom"*
- **ugc** — *"Vertical 9:16 selfie-style frame of a person holding a mint-green cosmetic bottle, casual home setting, natural light, authentic UGC look"*
- **anuncio** — *"Vertical 9:16 advertising shot of a mint-green cosmetic bottle floating above a glowing violet-to-coral gradient, dramatic light, lots of negative space"*

## Cómo añadir más huecos

1. Usa `<ImageSlot name="ia-..." alt="..." ratio="4/5">` (`src/components/ui/ImageSlot.astro`)
   y pon dentro, como contenido, la versión en CSS de reserva.
2. Añade una fila a la tabla de arriba.
