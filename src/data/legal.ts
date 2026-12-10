/**
 * Datos de los textos legales (/politica-de-privacidad y /terminos-y-condiciones).
 * El resto de datos de contacto salen de `CONTACT` en site.ts.
 */
export const LEGAL = {
  /** Fecha de la última revisión de ambos textos. Cámbiala cuando toques cualquiera de los dos. */
  updated: new Date('2026-12-10'),

  /**
   * Identificación del titular (art. 10 de la LSSI-CE).
   * Los campos vacíos NO se pintan: rellénalos con los datos fiscales reales y aparecerán solos.
   */
  holder: {
    name: 'Somos Connection',
    /** TODO: razón social completa si es distinta (S.L., S.A., autónomo…) */
    legalName: '',
    /** TODO: NIF / CIF */
    taxId: '',
    /** TODO: datos de inscripción en el Registro Mercantil, si procede */
    registry: '',
  },
} as const;
