import type { IconName } from '@components/ui/icons';
import type { Lang } from '@/i18n';

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: IconName;
}

export const STATS: Stat[] = [
  { value: 7, suffix: '+', label: 'Años de Experiencia', icon: 'award' },
  { value: 35, suffix: '+', label: 'Clientes Felices', icon: 'clients' },
  { value: 78, suffix: '+', label: 'Proyectos Terminados', icon: 'projects' },
  { value: 14, suffix: '+', label: 'Miembros de equipo', icon: 'team' },
];

const LABELS_EN = ['Years of Experience', 'Happy Clients', 'Completed Projects', 'Team Members'];

export const getStats = (lang: Lang): Stat[] =>
  lang === 'en' ? STATS.map((stat, index) => ({ ...stat, label: LABELS_EN[index] })) : STATS;
