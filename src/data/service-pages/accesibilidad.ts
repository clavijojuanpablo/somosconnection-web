import { CONTACT } from '@data/site';
import type { ServicePage } from './types';

/**
 * Contenido de /servicios/accesibilidad.
 *
 * Hero, las seis opciones del widget, las características del widget, los
 * cuatro servicios y las cuatro cifras salen de la página original
 * (somosconnection.com/accesibilidad). El laboratorio, el lector de pantalla,
 * la FAQ y la oferta son nuestros.
 *
 * La protagonista es el WIDGET REAL: `components/a11y/AccessibilityWidget.astro`,
 * un botón fijo abajo a la izquierda en TODAS las páginas del sitio. Esta página
 * lo enseña (hero animado, laboratorio con una web de muestra), invita a abrirlo
 * (`href: '#a11y-widget'`) y señala el botón al cargar (`data-a11y-nudge`).
 *
 * Como las demás, NO usa diagnóstico / entregables / proceso genéricos: su
 * cuerpo (`access`) tiene componentes propios en `src/components/access`.
 * Comparte hero, portafolio, FAQ y oferta.
 *
 * TODO (cliente): confirmar antes de publicar
 *  - las cifras (95,9 % de webs no accesibles, 5.114 demandas ADA en 2025,
 *    100 $ de retorno por 1 $, 1.300 M de personas con discapacidad) son las de
 *    la web actual, SIN fuente. Hay que citarlas o quitarlas; las de demandas y
 *    dólares son de EE. UU. y la audiencia es española;
 *  - «Cumplimiento verificado», «Protección legal ADA + EAA» y «Protección
 *    contra demandas» son afirmaciones de la original con implicaciones legales:
 *    que las confirme quien presta el servicio;
 *  - «Se instala con una sola línea de código» es de la original, pero el
 *    widget que hemos construido hoy vive en ESTA web: no hay todavía un build
 *    distribuible para instalar en la web de un cliente. La línea de la sección
 *    es ilustrativa y no lleva URL real;
 *  - el widget afirma compatibilidad con lectores de pantalla y WCAG 2.2 AA:
 *    conviene una auditoría externa antes de publicarlo como «verificado»;
 *  - la oferta de auditoría gratuita (48 h) compromete trabajo.
 *
 * PORTAFOLIO: pendiente. Al llegar los proyectos reales, añade aquí un bloque
 * `portfolio` con `category: 'accesibilidad'` y, en el hero, sustituye o añade
 * «Ver proyectos» apuntando a `#portafolio`. Ojo: en `projects.ts` ya hay dos
 * proyectos de relleno con esa categoría (Grupolisman y Fundación Abre).
 */
