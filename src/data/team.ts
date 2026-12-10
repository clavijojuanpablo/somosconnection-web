import type { Lang } from '@/i18n';
import monica from '@assets/images/equipo/monica.webp';
import isabel from '@assets/images/equipo/isabel.webp';
import alejandro from '@assets/images/equipo/alejandro.webp';
import mariaAlejandra from '@assets/images/equipo/maria-alejandra.webp';

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /**
   * Retrato normalizado (640x600, fondo recortado, encuadre y tamaño de cabeza
   * igualados entre todos). `null` mientras no haya foto: la tarjeta pinta el
   * monograma en su lugar.
   */
  photo: ImageMetadata | null;
  /** Perfil de LinkedIn. Vacío = no se pinta el icono. */
  linkedin?: string;
}

/**
 * El equipo que se muestra en /nosotros. El orden manda en la rejilla:
 * con un número impar de miembros, el último se centra solo.
 */
export const TEAM: TeamMember[] = [
  {
    name: 'Mónica',
    role: 'CEO',
    bio: 'Lidera la visión de SOMOS y guía cada proyecto.',
    photo: monica,
    linkedin: '', // TODO: perfil de LinkedIn
  },
  {
    name: 'Isabel',
    role: 'Directora de Ventas',
    bio: 'Conecta con clientes y transforma ideas en nuevas oportunidades.',
    photo: isabel,
    linkedin: '', // TODO: perfil de LinkedIn
  },
  {
    name: 'Alejandro',
    role: 'Inteligencia Artificial',
    bio: 'Crea soluciones con IA y contenido visual innovador.',
    photo: alejandro,
    linkedin: '', // TODO: perfil de LinkedIn
  },
  {
    name: 'María Alejandra',
    role: 'Diseñadora y Marca',
    bio: 'Crea estrategias y contenido para impulsar marcas.',
    photo: mariaAlejandra,
    linkedin: '', // TODO: perfil de LinkedIn
  },
  {
    name: 'Juan Pablo',
    role: 'Desarrollo Web',
    bio: 'Desarrollo de aplicaciones y páginas web a la medida.',
    photo: null, // TODO: falta el retrato; al recibirlo pásalo por scripts/normalizar-retratos.mjs
    linkedin: '', // TODO: perfil de LinkedIn
  },
];

/** Cargo y frase de cada persona en inglés, en el mismo orden que TEAM */
const TEXT_EN: Pick<TeamMember, 'role' | 'bio'>[] = [
  { role: 'CEO', bio: 'Leads the SOMOS vision and guides every project.' },
  { role: 'Head of Sales', bio: 'Connects with clients and turns ideas into new opportunities.' },
  { role: 'Artificial Intelligence', bio: 'Builds AI solutions and innovative visual content.' },
  { role: 'Designer and Brand', bio: 'Creates strategies and content to boost brands.' },
  { role: 'Web Development', bio: 'Builds custom web applications and websites.' },
];

export const getTeam = (lang: Lang): TeamMember[] =>
  lang === 'en' ? TEAM.map((member, index) => ({ ...member, ...TEXT_EN[index] })) : TEAM;
