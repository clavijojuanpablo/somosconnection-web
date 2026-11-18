import { CONTACT } from '@data/site';
import type { ServicePage } from './types';

/**
 * Contenido de /servicios/marca-y-branding.
 *
 * Hero, seis servicios y titulares salen de la página original
 * (somosconnection.com/marca-y-branding). El resto —el iceberg, el laboratorio
 * de marca viva, el manual como proceso, la FAQ y la oferta de revisión— es
 * nuestro. La idea que ordena la página, pedida por el cliente, es la «marca
 * viva»: una identidad que se adapta, no un PDF estático; y que sea muy visual.
 *
 * Como Páginas Web, NO usa diagnóstico / entregables / proceso genéricos: su
 * cuerpo (`brand`) tiene componentes propios en `src/components/branding`.
 * Comparte hero, portafolio, FAQ y oferta.
 *
 * TODO (cliente): confirmar antes de publicar
 *  - las métricas del hero (+21 marcas, 100 % de confiabilidad, 7 países) son
 *    los contadores de la web actual; falta saber qué mide «confiabilidad»;
 *  - el proceso en cinco capítulos (`book`) no está en la web original: es
 *    propuesta nuestra y debe validarlo quien lo ejecuta;
 *  - la oferta de revisión gratuita (y sus 48 h) compromete trabajo;
 *  - que Lucas Talamoni (BLACKSOIL) aparezca en el hero está tomado de la web
 *    original: confirmar que siguen de acuerdo.
 *
 * PORTAFOLIO: pendiente. Al llegar los proyectos reales, añade aquí un bloque
 * `portfolio` con `category: 'branding'` y, en el hero, el botón secundario
 * «Ver proyectos» apuntando a `#portafolio`. Ojo: en `projects.ts` ya hay dos
 * proyectos de relleno con esa categoría (AG Agro y Nordic Coffee).
 *
 * IMÁGENES: los seis huecos de la mesa de trabajo están en
 * `src/assets/images/branding/` (ver LEEME.md).
 */
