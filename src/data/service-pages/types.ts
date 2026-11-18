import type { IconName } from '@components/ui/icons';

/**
 * Contrato de una página de servicio.
 *
 * Cada bloque es opcional salvo el hero y el CTA final: un servicio arma su
 * página eligiendo qué secciones necesita y en qué orden se pintan lo decide
 * `servicios/[slug].astro`. Los componentes de `src/components/service` son
 * genéricos y solo leen de aquí, así que maquetar el siguiente servicio es
 * escribir un archivo de datos, no un componente nuevo.
 */

export interface ServiceLink {
  label: string;
  href: string;
  /** Abre en pestaña nueva (WhatsApp, perfiles externos…) */
  external?: boolean;
}

/** Encabezado común a todas las secciones (mismo patrón que SectionHeading) */
export interface SectionCopy {
  eyebrow: string;
  title: string;
  /** Segunda mitad del título, en verde */
  highlight?: string;
  description?: string;
}

export interface ServiceMetric {
  value: string;
  label: string;
  /** Letra pequeña que acota el dato para que no suene a humo */
  note?: string;
}

export interface ServiceHeroData {
  eyebrow: string;
  title: string;
  highlight: string;
  lead: string;
  /** Micro-promesas que quitan fricción antes del primer clic */
  assurances: string[];
  metrics: ServiceMetric[];
  primary: ServiceLink;
  secondary?: ServiceLink;
  /** Ilustración del hero. Sin valor, el hero queda a una columna. */
  visual?: 'social-phone' | 'browser' | 'brand-board' | 'ai-core' | 'a11y-widget';
}

/* ==========================================================================
   Cuerpo propio de Páginas Web
   Este servicio no usa diagnóstico / entregables / proceso genéricos: cada
   bloque tiene su componente en `src/components/web`. Comparte con el resto
   solo el hero, el portafolio, la FAQ y la oferta.
   ========================================================================== */

/** Una fila de la comparativa: lo mismo, antes y después */
export interface BeforeAfterRow {
  topic: string;
  before: string;
  after: string;
}

/** Interruptor «tu web hoy / con nosotros» sobre un mismo navegador */
export interface BeforeAfterData extends SectionCopy {
  beforeLabel: string;
  afterLabel: string;
  /** Invitación a tocar el interruptor */
  hint: string;
  rows: BeforeAfterRow[];
  cta?: ServiceLink;
}

/** Notificación de ejemplo de la banda 24/7 */
export interface AlwaysOnEvent {
  time: string;
  icon: IconName;
  title: string;
  detail: string;
}

export interface AlwaysOnData extends SectionCopy {
  /** Hora del reloj que abre la banda ("03:14") */
  clock: string;
  events: AlwaysOnEvent[];
  /** Aclara que las notificaciones son ilustrativas */
  note: string;
  /**
   * Nombre (sin extensión) del fondo en `src/assets/images/web/`. Sin archivo,
   * la banda pinta un cielo nocturno en CSS.
   */
  image: string;
}

/** Cada id tiene su mosaico animado en `components/web/tiles` */
export type WebFeatureId =
  | 'design'
  | 'speed'
  | 'responsive'
  | 'seo'
  | 'panel'
  | 'hosting'
  | 'integrations'
  | 'support';

export interface WebFeature {
  id: WebFeatureId;
  title: string;
  text: string;
}

export interface WebFeaturesData extends SectionCopy {
  items: WebFeature[];
  footnote?: string;
}

/** Cada id tiene su pantalla dentro de la ventana de `BuildTabs` */
export type BuildStageId = 'diagnostico' | 'diseno' | 'desarrollo' | 'lanzamiento';

