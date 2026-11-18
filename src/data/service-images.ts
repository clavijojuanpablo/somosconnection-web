import type { ImageMetadata } from 'astro';

/**
 * Imágenes reservadas de las páginas de servicio, en
 * `src/assets/images/<servicio>/` (`web/`, `branding/`, `ia/`).
 *
 * Se buscan por nombre (sin extensión) para que la página se pueda publicar
 * antes de que lleguen: si el archivo no existe, el componente que lo pide
 * pinta su versión en CSS. Al soltar el archivo con el nombre correcto, entra
 * solo (y pasa por el optimizador de Astro). Los nombres son únicos entre
 * carpetas (prefijo `web-`, `branding-`, `ia-`) y cada carpeta trae un LEEME.md con
 * el nombre, la medida y un prompt sugerido de cada hueco.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/{web,branding,ia}/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);

export const getServiceImage = (name: string): ImageMetadata | undefined => {
  const hit = Object.entries(files).find(
    ([path]) => path.split('/').pop()?.replace(/\.[^.]+$/, '') === name
  );

  return hit?.[1].default;
};
