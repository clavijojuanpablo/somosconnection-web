/**
 * Set de iconos inline (sin librerías externas ni requests extra).
 * `stroke` = icono de línea sobre viewBox 24; `fill` = logotipo sólido.
 * Añade nuevos iconos aquí y quedan tipados automáticamente en <Icon />.
 */
type IconDef = { body: string; mode: 'stroke' | 'fill' };

export const ICONS = {
  /* ---------- Servicios ---------- */
  social: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="3.6" r="1.6"/><circle cx="12" cy="20.4" r="1.6"/><circle cx="4.4" cy="7.5" r="1.6"/><circle cx="19.6" cy="7.5" r="1.6"/><circle cx="4.4" cy="16.5" r="1.6"/><circle cx="19.6" cy="16.5" r="1.6"/><path d="M12 5.2v3.6M12 15.2v3.6M5.9 8.4l3.3 1.9M14.8 13.7l3.3 1.9M5.9 15.6l3.3-1.9M14.8 10.3l3.3-1.9"/>`,
  },
  web: {
    mode: 'stroke',
    body: `<rect x="2.5" y="3.5" width="19" height="14" rx="2"/><path d="M2.5 7.5h19M9 20.5h6M12 17.5v3"/><path d="M6.8 12.4V10a.6.6 0 0 1 .9-.5l3.4 2.1a.6.6 0 0 1 0 1l-3.4 2.1a.6.6 0 0 1-.9-.5z"/><path d="M14.6 11.2c.9.5.9 1.8 0 2.3M16.4 9.6c1.9 1.2 1.9 4 0 5.2"/>`,
  },
  accessibility: {
    mode: 'stroke',
    body: `<circle cx="12" cy="4.6" r="2.1"/><path d="M4.5 9.2c2.4.9 4.9 1.4 7.5 1.4s5.1-.5 7.5-1.4"/><path d="M12 10.6v4.2M12 14.8l-2.6 5.6M12 14.8l2.6 5.6"/><path d="M2.6 13.4a9.4 9.4 0 0 0 .6 6.2M21.4 13.4a9.4 9.4 0 0 1-.6 6.2"/>`,
  },
  branding: {
    mode: 'stroke',
    body: `<rect x="3" y="3.5" width="13" height="9.5" rx="1.6"/><path d="M3 6.6h13M5.6 9h4.2M5.6 11h2.6"/><path d="M12.4 8.2 15 9.7l-2.6 1.5z"/><path d="M14.6 20.2V15a1 1 0 0 1 1.5-.87l4.6 2.6a1 1 0 0 1 0 1.74l-4.6 2.6a1 1 0 0 1-1.5-.87z"/><path d="M11.6 16.4h1.4M11.6 19h1.4"/>`,
  },
  ai: {
    mode: 'stroke',
    body: `<path d="M3.6 12s3-4.6 8.4-4.6S20.4 12 20.4 12s-3 4.6-8.4 4.6S3.6 12 3.6 12z"/><circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="3.2" r="1.3"/><circle cx="12" cy="20.8" r="1.3"/><circle cx="3.4" cy="6.6" r="1.3"/><circle cx="20.6" cy="6.6" r="1.3"/><circle cx="3.4" cy="17.4" r="1.3"/><circle cx="20.6" cy="17.4" r="1.3"/><path d="M12 4.5v2.6M12 16.9v2.6M4.6 7.4l2.4 1.6M17 15l2.4 1.6M4.6 16.6l2.4-1.6M17 9l2.4-1.6"/>`,
  },

  /* ---------- Estadísticas ---------- */
  award: {
    mode: 'stroke',
    body: `<circle cx="12" cy="9" r="5.4"/><circle cx="12" cy="9" r="2.2"/><path d="M8.2 13.6 6.4 21l5.6-2.6L17.6 21l-1.8-7.4"/>`,
  },
  clients: {
    mode: 'stroke',
    body: `<circle cx="5.4" cy="7" r="2.4"/><circle cx="5.4" cy="17" r="2.4"/><rect x="10.6" y="4.4" width="10.8" height="5.2" rx="1.2"/><rect x="10.6" y="14.4" width="10.8" height="5.2" rx="1.2"/><path d="M13 6.6h5.8M13 8h3.4M13 16.6h5.8M13 18h3.4"/>`,
  },
  projects: {
    mode: 'stroke',
    body: `<rect x="3.2" y="4.4" width="17.6" height="15.2" rx="2"/><path d="M3.2 9.2h17.6M7.4 2.8v3.2M16.6 2.8v3.2M7 12.6h7M7 15.8h4.4"/>`,
  },
  team: {
    mode: 'stroke',
    body: `<circle cx="9" cy="8.2" r="3.2"/><path d="M3 19.4a6 6 0 0 1 12 0"/><circle cx="17.4" cy="9.4" r="2.4"/><path d="M15 19.4a4.6 4.6 0 0 1 6.6-4.1"/>`,
  },

  /* ---------- Contacto ---------- */
  location: {
    mode: 'stroke',
    body: `<path d="M12 21.5s7-6.1 7-11.1a7 7 0 1 0-14 0c0 5 7 11.1 7 11.1z"/><circle cx="12" cy="10.2" r="2.6"/>`,
  },
  phone: {
    mode: 'stroke',
    body: `<rect x="6.4" y="2.4" width="11.2" height="19.2" rx="2.4"/><path d="M10.4 5.4h3.2M12 18.4h.01"/>`,
  },
  mail: {
    mode: 'stroke',
    body: `<rect x="2.6" y="4.8" width="18.8" height="14.4" rx="2"/><path d="m3.6 6.6 8.4 6.4 8.4-6.4"/>`,
  },
  phoneCall: {
    mode: 'fill',
    body: `<path d="M6.6 3.2a1.6 1.6 0 0 1 2.2.5l1.4 2.3a1.6 1.6 0 0 1-.3 2l-1 .9a11 11 0 0 0 4.2 4.2l.9-1a1.6 1.6 0 0 1 2-.3l2.3 1.4a1.6 1.6 0 0 1 .5 2.2l-1 1.6a2.4 2.4 0 0 1-2.7 1A17 17 0 0 1 4 7.9a2.4 2.4 0 0 1 1-2.7z"/>`,
  },

  /* ---------- Interfaz ---------- */
  play: {
    mode: 'fill',
    body: `<path d="M8.6 5.3a1 1 0 0 1 1.5-.87l9 6.06a1 1 0 0 1 0 1.66l-9 6.06a1 1 0 0 1-1.5-.87z"/>`,
  },
  arrowRight: { mode: 'stroke', body: `<path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5"/>` },
  arrowLeft: { mode: 'stroke', body: `<path d="M19.5 12h-15M11 5.5 4.5 12 11 18.5"/>` },
  chevronRight: { mode: 'stroke', body: `<path d="m9 4.5 7.5 7.5L9 19.5"/>` },
  chevronLeft: { mode: 'stroke', body: `<path d="M15 4.5 7.5 12 15 19.5"/>` },
  close: { mode: 'stroke', body: `<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>` },
  menu: { mode: 'stroke', body: `<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>` },
  expand: {
    mode: 'stroke',
    body: `<path d="M9 3.5H3.5V9M15 3.5h5.5V9M9 20.5H3.5V15M15 20.5h5.5V15"/>`,
  },
  quote: {
    mode: 'stroke',
    body: `<path d="M4.5 15.5c0-4.4 1.6-7.4 4.8-9v3.2c-1.3 1-2 2.3-2.1 3.9h2.4v6.4H4.5z"/><path d="M13.8 15.5c0-4.4 1.6-7.4 4.8-9v3.2c-1.3 1-2 2.3-2.1 3.9h2.4v6.4h-5.1z"/>`,
  },
  star: {
    mode: 'fill',
    body: `<path d="m12 2.8 2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.7l-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95z"/>`,
  },
  check: { mode: 'stroke', body: `<path d="m4.5 12.5 5 5 10-11"/>` },

  /* ---------- Páginas de servicio ---------- */
  target: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.1"/><path d="M12 1.6v2M12 20.4v2M1.6 12h2M20.4 12h2"/>`,
  },
  video: {
    mode: 'stroke',
    body: `<rect x="2.6" y="5.6" width="12.8" height="12.8" rx="2.4"/><path d="m15.4 10.7 4.4-2.9a.7.7 0 0 1 1.1.6v7.2a.7.7 0 0 1-1.1.6l-4.4-2.9z"/>`,
  },
  chat: {
    mode: 'stroke',
    body: `<path d="M20.4 12.1c0 3.9-3.8 7-8.4 7a9.9 9.9 0 0 1-2.9-.42L4.2 20.4l1.3-3.5a6.7 6.7 0 0 1-1.9-4.8c0-3.9 3.8-7 8.4-7s8.4 3.1 8.4 7z"/><path d="M8.6 12h.01M12 12h.01M15.4 12h.01"/>`,
  },
  chart: {
    mode: 'stroke',
    body: `<path d="M3.6 20.4h16.8"/><rect x="5" y="11.6" width="3.4" height="6.4" rx="1"/><rect x="10.3" y="7.6" width="3.4" height="10.4" rx="1"/><rect x="15.6" y="3.8" width="3.4" height="14.2" rx="1"/>`,
  },
  search: {
    mode: 'stroke',
    body: `<circle cx="10.7" cy="10.7" r="6.7"/><path d="m15.5 15.5 4.6 4.6"/>`,
  },
  calendar: {
    mode: 'stroke',
    body: `<rect x="3.4" y="5" width="17.2" height="15.4" rx="2"/><path d="M3.4 9.8h17.2M8 3v3.4M16 3v3.4"/><path d="M7.4 13.2h2.2M11.9 13.2h2.2M16.4 13.2h.01M7.4 16.8h2.2M11.9 16.8h2.2"/>`,
  },
  send: {
    mode: 'stroke',
    body: `<path d="M21 3 10.4 13.6M21 3l-6.8 18-3.8-7.4L3 9.8z"/>`,
  },
  shield: {
    mode: 'stroke',
    body: `<path d="M12 21.4s7.2-3.5 7.2-9.3V5.8L12 3 4.8 5.8v6.3c0 5.8 7.2 9.3 7.2 9.3z"/><path d="m9.2 11.9 2 2.1 3.6-4"/>`,
  },
  sparkles: {
    mode: 'stroke',
    body: `<path d="m10.4 3 1.8 4.7 4.7 1.8-4.7 1.8-1.8 4.7-1.8-4.7L3.9 9.5l4.7-1.8z"/><path d="m17.6 14.2.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z"/>`,
  },
  clock: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="8.6"/><path d="M12 6.9V12l3.3 2"/>`,
  },
  trendingUp: {
    mode: 'stroke',
    body: `<path d="M3.4 17.4 9.4 11l3.4 3.4 7.8-7.8"/><path d="M15.2 6.6h5.4V12"/>`,
  },
  pin: {
    mode: 'stroke',
    body: `<path d="M8.6 2.8h6.8"/><path d="M10 2.8v6.6l-3 2.6v2.2h10v-2.2l-3-2.6V2.8"/><path d="M12 14.2v7"/>`,
  },
  document: {
    mode: 'stroke',
    body: `<path d="M6 2.8h7.4L19 8.4v12.8H6z"/><path d="M13.2 3v5.6H19"/><path d="M9 13h7M9 16.4h4.6"/>`,
  },
  repeat: {
    mode: 'stroke',
    body: `<path d="M4 9.4a5 5 0 0 1 5-5h9"/><path d="m15 1.6 3.4 2.8L15 7.2"/><path d="M20 14.6a5 5 0 0 1-5 5H6"/><path d="m9 22.4-3.4-2.8L9 16.8"/>`,
  },
  heart: {
    mode: 'fill',
    body: `<path d="M12 20.6 4.3 13.3a4.7 4.7 0 0 1 6.6-6.7l1.1 1 1.1-1a4.7 4.7 0 0 1 6.6 6.7z"/>`,
  },

  /* ---------- Redes sociales ---------- */
  tiktok: {
    mode: 'fill',
    body: `<path d="M16.68 2h-3.15v13.9a2.62 2.62 0 1 1-2.62-2.62c.28 0 .54.05.79.13v-3.2a6.1 6.1 0 0 0-.79-.06 5.83 5.83 0 1 0 5.83 5.83V8.9a7.2 7.2 0 0 0 4.22 1.36V7.08a4.2 4.2 0 0 1-4.28-4.16z"/>`,
  },
  facebook: {
    mode: 'fill',
    body: `<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z"/>`,
  },
  linkedin: {
    mode: 'fill',
    body: `<path d="M20.45 2H3.55A1.54 1.54 0 0 0 2 3.52v16.96A1.54 1.54 0 0 0 3.55 22h16.9A1.54 1.54 0 0 0 22 20.48V3.52A1.54 1.54 0 0 0 20.45 2zM8.34 18.7H5.4V9.53h2.94zM6.87 8.25a1.7 1.7 0 1 1 0-3.41 1.7 1.7 0 0 1 0 3.41zM18.7 18.7h-2.93v-4.46c0-1.06-.02-2.43-1.49-2.43-1.48 0-1.71 1.16-1.71 2.35v4.54H9.65V9.53h2.81v1.25h.04a3.08 3.08 0 0 1 2.77-1.52c2.97 0 3.52 1.95 3.52 4.5z"/>`,
  },
  instagram: {
    mode: 'fill',
    body: `<path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9s.68.82.9 1.38c.16.42.36 1.06.41 2.23.06 1.27.07 1.64.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38s-.82.68-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38s.82-.68 1.38-.9c.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.98c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.18.4-.55.22-.94.47-1.35.88s-.66.8-.88 1.35c-.16.42-.35 1.04-.4 2.18-.06 1.24-.07 1.6-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.18.22.55.47.94.88 1.35s.8.66 1.35.88c.42.16 1.04.35 2.18.4 1.24.06 1.6.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.18-.4.55-.22.94-.47 1.35-.88s.66-.8.88-1.35c.16-.42.35-1.04.4-2.18.06-1.24.07-1.6.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.18a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.42-.16-1.04-.35-2.18-.4-1.24-.06-1.6-.07-4.74-.07zm0 3.37a5.49 5.49 0 1 1 0 10.98 5.49 5.49 0 0 1 0-10.98zm0 9.05a3.56 3.56 0 1 0 0-7.12 3.56 3.56 0 0 0 0 7.12zm6.99-9.27a1.28 1.28 0 1 1-2.56 0 1.28 1.28 0 0 1 2.56 0z"/>`,
  },
  youtube: {
    mode: 'fill',
    body: `<path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.51 2.51 0 0 0-1.77 1.77A26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15.02V8.98L15.2 12z"/>`,
  },
  whatsapp: {
    mode: 'fill',
    body: `<path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96s-.47-.15-.67.15-.77.96-.94 1.16-.35.22-.64.07a8.1 8.1 0 0 1-2.39-1.47 9 9 0 0 1-1.65-2.06c-.17-.3-.02-.46.13-.6s.3-.35.44-.52a2 2 0 0 0 .3-.5.55.55 0 0 0-.03-.52c-.07-.15-.67-1.61-.92-2.2s-.48-.51-.67-.52h-.57a1.1 1.1 0 0 0-.79.37 3.33 3.33 0 0 0-1.04 2.48 5.79 5.79 0 0 0 1.22 3.07 13.25 13.25 0 0 0 5.07 4.48c.71.3 1.26.49 1.69.63a4.06 4.06 0 0 0 1.87.12 3.06 3.06 0 0 0 2-1.41 2.48 2.48 0 0 0 .17-1.41c-.07-.13-.27-.2-.56-.34zM12.04 21.5h-.01a9.5 9.5 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.42 9.42 0 0 1-1.44-5.03 9.47 9.47 0 1 1 9.47 9.46zM12.04 2a11.42 11.42 0 0 0-9.9 17.13L1 23.5l4.47-1.17A11.42 11.42 0 1 0 12.04 2z"/>`,
  },
  /* ---------- Web ---------- */
  cart: {
    mode: 'stroke',
    body: `<circle cx="9.6" cy="19.8" r="1.5"/><circle cx="17.6" cy="19.8" r="1.5"/><path d="M2.5 3.6h2.7l2.5 11.3a1.7 1.7 0 0 0 1.7 1.3h8.4a1.7 1.7 0 0 0 1.6-1.3L20.8 7.6H6.1"/>`,
  },
  code: {
    mode: 'stroke',
    body: `<path d="M8.6 7.8 4 12l4.6 4.2M15.4 7.8 20 12l-4.6 4.2M13.7 4.4l-3.4 15.2"/>`,
  },
  /* ---------- Accesibilidad (widget) ---------- */
  a11y: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="9.6"/><circle cx="12" cy="7.3" r="1.5" fill="currentColor" stroke="none"/><path d="M6.6 10.4c1.7.5 3.4.8 5.4.8s3.7-.3 5.4-.8M12 11.4v3.2M12 14.6l-2.2 4M12 14.6l2.2 4"/>`,
  },
  textSize: {
    mode: 'stroke',
    body: `<path d="M2.8 19 8.2 5l5.4 14M4.6 14.6h7.2"/><path d="M15.6 19l3.2-7.4 3.2 7.4M16.8 16.6h4"/>`,
  },
  typeface: {
    mode: 'stroke',
    body: `<path d="M3 19 8 6l5 13M4.8 14.4h6.4"/><path d="M15.2 19v-6a3.2 3.2 0 0 1 5.6-2M15.2 15.6c0-1.6 2-2.4 5.6-2.4"/>`,
  },
  letterSpacing: {
    mode: 'stroke',
    body: `<path d="M3.4 5v14M20.6 5v14M8.6 16 12 7l3.4 9M9.8 13.4h4.4"/>`,
  },
  lineHeight: {
    mode: 'stroke',
    body: `<path d="M10 6h10.4M10 12h10.4M10 18h10.4M5 7.6v8.8M3.2 9.4 5 7.6l1.8 1.8M3.2 14.6 5 16.4l1.8-1.8"/>`,
  },
  contrast: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="8.8"/><path d="M12 3.2a8.8 8.8 0 0 1 0 17.6z" fill="currentColor"/>`,
  },
  grayscale: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="8.8"/><path d="M6.4 15.6 15.6 6.4M5.6 11.4l5.8-5.8M12.6 18.4l5.8-5.8"/>`,
  },
  invert: {
    mode: 'stroke',
    body: `<path d="M12 3.4c3.6 4.2 6.6 7.2 6.6 10.8a6.6 6.6 0 0 1-13.2 0c0-3.6 3-6.6 6.6-10.8z"/><path d="M12 3.4v17.4" /><path d="M12 8v12.6a6.6 6.6 0 0 0 6.6-6.4C18.6 11 15.6 8.2 12 3.4z" fill="currentColor" stroke="none"/>`,
  },
  link: {
    mode: 'stroke',
    body: `<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.1 1.1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.1-1.1"/>`,
  },
  heading: {
    mode: 'stroke',
    body: `<path d="M5 5v14M19 5v14M5 12h14"/>`,
  },
  focus: {
    mode: 'stroke',
    body: `<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="3.4" stroke-dasharray="3.4 2.6"/><rect x="8.6" y="8.6" width="6.8" height="6.8" rx="1.6"/>`,
  },
  cursor: {
    mode: 'stroke',
    body: `<path d="M5.4 3.4 19 9.6l-6.2 2.2-2.2 6.4z"/><path d="m13.4 13.4 5 5"/>`,
  },
  ruler: {
    mode: 'stroke',
    body: `<path d="M3.4 7h17.2M3.4 17h17.2"/><rect x="3.4" y="10.2" width="17.2" height="3.6" rx="1.2"/>`,
  },
  pause: {
    mode: 'stroke',
    body: `<rect x="6.4" y="4.6" width="3.8" height="14.8" rx="1.2"/><rect x="13.8" y="4.6" width="3.8" height="14.8" rx="1.2"/>`,
  },
  imageOff: {
    mode: 'stroke',
    body: `<rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.2"/><path d="m3.4 16.6 4.8-4.8 3.2 3.2M14.2 12.4l6.4 6M4.2 4.2l15.6 15.6"/>`,
  },
  speaker: {
    mode: 'stroke',
    body: `<path d="M3.8 9.6v4.8h3.8l5.4 4.4V5.2L7.6 9.6z"/><path d="M16.4 8.6a5 5 0 0 1 0 6.8M18.8 6.2a8.4 8.4 0 0 1 0 11.6"/>`,
  },
  eye: {
    mode: 'stroke',
    body: `<path d="M2.6 12S6 5.6 12 5.6 21.4 12 21.4 12 18 18.4 12 18.4 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>`,
  },
  keyboard: {
    mode: 'stroke',
    body: `<rect x="2.6" y="6.4" width="18.8" height="11.2" rx="2.2"/><path d="M6.4 10.4h.01M10 10.4h.01M13.6 10.4h.01M17.4 10.4h.01M7.4 14h9.2"/>`,
  },
  reset: {
    mode: 'stroke',
    body: `<path d="M4.2 12a7.8 7.8 0 1 0 2.5-5.7L4.2 8.6"/><path d="M4.2 4.2v4.4h4.4"/>`,
  },
  minus: { mode: 'stroke', body: `<path d="M5.4 12h13.2"/>` },
  plus: { mode: 'stroke', body: `<path d="M5.4 12h13.2M12 5.4v13.2"/>` },
  moon: {
    mode: 'stroke',
    body: `<path d="M20.2 14.4A8.6 8.6 0 0 1 9.6 3.8a8.6 8.6 0 1 0 10.6 10.6z"/>`,
  },
  pencil: {
    mode: 'stroke',
    body: `<path d="M4 20.2l.9-4.3L16.5 4.3a1.9 1.9 0 0 1 2.7 0l.5.5a1.9 1.9 0 0 1 0 2.7L8.1 19.1z"/><path d="M14.6 6.2l3.2 3.2"/>`,
  },
  lock: {
    mode: 'stroke',
    body: `<rect x="4.4" y="10" width="15.2" height="10.4" rx="2.2"/><path d="M7.9 10V7.2a4.1 4.1 0 0 1 8.2 0V10"/><path d="M12 14v2.6"/>`,
  },
  globe: {
    mode: 'stroke',
    body: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z"/>`,
  },
} as const satisfies Record<string, IconDef>;

export type IconName = keyof typeof ICONS;
