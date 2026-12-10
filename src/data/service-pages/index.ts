import type { ServicePage } from './types';
import type { Lang } from '@/i18n';
import { SERVICE_PAGES_EN } from './en';
import { redesSociales } from './redes-sociales';
import { paginasWeb } from './paginas-web';
import { marcaYBranding } from './marca-y-branding';
import { inteligenciaArtificial } from './inteligencia-artificial';
import { accesibilidad } from './accesibilidad';

export type * from './types';

/**
 * Contenido largo de cada página de servicio, indexado por el slug de
 * `services.ts`. Los servicios que todavía no están aquí caen en ComingSoon,
 * así que maquetar el siguiente es añadir su archivo y su entrada.
 */
export const SERVICE_PAGES: Record<string, ServicePage> = {
  'redes-sociales': redesSociales,
  'paginas-web': paginasWeb,
  'marca-y-branding': marcaYBranding,
  'inteligencia-artificial': inteligenciaArtificial,
  accesibilidad,
};

/** Contenido de la página de servicio en el idioma pedido (las versiones inglesas viven en `./en/`) */
export const getServicePage = (slug: string, lang: Lang = 'es'): ServicePage | undefined =>
  lang === 'en' ? (SERVICE_PAGES_EN[slug] ?? SERVICE_PAGES[slug]) : SERVICE_PAGES[slug];
