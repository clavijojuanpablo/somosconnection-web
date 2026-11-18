# Imágenes de la página de Marca y Branding

Suelta aquí los archivos con **el nombre exacto** de la tabla. Se detectan solos
(`src/data/service-images.ts`), pasan por el optimizador de Astro y sustituyen a
la versión dibujada en CSS de cada hueco. Formatos admitidos: `.webp`, `.jpg`,
`.png`, `.avif`.

Mientras no exista el archivo, la página se publica igual con cada pieza
dibujada en CSS; en `npm run dev` una etiqueta en la esquina del hueco muestra
el nombre del archivo que falta.

Los seis huecos son los de la **mesa de trabajo** («Cada pieza, con tu
identidad»). Se recortan a la proporción de la tabla (`object-cover`): si tu
imagen sale de otra proporción, se centrará y perderá los bordes, así que deja
aire alrededor del objeto.

| Archivo                        | Pieza                        | Proporción | Medida orientativa |
| ------------------------------ | ---------------------------- | ---------- | ------------------ |
| `branding-logotipos.webp`      | Diseño de logotipos          | 1:1        | 1200×1200          |
| `branding-tarjetas.webp`       | Tarjetas de presentación     | 4:3        | 1200×900           |
| `branding-brochures.webp`      | Brochures y catálogos        | 3:4        | 900×1200           |
| `branding-portafolios.webp`    | Portafolios profesionales    | 4:3        | 1200×900           |
| `branding-presentaciones.webp` | Presentaciones corporativas  | 16:9       | 1600×900           |
| `branding-sistemas.webp`       | Sistemas de marca adaptables | 1:1        | 1200×1200          |

## Recomendaciones de estilo (para que las seis parezcan de la misma sesión)

- Marca **ficticia y neutra**: sin logos ni nombres de clientes reales, sin texto legible.
- Paleta contenida en negro, blanco roto y **verde menta (#4ecfb0)** como único acento; la
  página es oscura y las piezas van sobre una «mesa» oscura.
- Luz suave y lateral, sombra corta, fondo liso oscuro. Sin manos ni personas.
- Vista cenital (flat lay) o 3/4 muy suave; el objeto centrado y con margen.

## Prompts sugeridos (Higgsfield)

Todos empiezan igual para mantener el estilo: *"Premium flat-lay product mockup on a
dark matte surface, soft side lighting, subtle shadow, deep black and mint-green
(#4ecfb0) accent, minimal, generic fictional brand, no legible text, no real logos,
no people"*, y luego:

- **logotipos** — *"...a minimalist abstract logomark on a matt black card, with fine
  geometric construction circles around it, centered, square composition"*
- **tarjetas** — *"...a stack of three business cards with embossed and foil details,
  one rotated, close overhead shot, 4:3"*
- **brochures** — *"...a tri-fold brochure open and a thin catalogue beside it, editorial
  layout with large blank image areas, portrait 3:4"*
- **portafolios** — *"...a professional portfolio book open on a spread of project
  pages, clean grid layout, 4:3"*
- **presentaciones** — *"...a widescreen monitor showing a minimalist corporate slide
  deck with a chart in mint green, seen straight-on, 16:9"*
- **sistemas** — *"...a 2x2 grid of the same abstract logomark in four different colour
  variations and shapes (circle, square, rounded), on a dark surface, square"*

## Cómo añadir más huecos

1. Usa `<ImageSlot name="..." alt="..." ratio="4/3">` (`src/components/ui/ImageSlot.astro`)
   y pon dentro, como contenido, la versión en CSS de reserva.
2. Añade una fila a la tabla de arriba.