export interface BuildStage {
  id: BuildStageId;
  timing: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface BuildData extends SectionCopy {
  hint: string;
  stages: BuildStage[];
  /** Línea final: el soporte que sigue al lanzamiento */
  after: { title: string; text: string };
}

export interface WebBodyData {
  beforeAfter: BeforeAfterData;
  alwaysOn: AlwaysOnData;
  features: WebFeaturesData;
  build: BuildData;
}

/* ==========================================================================
   Cuerpo propio de Marca y Branding
   Como Páginas Web, no usa los bloques genéricos: sus componentes viven en
   `src/components/branding`. Comparte hero, portafolio, FAQ y oferta.
   ========================================================================== */

export interface IcebergLayer {
  title: string;
  text: string;
}

/** «El logo es la punta»: lo que se ve sobre el agua y lo que se siente debajo */
export interface IcebergData extends SectionCopy {
  seen: { label: string; items: string[] };
  felt: { label: string; layers: IcebergLayer[] };
}

/**
 * Una «personalidad» del laboratorio de marca viva. Los valores se vuelcan como
 * variables CSS sobre los mockups, así que cambiar de personalidad reajusta
 * toda la marca a la vez.
 */
export interface BrandMood {
  name: string;
  /** Una palabra que la resume ("Serena") */
  trait: string;
  primary: string;
  secondary: string;
  /** Fondo claro (o oscuro) de las piezas de papel */
  paper: string;
  ink: string;
  /** Color del texto sobre `primary` */
  onPrimary: string;
  /** Fondo del lienzo donde se colocan las piezas */
  stage: string;
  /** Radio de esquinas: CSS válido ("0.4rem") */
  radius: string;
  /** Peso de la tipografía de marca (400-800, los que carga el sitio) */
  weight: number;
  /** Rótulos en mayúsculas espaciadas */
  caps: boolean;
}

export interface BrandLabData extends SectionCopy {
  hint: string;
  moods: BrandMood[];
  caption: string;
}

/** Cada id tiene su versión en CSS de reserva dentro de `Workbench.astro` */
export type WorkbenchPieceId =
  | 'logotipos'
  | 'tarjetas'
  | 'brochures'
  | 'portafolios'
  | 'presentaciones'
  | 'sistemas';

export interface WorkbenchPiece {
  id: WorkbenchPieceId;
  title: string;
  text: string;
  /** Nombre (sin extensión) del hueco en `src/assets/images/branding/` */
  image: string;
  /** Descripción de la imagen real, para lectores de pantalla */
  alt: string;
}

export interface WorkbenchData extends SectionCopy {
  pieces: WorkbenchPiece[];
  note?: string;
}

export interface BookPage {
  title: string;
  description: string;
  deliverable: string;
}

/** El proceso como un manual de marca: una página por fase (la ilustración sale del índice) */
export interface BrandBookData extends SectionCopy {
  pages: BookPage[];
}

export interface BrandBodyData {
  iceberg: IcebergData;
  lab: BrandLabData;
  workbench: WorkbenchData;
  book: BrandBookData;
}

/* ==========================================================================
   Cuerpo propio de Inteligencia Artificial
   Tercera página con cuerpo propio: componentes en `src/components/ai`.
   Comparte hero, portafolio, FAQ y oferta.
   ========================================================================== */

export interface AiRaceRow {
  topic: string;
  /** Cómo se hace sin IA */
  slow: string;
  /** Cómo se hace con IA */
  fast: string;
}

/** La carrera: cuatro tareas, dos pistas cada una */
export interface AiRaceData extends SectionCopy {
  slowLabel: string;
  fastLabel: string;
  rows: AiRaceRow[];
  cta?: ServiceLink;
}

/** Cada id tiene su mini-animación y su lado de la red en `Network.astro` */
export type AiServiceId =
  | 'chatbots'
  | 'automatizacion'
  | 'analytics'
  | 'video'
  | 'imagen'
  | 'contenido';

export interface AiService {
  id: AiServiceId;
  kicker: string;
  title: string;
  text: string;
}

export interface AiNetworkData extends SectionCopy {
  /** Rótulo del núcleo central ("Tu negocio") */
  hub: string;
  /** Encabezado de cada lado: quienes atienden y deciden / quienes crean */
  leftLabel: string;
  rightLabel: string;
  services: AiService[];
}

export interface AiChatTopic {
  question: string;
  answer: string;
  /** Botones de respuesta rápida dentro de la respuesta del asistente */
  chips?: string[];
}

export interface AiChatData extends SectionCopy {
  greeting: string;
  /** Rótulo sobre las preguntas */
  prompt: string;
  topics: AiChatTopic[];
  bullets: string[];
  stat: { value: string; label: string };
  /** Aclara que la conversación es de ejemplo */
  note: string;
}

export interface AiScene {
  label: string;
  /** Nombre (sin extensión) del hueco en `src/assets/images/ia/` */
  image: string;
  alt: string;
}

export interface AiReel {
  label: string;
  /** Etiqueta corta sobre el vídeo ("Avatar") */
  tag: string;
  image: string;
  alt: string;
}

/** «Creado con IA»: imagen con cambio de escenario y vídeo vertical, ambos con huecos */
export interface AiStudioData extends SectionCopy {
  image: { title: string; text: string; scenes: AiScene[] };
  video: { title: string; text: string; reels: AiReel[] };
  note: string;
}

export interface AiPipelineStep {
  title: string;
  description: string;
  deliverable: string;
}

export interface AiPipelineData extends SectionCopy {
  steps: AiPipelineStep[];
}

export interface AiBodyData {
  race: AiRaceData;
  network: AiNetworkData;
  chat: AiChatData;
  studio: AiStudioData;
  pipeline: AiPipelineData;
}

/* ==========================================================================
   Cuerpo propio de Accesibilidad
   Cuarta página con cuerpo propio: componentes en `src/components/access`.
   La protagonista es el widget real (`components/a11y`), que vive en todas las
   páginas; esta página lo enseña, lo deja probar y vende el resto del servicio.
   ========================================================================== */

export interface AccessStat {
  value: string;
  label: string;
  /** Letra pequeña que acota el dato */
  note?: string;
}

/** Cuadrícula de 100 webs escaneadas: las que pasan se iluminan en verde */
export interface AccessRealityData extends SectionCopy {
  /** Cuántas de cada 100 webs pasan la prueba básica */
  pass: number;
  waffleLabel: string;
  stats: AccessStat[];
  /** De dónde salen las cifras (o aviso de que están por verificar) */
  source: string;
}

export interface AccessSandboxOption {
  id: 'size' | 'contrast' | 'font' | 'spacing' | 'links' | 'guide';
  label: string;
}

/** «Nuestro widget. Tu ventaja competitiva.»: características, línea de instalación y un banco de pruebas */
export interface AccessLabData extends SectionCopy {
  features: string[];
  install: { title: string; line: string; note: string };
  cta: ServiceLink;
  /** Recuerda cómo abrir el widget real */
  shortcut: string;
  sandbox: {
    hint: string;
    options: AccessSandboxOption[];
    brand: string;
    heading: string;
    text: string;
    link: string;
    button: string;
    legal: string;
  };
}

export interface AccessReaderItem {
  kind: 'logo' | 'link' | 'button' | 'field';
  /** Lo que se ve en pantalla (para el enlace) */
  ui?: string;
  /** Lo que dice un lector de pantalla con la web de hoy */
  before: string;
  /** Lo que dice con la web accesible */
  after: string;
}

/** «Cómo lee tu web un lector de pantalla»: la misma interfaz, dos transcripciones */
export interface AccessReaderData extends SectionCopy {
  beforeLabel: string;
  afterLabel: string;
  items: AccessReaderItem[];
  note: string;
}

export type AccessLayerId = 'auditoria' | 'legal' | 'contenido' | 'monitor';

export interface AccessLayer {
  id: AccessLayerId;
  kicker: string;
  title: string;
  text: string;
  points: string[];
}

export interface AccessLayersData extends SectionCopy {
  layers: AccessLayer[];
}

export interface AccessBodyData {
  reality: AccessRealityData;
  lab: AccessLabData;
  reader: AccessReaderData;
  layers: AccessLayersData;
}

/**
 * Diagnóstico como test de síntomas: el visitante marca los que reconoce y
 * cada marca revela nuestra respuesta. Es la segunda sección de la página, así
 * que su trabajo no es informar sino que el lector se señale a sí mismo y
 * llegue al CTA con el problema ya admitido.
 */
export interface DiagnosisSymptom {
  /** Lo que le pasa, en primera persona y en una línea (máx. ~8 palabras) */
  pain: string;
  /** Lo que aparece al marcarlo: una frase, nunca un párrafo */
  answer: string;
}

export interface DiagnosisData extends SectionCopy {
  symptoms: DiagnosisSymptom[];
  /** Rótulo del marcador ("Tu diagnóstico") */
  scoreTitle: string;
  /** Qué se está contando ("señales marcadas"): vale para 0 y para todas */
  scoreLabel: string;
  /** Texto del marcador mientras no hay nada marcado */
  idle: string;
  /** Lectura del resultado. Se escribe para valer marque una o las seis */
  verdict: string;
  cta?: ServiceLink;
}

/** Tipos de pieza de la parrilla. El color de cada una sale del componente. */
export type ContentKind = 'reel' | 'post' | 'story' | 'report';

export interface CalendarEntry {
  /** Día del mes, 1-28 (la parrilla se dibuja a cuatro semanas exactas) */
  day: number;
  kind: ContentKind;
}

/** Calendario de ejemplo: enseña el entregable en vez de describirlo */
export interface EditorialCalendar {
  title: string;
  note?: string;
  legend: { kind: ContentKind; label: string }[];
  entries: CalendarEntry[];
}

export interface DeliverablePillar {
  icon: IconName;
  title: string;
  summary: string;
  items: string[];
}

export interface DeliverablesData extends SectionCopy {
  calendar?: EditorialCalendar;
  pillars: DeliverablePillar[];
  footnote?: string;
}

export interface PlatformItem {
  name: string;
  icon: IconName;
  /** Color de marca de la plataforma; tiñe icono, borde y resplandor */
  color: string;
  angle: string;
  tags: string[];
}

export interface PlatformsData extends SectionCopy {
  items: PlatformItem[];
}

export interface ProcessStep {
  icon: IconName;
  /** Plazo real: "Días 1-3", "Cada mes"… es lo que quita incertidumbre */
  timing: string;
  /**
   * Días que ocupa la fase dentro del mes (1-30). El diagrama dibuja la barra
   * con esos valores, así que la duración se ve además de leerse.
   * `recurring` marca la fase que no acaba: se pinta a lo ancho y rayada.
   */
  from?: number;
  to?: number;
  recurring?: boolean;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProcessData extends SectionCopy {
  /** Días que abarca el diagrama. Por defecto, 30. */
  span?: number;
  steps: ProcessStep[];
}

/** Portafolio filtrado: `category` es un id de PROJECT_CATEGORIES */
export interface ServicePortfolioData extends SectionCopy {
  category: string;
  cta?: ServiceLink;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData extends SectionCopy {
  items: FaqItem[];
}

/**
 * Muestra del entregable de la oferta: en vez de contar lo que recibes, se
 * enseña. Va rotulado como ejemplo, nunca como un análisis real del visitante.
 */
export interface OfferSample {
  title: string;
  /** Rótulo que deja claro que es una muestra, no un diagnóstico real */
  badge: string;
  subject: string;
  rows: { label: string; score: number; max: number }[];
  verdict: string;
  footer: string;
}

/** Oferta de entrada del final de página (no un "contáctanos" genérico) */
export interface ServiceOfferData extends SectionCopy {
  bullets: string[];
  sample?: OfferSample;
  primary: ServiceLink;
  secondary?: ServiceLink;
  note?: string;
}

export interface ServicePage {
  hero: ServiceHeroData;
  /** Cuerpo propio: sustituye a diagnóstico, entregables, plataformas y proceso */
  web?: WebBodyData;
  /** Ídem para Marca y Branding */
  brand?: BrandBodyData;
  /** Ídem para Inteligencia Artificial */
  ai?: AiBodyData;
  /** Ídem para Accesibilidad */
  access?: AccessBodyData;
  diagnosis?: DiagnosisData;
  deliverables?: DeliverablesData;
  platforms?: PlatformsData;
  process?: ProcessData;
  portfolio?: ServicePortfolioData;
  /** Reels de vídeo (solo IA): se pintan antes del portafolio y de la FAQ */
  reels?: SectionCopy;
  faq?: FaqData;
  offer: ServiceOfferData;
}
