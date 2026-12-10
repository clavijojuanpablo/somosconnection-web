import type { ServicePage } from '../types';
import { redesSocialesEn } from './redes-sociales';
import { paginasWebEn } from './paginas-web';
import { marcaYBrandingEn } from './marca-y-branding';
import { inteligenciaArtificialEn } from './inteligencia-artificial';
import { accesibilidadEn } from './accesibilidad';

/**
 * Páginas de servicio en inglés, indexadas por el slug ESPAÑOL (el id interno; la URL inglesa la da
 * `localize`). Mismo contrato que las españolas (`../types.ts`). Un servicio sin versión inglesa cae en
 * la española. Si cambias una cifra o un dato en la versión española, cámbialo también aquí.
 */
export const SERVICE_PAGES_EN: Record<string, ServicePage> = {
  'redes-sociales': redesSocialesEn,
  'paginas-web': paginasWebEn,
  'marca-y-branding': marcaYBrandingEn,
  'inteligencia-artificial': inteligenciaArtificialEn,
  accesibilidad: accesibilidadEn,
};
