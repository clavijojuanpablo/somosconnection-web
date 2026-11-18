import { CONTACT } from '@data/site';
import type { ServicePage } from './types';

/**
 * Contenido de /servicios/redes-sociales.
 *
 * TODO (cliente): las tres métricas del hero vienen de la referencia aprobada.
 * Antes de publicar hay que confirmarlas y, si se pueden, acotarlas a un caso
 * concreto ("Zoé Fisioterapia, primer semestre") — un dato con nombre convierte
 * más que una media anónima.
 */
export const redesSociales: ServicePage = {
  hero: {
    eyebrow: 'Gestión de Redes Sociales',
    title: 'Tus redes no son un hobby.',
    highlight: 'Son tu máquina de ventas.',
    lead: 'Estrategia, contenido y comunidad gestionados por un equipo completo. Cada publicación tiene un objetivo detrás, y a final de mes te lo demostramos con métricas, no con corazoncitos.',
    assurances: [
      'Sin permanencia',
      'Tú apruebas antes de publicar',
      'Informe con métricas reales cada mes',
    ],
    metrics: [
      { value: '340%', label: 'Más alcance orgánico', note: 'Media de nuestros clientes' },
      { value: '4.8x', label: 'Más engagement', note: 'Frente a su propia línea base' },
      { value: '+12k', label: 'Seguidores reales', note: 'Sin bots ni sorteos de móviles' },
    ],
    primary: { label: 'Quiero mi auditoría gratis', href: '#auditoria' },
    secondary: { label: 'Ver casos reales', href: '#portafolio' },
    visual: 'social-phone',
  },

  diagnosis: {
    eyebrow: 'Test de 20 segundos',
    title: '¿Cuántas de estas',
    highlight: 'te suenan?',
    description: 'Marca las que pasan en tu cuenta. Solo lo sabéis tú y esta página.',
    symptoms: [
      {
        pain: 'Publico cuando me acuerdo.',
        answer: 'Cerramos el calendario del mes antes de que empiece, y lo apruebas tú.',
      },
      {
        pain: 'Tengo seguidores, pero nadie pregunta precios.',
        answer: 'Te siguen por el contenido y se van sin saber qué vendes.',
      },
      {
        pain: 'Cada pieza la hace uno distinto y se nota.',
        answer: 'Fijamos identidad, tono y plantillas. Todo pasa por ahí.',
      },
      {
        pain: 'Los mensajes se me acumulan sin responder.',
        answer: 'Ahí es donde se pierde la venta. Se contestan cada día laborable.',
      },
      {
        pain: 'Me enseñan gráficas que no entiendo.',
        answer: 'Un informe al mes en cristiano: qué funcionó y qué cambiamos.',
      },
      {
        pain: 'Miro a mi competencia y me deprimo.',
        answer: 'No tienen más talento que tú. Tienen a alguien que se ocupa.',
      },
    ],
    scoreTitle: 'Tu diagnóstico',
    scoreLabel: 'señales marcadas',
    idle: 'Ve marcando las que reconozcas. Debajo de cada una aparece qué hacemos con ella.',
    verdict:
      'Ninguna se arregla publicando más. La diferencia entre una cuenta que entretiene y una que vende no es el talento: es el método.',
    cta: { label: 'Quiero mi auditoría gratis', href: '#auditoria' },
  },

  deliverables: {
    eyebrow: 'Todo incluido',
    title: 'Un equipo completo,',
    highlight: 'no un freelance más.',
    description:
      'Estratega, diseñador, editor de vídeo y community manager trabajando sobre tu cuenta por menos de lo que cuesta contratar a una sola persona. Así se ve un mes de trabajo.',
    calendar: {
      title: 'Parrilla del mes',
      note: 'Ejemplo de reparto. El tuyo se ajusta a tu sector, tus formatos y tus horarios.',
      legend: [
        { kind: 'reel', label: 'Reel' },
        { kind: 'post', label: 'Publicación' },
        { kind: 'story', label: 'Stories' },
        { kind: 'report', label: 'Informe' },
      ],
      entries: [
        { day: 2, kind: 'post' },
        { day: 3, kind: 'story' },
        { day: 5, kind: 'reel' },
        { day: 6, kind: 'story' },
        { day: 9, kind: 'post' },
        { day: 10, kind: 'story' },
        { day: 12, kind: 'reel' },
        { day: 13, kind: 'story' },
        { day: 16, kind: 'post' },
        { day: 17, kind: 'story' },
        { day: 19, kind: 'reel' },
        { day: 20, kind: 'story' },
        { day: 23, kind: 'post' },
        { day: 24, kind: 'story' },
        { day: 26, kind: 'reel' },
        { day: 27, kind: 'story' },
        { day: 28, kind: 'report' },
      ],
    },
    pillars: [
      {
        icon: 'target',
        title: 'Estrategia',
        summary: 'Antes de diseñar nada, decidimos qué hay que conseguir.',
        items: [
          'Investigación de audiencia y competencia',
          'Líneas de contenido y tono de voz',
          'Calendario editorial mensual',
          'Objetivos y métricas por plataforma',
        ],
      },
      {
        icon: 'video',
        title: 'Producción',
        summary: 'Piezas que detienen el scroll y hablan tu idioma visual.',
        items: [
          'Diseño gráfico de publicaciones y stories',
          'Reels y vídeo vertical editado',
          'Copys y guiones escritos para vender',
          'Adaptación a cada formato y cada red',
        ],
      },
      {
        icon: 'chat',
        title: 'Gestión y crecimiento',
        summary: 'Publicar es la mitad del trabajo. La otra mitad es responder.',
        items: [
          'Publicación en los horarios que rinden',
          'Respuesta a comentarios y mensajes',
          'Campañas pagadas y segmentación',
          'Informe mensual con lecturas y ajustes',
        ],
      },
    ],
    footnote:
      '¿Gestión de crisis, colaboraciones con creadores o cobertura de eventos? También, cuando el plan lo pide.',
  },

  platforms: {
    eyebrow: 'Dónde te conviene estar',
    title: 'No todas las redes',
    highlight: 'te van a vender.',
    description:
      'Elegimos contigo dónde merece la pena invertir el esfuerzo, aunque eso signifique cerrar un perfil. Estas son las que dominamos y para qué sirve cada una.',
    items: [
      {
        name: 'Instagram',
        icon: 'instagram',
        color: '#e1306c',
        angle: 'El escaparate: feed cuidado, Reels que alcanzan y stories que sostienen la relación.',
        tags: ['Reels', 'Stories', 'Feed'],
      },
      {
        name: 'TikTok',
        icon: 'tiktok',
        color: '#25f4ee',
        angle: 'Alcance puro. Vídeo nativo para llegar a quien todavía no sabe que existes.',
        tags: ['Vídeo corto', 'Tendencias', 'Alcance'],
      },
      {
        name: 'Facebook',
        icon: 'facebook',
        color: '#1877f2',
        angle: 'Comunidad y anuncios. Sigue siendo donde mejor se segmenta la publicidad local.',
        tags: ['Ads', 'Grupos', 'Leads'],
      },
      {
        name: 'LinkedIn',
        icon: 'linkedin',
        color: '#0a66c2',
        angle: 'Venta B2B. Autoridad, casos de cliente y contactos que acaban firmando.',
        tags: ['B2B', 'Autoridad', 'Contactos'],
      },
      {
        name: 'YouTube',
        icon: 'youtube',
        color: '#ff0000',
        angle: 'Contenido que dura. Lo que subes hoy te sigue trayendo clientes dentro de dos años.',
        tags: ['Shorts', 'Formato largo', 'Buscador'],
      },
      {
        name: 'WhatsApp Business',
        icon: 'whatsapp',
        color: '#25d366',
        angle: 'El cierre. De la publicación a la conversación de venta en un solo clic.',
        tags: ['Catálogo', 'Difusión', 'Automatización'],
      },
    ],
  },

  process: {
    eyebrow: 'Cómo trabajamos',
    title: 'Tus primeros',
    highlight: '30 días.',
    description:
      'Un proceso corto y con fechas. En un mes tu cuenta ya está publicando con estrategia, y a partir de ahí solo se afina.',
    steps: [
      {
        icon: 'search',
        timing: 'Días 1-3',
        from: 1,
        to: 3,
        title: 'Inmersión',
        description:
          'Nos sentamos contigo, auditamos tu cuenta, tu competencia y a quién le vendes. Salimos con objetivos, tono y líneas de contenido definidos.',
        deliverable: 'Auditoría + estrategia',
      },
      {
        icon: 'calendar',
        timing: 'Días 4-10',
        from: 4,
        to: 10,
        title: 'Parrilla del mes',
        description:
          'Diseñamos el calendario completo: temas, formatos y horarios. Lo apruebas tú antes de que se publique absolutamente nada.',
        deliverable: 'Calendario aprobado',
      },
      {
        icon: 'video',
        timing: 'Días 11-20',
        from: 11,
        to: 20,
        title: 'Producción',
        description:
          'Diseñamos las piezas, grabamos y editamos los vídeos y escribimos los copys. Todo alineado con tu identidad visual.',
        deliverable: 'Piezas y vídeos listos',
      },
      {
        icon: 'send',
        timing: 'Días 21-30',
        from: 21,
        to: 30,
        title: 'Publicación y comunidad',
        description:
          'Publicamos en los horarios que rinden, respondemos comentarios y mensajes y movemos la conversación hacia la venta.',
        deliverable: 'Cuenta activa y atendida',
      },
      {
        icon: 'chart',
        timing: 'Cada mes',
        recurring: true,
        title: 'Análisis y ajuste',
        description:
          'Medimos qué funcionó, lo repetimos y descartamos lo que no. La estrategia se corrige con datos, no con intuiciones.',
        deliverable: 'Informe con decisiones',
      },
    ],
  },

  portfolio: {
    eyebrow: 'Portafolio',
    title: 'Cuentas que ya',
    highlight: 'están creciendo.',
    description:
      'Marcas reales a las que gestionamos el contenido, la comunidad y las campañas. Toca cualquiera para verla en grande.',
    category: 'redes-sociales',
    cta: { label: 'Ver todo el portafolio', href: '/portafolio' },
  },

  faq: {
    eyebrow: 'Antes de que preguntes',
    title: 'Las dudas que salen',
    highlight: 'en la primera reunión.',
    items: [
      {
        question: '¿Hay permanencia?',
        answer:
          'No. Trabajamos con acuerdos mensuales renovables. Si un mes deja de aportarte, lo dices y paramos: preferimos que sigas porque funciona, no porque hay un contrato de por medio.',
      },
      {
        question: '¿Quién crea el contenido, vosotros o yo?',
        answer:
          'Nosotros. Tú aportas el conocimiento de tu negocio y el material que ya tengas; nosotros ponemos la estrategia, el diseño, la edición de vídeo y los textos. Cuando hace falta grabar contigo o en tu local, lo coordinamos con antelación.',
      },
      {
        question: '¿Puedo revisar las publicaciones antes de que salgan?',
        answer:
          'Siempre. Recibes el calendario del mes con las piezas y los copys, comentas lo que quieras cambiar y nada se publica sin tu visto bueno.',
      },
      {
        question: '¿Cuánto tardo en ver resultados?',
        answer:
          'El primer mes se nota en orden y coherencia. El alcance y el engagement suelen moverse entre el segundo y el tercero. Las ventas dependen además de tu oferta y de tu velocidad de respuesta, y eso también lo trabajamos contigo.',
      },
      {
        question: '¿La inversión en anuncios está incluida?',
        answer:
          'La gestión, la creatividad y la optimización de las campañas sí. El presupuesto que se paga a la plataforma lo pones tú y decides el importe; nosotros te decimos con qué cifra tiene sentido empezar en tu sector.',
      },
      {
        question: '¿Trabajáis con mi sector?',
        answer:
          'Hemos gestionado cuentas de salud, alimentación, servicios profesionales, tercer sector y comercio. Si tu sector es nuevo para nosotros, lo estudiamos antes de proponerte nada: nunca vas a recibir una plantilla.',
      },
      {
        question: '¿En cuántas redes deberíamos estar?',
        answer:
          'En las que estén tus clientes y puedas sostener con calidad. Dos cuentas bien llevadas rinden más que cinco a medias, y en la auditoría te decimos cuáles y por qué.',
      },
    ],
  },

  offer: {
    eyebrow: 'Empieza por aquí',
    title: 'Auditamos tus redes',
    highlight: 'gratis.',
    description:
      'Sin compromiso y sin una presentación comercial de cuarenta minutos. Te entregamos el diagnóstico, lo lees y decides tú.',
    bullets: [
      'Revisión de tu perfil, tu contenido y tu competencia directa',
      'Tres oportunidades concretas que puedes aplicar esta misma semana',
      'Una propuesta de parrilla para tu próximo mes',
    ],
    sample: {
      title: 'Auditoría exprés',
      badge: 'Ejemplo',
      subject: 'Cuenta de muestra · 4.200 seguidores',
      rows: [
        { label: 'Perfil y propuesta de valor', score: 4, max: 10 },
        { label: 'Constancia de publicación', score: 3, max: 10 },
        { label: 'Formatos y variedad', score: 6, max: 10 },
        { label: 'Camino hasta la venta', score: 2, max: 10 },
      ],
      verdict: 'El contenido está bien. Lo que falta es a dónde lleva.',
      footer: '3 oportunidades detectadas · Entrega en 48 h',
    },
    primary: { label: 'Pedir mi auditoría', href: '/contacto' },
    secondary: { label: 'Escribir por WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'Respondemos en menos de 24 horas laborables.',
  },
};
