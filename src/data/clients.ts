import blacksoil from '@assets/images/clientes/blacksoil.webp';
import estadoNatural from '@assets/images/clientes/estado-natural.webp';
import futurus from '@assets/images/clientes/futurus.webp';
import jamon from '@assets/images/clientes/jamon.webp';
import juntamas from '@assets/images/clientes/juntamas.webp';
import lisman from '@assets/images/clientes/lisman.webp';
import matriz from '@assets/images/clientes/matriz.webp';
import spl from '@assets/images/clientes/spl.webp';
import superiorTrading from '@assets/images/clientes/superior-trading.webp';

export interface Client {
  name: string;
  logo: ImageMetadata;
  /** Web del cliente. Vacío = el logo no enlaza a ninguna parte. */
  href?: string;
}

/**
 * Marcas que se muestran en la franja de /nosotros.
 * Los logos vienen normalizados a lienzos de 400x170 con el mismo peso óptico
 * (área equivalente), así que se pintan todos en la misma caja sin ajustes sueltos.
 */
export const CLIENTS: Client[] = [
  { name: 'Matriz Solidaria', logo: matriz },
  { name: 'Blacksoil Siembra Líquida', logo: blacksoil },
  { name: 'Un Estado Natural', logo: estadoNatural },
  { name: 'Futurus Network', logo: futurus },
  { name: 'Juntamás', logo: juntamas },
  { name: 'Lisman', logo: lisman },
  { name: 'Superior Trading', logo: superiorTrading },
  { name: 'SPL', logo: spl },
  { name: 'Jamón', logo: jamon }, // TODO: confirmar el nombre real de la marca
];