export const accesibilidad: ServicePage = {
  hero: {
    eyebrow: 'Accesibilidad',
    title: 'Tu web debería funcionar',
    highlight: 'para todos.',
    lead: 'El 95,9 % de las webs no son accesibles. Nosotros hacemos que la tuya sí lo sea: cumplimiento legal, inclusión real y un widget propio que transforma la experiencia de cada usuario.',
    assurances: [
      'Auditoría contra WCAG 2.2 AA',
      'Widget propio, funcionando en esta misma web',
      'Compatible con lectores de pantalla y teclado',
    ],
    metrics: [
      { value: '95,9%', label: 'De webs no accesibles' },
      { value: 'AA', label: 'WCAG 2.2' },
      { value: '1 línea', label: 'Para el widget' },
    ],
    primary: { label: 'Quiero ser accesible', href: '#auditoria' },
    secondary: { label: 'Probar el widget', href: '#a11y-widget' },
    visual: 'a11y-widget',
  },

  access: {
    reality: {
      eyebrow: 'La realidad',
      title: 'De cada 100 webs,',
      highlight: '96 fallan.',
      description:
        'La accesibilidad básica —contraste, textos alternativos, formularios, teclado— sigue sin cumplirse en casi todas las webs. Esta es una web tipo, escaneada cien veces.',
      pass: 4,
      waffleLabel: 'Webs escaneadas',
      stats: [
        { value: '5.114', label: 'Demandas ADA en 2025', note: 'Estados Unidos' },
        { value: '1.300 M', label: 'De personas con discapacidad excluidas de muchas webs' },
        { value: '100 $', label: 'De retorno por cada 1 $ invertido en accesibilidad' },
      ],
      source:
        'Cifras de la web actual de Somos Connection, pendientes de citar su fuente antes de publicarse.',
    },

    lab: {
      eyebrow: 'Nuestro widget',
      title: 'Nuestro widget.',
      highlight: 'Tu ventaja competitiva.',
      description:
        'Un botón en la esquina de tu web con el que cada persona la adapta a como ve, lee y navega. Ya está funcionando en esta: mira abajo a la izquierda.',
      features: [
        'Se instala en tu web con una sola línea de código',
        'Ajuste de tipografía, contraste y espaciado',
        'Compatible con lectores de pantalla',
        'Navegación completa por teclado',
        'Personalizable con colores de marca',
      ],
      install: {
        title: 'Una sola línea',
        line: '<script src="…/accesibilidad.js" defer></script>',
        note: 'Ejemplo ilustrativo del planteamiento: la dirección real se te entrega al contratarlo.',
      },
      cta: { label: 'Abrir el widget de esta web', href: '#a11y-widget' },
      shortcut: 'También con Alt + A desde cualquier página.',
      sandbox: {
        hint: 'Actívalos y mira cómo cambia esta web de muestra',
        options: [
          { id: 'size', label: 'Texto grande' },
          { id: 'contrast', label: 'Alto contraste' },
          { id: 'font', label: 'Fuente legible' },
          { id: 'spacing', label: 'Más espacio' },
          { id: 'links', label: 'Resaltar enlaces' },
          { id: 'guide', label: 'Guía de lectura' },
        ],
        brand: 'Clínica Aurora',
        heading: 'Reserva tu cita hoy',
        text: 'Cuidamos tu salud con un equipo cercano y sin esperas. Consulta nuestros tratamientos y elige el horario que mejor te venga; te confirmamos la cita por mensaje en pocos minutos.',
        link: 'Conoce nuestros tratamientos',
        button: 'Pedir cita',
        legal: 'Horario: lunes a viernes, de 9:00 a 18:00 · Aviso legal',
      },
    },

    reader: {
      eyebrow: 'Ponte en su lugar',
      title: 'Así lee tu web',
      highlight: 'un lector de pantalla.',
      description:
        'Una persona ciega no ve el botón, el logotipo ni el formulario: los escucha. Si el código no dice qué son, lo que oye no tiene sentido. Es lo primero que corregimos.',
      beforeLabel: 'Tu web hoy',
      afterLabel: 'Con accesibilidad',
      items: [
        {
          kind: 'logo',
          before: 'Imagen, logo-final-v3-copia.png',
          after: 'Logotipo de Clínica Aurora, enlace a la página de inicio',
        },
        {
          kind: 'link',
          ui: 'Saber más',
          before: 'Enlace, saber más. Enlace, saber más. Enlace, saber más.',
          after: 'Enlace, saber más sobre ortodoncia',
        },
        {
          kind: 'button',
          before: 'Botón',
          after: 'Botón, enviar mensaje',
        },
        {
          kind: 'field',
          before: 'Campo de edición',
          after: 'Campo de edición, nombre completo, obligatorio',
        },
      ],
      note: 'Transcripción de ejemplo de cómo suena un lector de pantalla con una web sin y con etiquetas accesibles.',
    },

    layers: {
      eyebrow: 'Accesibilidad de principio a fin',
      title: 'Cuatro capas,',
      highlight: 'una web para todos.',
      description:
        'El widget ayuda a cada persona a adaptar la web, pero no sustituye a arreglar el código. Por eso lo acompañamos de todo lo demás.',
      layers: [
        {
          id: 'auditoria',
          kicker: 'Auditoría',
          title: 'Auditoría y remediación web',
          text: 'Analizamos tu sitio completo contra WCAG 2.2 AA. Identificamos cada barrera y la corregimos en el código.',
          points: ['Análisis completo contra WCAG 2.2 AA', 'Cada barrera identificada', 'Corrección directa en el código'],
        },
        {
          id: 'legal',
          kicker: 'Legal',
          title: 'Consultoría legal y normativa',
          text: 'Te guiamos en el cumplimiento de ADA, EAA, Sección 508 y legislación local.',
          points: ['ADA y Sección 508', 'EAA (Acta Europea de Accesibilidad)', 'Legislación local', 'Protección contra demandas'],
        },
        {
          id: 'contenido',
          kicker: 'Contenido',
          title: 'Contenido accesible',
          text: 'PDFs, vídeos con subtítulos, audiodescripción, textos alternativos y lenguaje claro.',
          points: ['PDFs accesibles', 'Vídeos con subtítulos', 'Audiodescripción', 'Textos alternativos', 'Lenguaje claro'],
        },
        {
          id: 'monitor',
          kicker: 'Monitorización',
          title: 'Monitorización continua',
          text: 'Escaneo periódico y validación automática, para que tu web no deje de ser accesible cuando cambie.',
          points: ['Escaneo periódico', 'Validación automática'],
        },
      ],
    },
  },

  faq: {
    eyebrow: 'Antes de que preguntes',
    title: 'Las dudas que salen',
    highlight: 'en la primera reunión.',
    items: [
      {
        question: '¿Basta con instalar un widget?',
        answer:
          'No, y conviene decirlo claro. El widget permite a cada persona adaptar la web (texto, contraste, espaciado…), pero no arregla lo que está mal en el código: imágenes sin descripción, formularios sin etiqueta o navegación imposible con teclado. Por eso lo combinamos con la auditoría y la remediación.',
      },
      {
        question: '¿Qué es WCAG 2.2 AA?',
        answer:
          'Es el estándar internacional de accesibilidad web y el nivel AA es el que suelen exigir las normativas. Auditamos tu web contra él, punto por punto, y te decimos qué falla y cómo se corrige.',
      },
      {
        question: '¿Estoy obligado a cumplirlo?',
        answer:
          'Depende de tu actividad y de dónde operes: en la Unión Europea, la Ley Europea de Accesibilidad (EAA) alcanza a muchos servicios digitales, y en Estados Unidos se aplican la ADA y la Sección 508. En la auditoría te decimos qué te afecta a ti.',
      },
      {
        question: '¿Cómo se instala el widget?',
        answer:
          'Con una sola línea de código en tu web. Puedes personalizarlo con los colores de tu marca y funciona con lectores de pantalla y navegación completa por teclado.',
      },
      {
        question: '¿Puedo probarlo antes de decidir?',
        answer:
          'Ya lo tienes delante: el botón de abajo a la izquierda es el widget, funcionando en esta misma web. Actívalo, cambia el contraste o el tamaño del texto y comprueba cómo responde.',
      },
      {
        question: '¿Y si mi web cambia después de la auditoría?',
        answer:
          'Para eso está la monitorización continua: escaneos periódicos y validación automática, para detectar cualquier barrera nueva antes de que llegue a tus usuarios.',
      },
      {
        question: '¿Cuánto cuesta?',
        answer:
          'Depende del tamaño de tu web y de lo que haya que corregir. Tras la auditoría te enviamos una propuesta por escrito, con lo que incluye y lo que no.',
      },
    ],
  },

  offer: {
    eyebrow: 'Empieza por aquí',
    title: 'Auditamos la accesibilidad de tu web',
    highlight: 'gratis.',
    description:
      'Sin compromiso y sin una presentación comercial de cuarenta minutos. Te entregamos el informe, lo lees y decides tú. ¿Aún no tienes web? Te explicamos qué tener en cuenta desde el diseño.',
    bullets: [
      'Revisión de tu web contra los criterios básicos de WCAG 2.2 AA',
      'Tres barreras concretas que puedes corregir esta misma semana',
      'Una propuesta de cómo cumplir la normativa que te afecta',
    ],
    sample: {
      title: 'Auditoría exprés',
      badge: 'Ejemplo',
      subject: 'Web de muestra · tunegocio.com',
      rows: [
        { label: 'Contraste de color', score: 5, max: 10 },
        { label: 'Textos alternativos', score: 3, max: 10 },
        { label: 'Formularios y etiquetas', score: 4, max: 10 },
        { label: 'Navegación por teclado', score: 2, max: 10 },
      ],
      verdict: 'La web se ve bien. Lo que falla es lo que no se ve: lo que necesita quien no puede usar el ratón o la vista.',
      footer: '3 barreras detectadas · Entrega en 48 h',
    },
    primary: { label: 'Pedir mi auditoría', href: '/contacto' },
    secondary: { label: 'Escribir por WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'Respondemos en menos de 24 horas laborables.',
  },
};