export const marcaYBranding: ServicePage = {
  hero: {
    eyebrow: 'Marca y branding',
    title: 'Tu marca no es un logo.',
    highlight: 'Es lo que sienten por ti.',
    lead: 'Diseñamos identidades visuales que transmiten confianza desde el primer contacto. Desde el logo hasta la última pieza gráfica, todo comunica profesionalismo.',
    assurances: [
      'Del logo a la última pieza gráfica',
      'Archivos listos para digital e impresión',
      'Presentaciones editables en PowerPoint y Keynote',
    ],
    metrics: [
      { value: '+21', label: 'Marcas creadas' },
      { value: '100%', label: 'Confiabilidad' },
      { value: '7', label: 'Países activos' },
    ],
    primary: { label: 'Cotizar branding', href: '#auditoria' },
    visual: 'brand-board',
  },

  brand: {
    iceberg: {
      eyebrow: 'Lo que se ve y lo que se siente',
      title: 'El logo es la punta.',
      highlight: 'El resto es lo que recuerdan.',
      description:
        'Un logo se ve en un segundo. Lo que tu cliente recuerda, comenta y acaba pagando es todo lo que hay debajo del agua.',
      seen: {
        label: 'Lo que se ve',
        items: ['Logotipo', 'Colores', 'Tipografía'],
      },
      felt: {
        label: 'Lo que se siente',
        layers: [
          {
            title: 'Confianza',
            text: 'Lo primero que decide un cliente, en segundos: si eres serio o no.',
          },
          {
            title: 'Personalidad',
            text: 'Cómo eres, cómo hablas y qué te hace distinto de quien vende lo mismo.',
          },
          {
            title: 'Coherencia',
            text: 'La misma marca en la web, la tarjeta, la presentación y cada red social.',
          },
          {
            title: 'Recuerdo',
            text: 'Que te reconozcan a la primera, a cualquier tamaño y en cualquier soporte.',
          },
          {
            title: 'Profesionalismo',
            text: 'Desde el logo hasta la última pieza gráfica, todo comunica lo mismo.',
          },
          {
            title: 'Evolución',
            text: 'Una marca viva cambia contigo sin perder su esencia.',
          },
        ],
      },
    },

    lab: {
      eyebrow: 'Marca viva',
      title: 'Una marca no se congela:',
      highlight: 'se adapta.',
      description:
        'La tendencia de 2026 son las marcas vivas, no las estáticas: sistemas que evolucionan con tu negocio en lugar de un PDF que se queda antiguo. Elige una personalidad y mira cómo se reajusta toda la identidad.',
      hint: 'Elige una personalidad',
      moods: [
        {
          name: 'Confiable',
          trait: 'Sobria, sólida, de fiar',
          primary: '#2f5bd8',
          secondary: '#b9ccff',
          paper: '#f4f7ff',
          ink: '#0b1b4a',
          onPrimary: '#ffffff',
          stage: '#0b1a3d',
          radius: '0.5rem',
          weight: 700,
          caps: false,
        },
        {
          name: 'Cercana',
          trait: 'Cálida, humana, amable',
          primary: '#ff7a59',
          secondary: '#ffd9c2',
          paper: '#fff6ef',
          ink: '#3b1408',
          onPrimary: '#3b1408',
          stage: '#3a1a10',
          radius: '1.6rem',
          weight: 600,
          caps: false,
        },
        {
          name: 'Premium',
          trait: 'Elegante, exclusiva, precisa',
          primary: '#c9a24b',
          secondary: '#2b2617',
          paper: '#14110a',
          ink: '#f4e7c1',
          onPrimary: '#14110a',
          stage: '#050403',
          radius: '0rem',
          weight: 400,
          caps: true,
        },
        {
          name: 'Natural',
          trait: 'Fresca, viva, honesta',
          primary: '#3f8f5a',
          secondary: '#d7e8bf',
          paper: '#f5f8ec',
          ink: '#16301f',
          onPrimary: '#ffffff',
          stage: '#12281a',
          radius: '1rem',
          weight: 800,
          caps: false,
        },
      ],
      caption:
        'Ejemplo ilustrativo: una misma marca ficticia con cuatro personalidades. La tuya se construye desde tu negocio, no desde una plantilla, y luego se declina así, sin perder coherencia.',
    },

    workbench: {
      eyebrow: 'Todo lo que tu marca necesita',
      title: 'Cada pieza,',
      highlight: 'con tu identidad.',
      description:
        'Cada pieza está diseñada para reflejar la personalidad de tu marca con coherencia profesional.',
      pieces: [
        {
          id: 'logotipos',
          title: 'Diseño de logotipos',
          text: 'Logos adaptables, minimalistas y memorables. Identidades que funcionan en digital, impresión y a cualquier escala.',
          image: 'branding-logotipos',
          alt: 'Logotipo de una marca sobre una superficie, con su construcción geométrica',
        },
        {
          id: 'tarjetas',
          title: 'Tarjetas de presentación',
          text: 'Tarjetas que dejan huella. Diseño premium con acabados especiales, listas para impresión profesional.',
          image: 'branding-tarjetas',
          alt: 'Tarjetas de presentación con acabados especiales sobre una mesa',
        },
        {
          id: 'brochures',
          title: 'Brochures y catálogos',
          text: 'Piezas editoriales que venden por ti. Diseño que guía al lector y convierte interés en acción.',
          image: 'branding-brochures',
          alt: 'Brochure tríptico y catálogo abiertos con diseño editorial',
        },
        {
          id: 'portafolios',
          title: 'Portafolios profesionales',
          text: 'Presenta tu trabajo con impacto. Diseño editorial que destaca tus proyectos y cierra más negocios.',
          image: 'branding-portafolios',
          alt: 'Portafolio profesional abierto por una doble página de proyectos',
        },
        {
          id: 'presentaciones',
          title: 'Presentaciones corporativas',
          text: 'Decks de alto impacto para pitch, ventas o reuniones. Templates editables en PowerPoint y Keynote.',
          image: 'branding-presentaciones',
          alt: 'Diapositivas de una presentación corporativa en una pantalla',
        },
        {
          id: 'sistemas',
          title: 'Sistemas de marca adaptables',
          text: 'Identidades flexibles que evolucionan con tu negocio. La tendencia 2026: marcas vivas, no estáticas.',
          image: 'branding-sistemas',
          alt: 'Variaciones de una misma identidad en distintos colores y formatos',
        },
      ],
      note: 'Las imágenes son mockups ilustrativos de cada tipo de pieza.',
    },

    book: {
      eyebrow: 'Cómo se construye',
      title: 'El manual de tu marca,',
      highlight: 'página a página.',
      description:
        'Cinco capítulos, de escucharte a entregarte una marca lista para usar. Cada uno termina con algo que puedes ver y aprobar.',
      pages: [
        {
          title: 'Escuchar',
          description:
            'Nos sentamos contigo: tu negocio, tu público, tu competencia y cómo quieres que te sientan.',
          deliverable: 'Brief de marca',
        },
        {
          title: 'Explorar',
          description:
            'Moodboards, referencias y rutas creativas. Eliges una dirección antes de que se dibuje nada definitivo.',
          deliverable: 'Moodboard y rutas',
        },
        {
          title: 'Diseñar',
          description:
            'Logotipo, paleta y tipografía, probados a cualquier escala y en digital e impresión.',
          deliverable: 'Identidad visual',
        },
        {
          title: 'Aplicar',
          description:
            'La marca sobre las piezas reales: tarjetas, brochures, presentaciones y redes.',
          deliverable: 'Piezas aplicadas',
        },
        {
          title: 'Entregar',
          description:
            'El manual de marca y todos los archivos listos, para que la identidad se mantenga igual la uses quien la use.',
          deliverable: 'Manual + archivos',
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
        question: '¿Creáis la marca desde cero o puedo actualizar la que ya tengo?',
        answer:
          'Las dos cosas. Creamos tu imagen de marca desde cero o la actualizamos: en el diagnóstico vemos qué conservar y qué ya no te representa.',
      },
      {
        question: '¿Qué incluye exactamente un proyecto de branding?',
        answer:
          'Depende de lo que necesites: solo el logotipo, una identidad completa o un sistema con todas sus piezas (tarjetas, brochures, portafolio, presentaciones). Te lo dejamos por escrito antes de empezar.',
      },
      {
        question: '¿Qué archivos recibo?',
        answer:
          'Logotipos adaptables, listos para digital e impresión y a cualquier escala; las piezas aplicadas preparadas para impresión profesional; y las presentaciones como plantillas editables en PowerPoint y Keynote.',
      },
      {
        question: '¿Qué es una «marca viva»?',
        answer:
          'Una identidad pensada como sistema y no como un logo suelto: sus colores, formas y tono se adaptan a cada soporte y evolucionan con tu negocio sin perder coherencia. Es la tendencia de 2026, frente a las marcas estáticas.',
      },
      {
        question: '¿Puedo opinar durante el proceso?',
        answer:
          'Debes hacerlo. Eliges la dirección sobre un moodboard antes de que se diseñe nada definitivo y revisas cada capítulo antes de pasar al siguiente.',
      },
      {
        question: '¿Cuánto cuesta?',
        answer:
          'Depende del alcance: no cuesta lo mismo un logotipo que una identidad completa con todas sus piezas. Tras el diagnóstico te enviamos una propuesta por escrito, con lo que incluye y lo que no.',
      },
      {
        question: '¿Trabajáis con marcas de otros países?',
        answer:
          'Sí. El trabajo es remoto y hoy estamos activos en siete países, así que las reuniones y las entregas se adaptan a tu horario.',
      },
    ],
  },

  offer: {
    eyebrow: 'Empieza por aquí',
    title: 'Revisamos tu marca',
    highlight: 'gratis.',
    description:
      'Sin compromiso y sin una presentación comercial de cuarenta minutos. Te entregamos la revisión, la lees y decides tú. ¿Aún no tienes marca? Te decimos por dónde empezar.',
    bullets: [
      'Análisis de tu identidad actual: coherencia, personalidad y primera impresión',
      'Tres mejoras concretas que puedes aplicar esta misma semana',
      'Una propuesta de por dónde evolucionar la marca sin perder lo que ya funciona',
    ],
    sample: {
      title: 'Revisión de marca',
      badge: 'Ejemplo',
      subject: 'Marca de muestra · tumarca',
      rows: [
        { label: 'Coherencia entre soportes', score: 3, max: 10 },
        { label: 'Personalidad y diferenciación', score: 4, max: 10 },
        { label: 'Legibilidad del logotipo', score: 6, max: 10 },
        { label: 'Confianza a primera vista', score: 5, max: 10 },
      ],
      verdict: 'El logotipo funciona. Lo que falta es que se vea igual en todas partes.',
      footer: '3 mejoras detectadas · Entrega en 48 h',
    },
    primary: { label: 'Pedir mi revisión', href: '/contacto' },
    secondary: { label: 'Escribir por WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'Respondemos en menos de 24 horas laborables.',
  },
};
