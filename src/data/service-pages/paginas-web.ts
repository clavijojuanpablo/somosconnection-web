import { CONTACT } from '@data/site';
import type { ServicePage } from './types';

/**
 * Contenido de /servicios/paginas-web.
 *
 * Los textos de hero, «qué incluye» y proceso salen de la página original
 * (somosconnection.com/paginas-web). Antes/después, banda 24/7, FAQ y oferta de
 * revisión son nuestros.
 *
 * A diferencia de redes sociales, esta página NO usa diagnóstico / entregables /
 * proceso genéricos: su cuerpo (`web`) tiene componentes propios en
 * `src/components/web`. Comparte hero, portafolio, FAQ y oferta.
 *
 * TODO (cliente): confirmar antes de publicar
 *  - las tres métricas del hero (69 proyectos, 15 días, 100 % de garantía) son
 *    los contadores de la web actual; falta saber qué cubre exactamente la garantía;
 *  - el reparto de los 15 días entre fases es una propuesta nuestra: la web
 *    original solo da el total;
 *  - la oferta de revisión gratuita (y sus 48 h) compromete trabajo: que la
 *    confirmen.
 *
 * PORTAFOLIO: activo con los 8 proyectos web reales de `projects.ts` (los de la web
 * anterior). Cada tarjeta abre el visor de proyectos con sus capturas completas.
 */
export const paginasWeb: ServicePage = {
  hero: {
    eyebrow: 'Desarrollo web',
    title: 'Tu web no es un gasto.',
    highlight: 'Es tu mejor vendedor.',
    lead: 'Diseñamos páginas que trabajan por ti 24/7. Cada elemento tiene un propósito: atraer, convencer y convertir visitantes en clientes.',
    assurances: [
      'Diseño a medida, sin plantillas',
      'Hosting, dominio y SSL incluidos',
      'Editas tú mismo los contenidos',
    ],
    metrics: [
      { value: '+69', label: 'Proyectos' },
      { value: '15', label: 'Días de entrega' },
      { value: '100%', label: 'De garantía' },
    ],
    primary: { label: 'Quiero mi página', href: '#auditoria' },
    secondary: { label: 'Ver proyectos', href: '#portafolio' },
    visual: 'browser',
  },

  web: {
    beforeAfter: {
      eyebrow: 'Tu web hoy, tu web mañana',
      title: 'La misma web,',
      highlight: 'dos resultados.',
      description:
        'Una web no vende por estar online: vende por cómo carga, cómo se ve en el móvil y hacia dónde lleva al visitante. Enciende el interruptor.',
      beforeLabel: 'Tu web hoy',
      afterLabel: 'Con Somos Connection',
      hint: 'Toca la segunda opción',
      rows: [
        {
          topic: 'Velocidad',
          before: 'Tarda casi 7 segundos en cargar. Nadie espera tanto.',
          after: 'Carga en menos de 2 segundos. Cada segundo lento te cuesta clientes.',
        },
        {
          topic: 'En el móvil',
          before: 'Hay que hacer zoom para leerla y los botones se salen de la pantalla.',
          after: 'Perfecta en celular, tablet y desktop. Sin excusas, sin errores.',
        },
        {
          topic: 'Qué quieres que haga',
          before: 'Cuatro botones iguales, un popup y ningún camino claro.',
          after: 'Un objetivo por página y un camino directo hasta que te escriban.',
        },
        {
          topic: 'Google',
          before: 'Ni tú la encuentras buscando el nombre de tu propio negocio.',
          after: 'Estructura optimizada para SEO desde el primer día, no como parche.',
        },
      ],
      cta: { label: 'Quiero mi página', href: '#auditoria' },
    },

    alwaysOn: {
      eyebrow: 'Trabaja 24/7',
      clock: '03:14',
      title: 'Tú duermes.',
      highlight: 'Tu web vende.',
      description:
        'Una web bien hecha informa, responde y capta contactos a las tres de la madrugada, en festivo y mientras estás en otra reunión. Para eso se diseña: para trabajar cuando tú no puedes.',
      events: [
        {
          time: '02:14',
          icon: 'whatsapp',
          title: 'Nuevo mensaje de WhatsApp',
          detail: '«¿Hacéis presupuestos a medida?»',
        },
        {
          time: '03:40',
          icon: 'mail',
          title: 'Formulario recibido',
          detail: 'Solicitud de contacto desde tu web',
        },
        {
          time: '05:12',
          icon: 'cart',
          title: 'Pedido nuevo',
          detail: 'Tu tienda ha vendido mientras dormías',
        },
        {
          time: '07:30',
          icon: 'search',
          title: 'Visita desde Google',
          detail: 'Alguien te ha encontrado buscando tu servicio',
        },
      ],
      note: 'Notificaciones de ejemplo: lo que una web bien montada puede hacer por ti, no los resultados de un cliente concreto.',
      image: 'web-24-7',
    },

    features: {
      eyebrow: '¿Qué incluye?',
      title: 'No entregamos solo una web:',
      highlight: 'una herramienta de ventas.',
      description:
        'Diseño, código, hosting, posicionamiento y soporte en un mismo proyecto. Esto es lo que hay dentro, funcionando.',
      items: [
        {
          id: 'design',
          title: 'Diseño a medida',
          text: 'Nada de plantillas. Un diseño único que refleje tu marca y genere confianza al instante.',
        },
        {
          id: 'speed',
          title: 'Velocidad extrema',
          text: 'Carga en menos de 2 segundos. Cada segundo lento te cuesta clientes.',
        },
        {
          id: 'responsive',
          title: '100% responsive',
          text: 'Perfecta en celular, tablet y desktop. Sin excusas, sin errores.',
        },
        {
          id: 'seo',
          title: 'SEO integrado',
          text: 'Estructura optimizada para que Google te encuentre. Más visibilidad, más clientes.',
        },
        {
          id: 'panel',
          title: 'Panel de gestión',
          text: 'Edita textos, imágenes y productos tú mismo. Sin depender de nadie.',
        },
        {
          id: 'hosting',
          title: 'Hosting + dominio + SSL',
          text: 'Todo gestionado por nosotros. Tú no te preocupas por nada técnico.',
        },
        {
          id: 'integrations',
          title: 'Integraciones',
          text: 'WhatsApp, formularios, Google Analytics y pasarelas de pago. Tu web conectada a todo.',
        },
        {
          id: 'support',
          title: 'Soporte post-lanzamiento',
          text: 'No desaparecemos después de entregar. Te acompañamos para que todo siga funcionando.',
        },
      ],
    },

    build: {
      eyebrow: 'Nuestro proceso',
      title: 'De la idea a tu web',
      highlight: 'en 4 pasos.',
      description:
        'Sin complicaciones. Sin letras pequeñas. Sin sorpresas. Recorre las pestañas: en cada una ves qué se está construyendo.',
      hint: 'Tu web, quince días',
      stages: [
        {
          id: 'diagnostico',
          timing: 'Días 1-2',
          title: 'Diagnóstico',
          description:
            'Entendemos tu negocio, tu audiencia y qué necesitas lograr con tu web. Salimos con objetivos claros y el mapa de páginas.',
          deliverable: 'Objetivos + estructura',
        },
        {
          id: 'diseno',
          timing: 'Días 3-7',
          title: 'Diseño UX/UI',
          description:
            'Creamos la estructura y el diseño visual enfocado en convertir visitantes: qué ve primero cada persona y hacia dónde le llevamos.',
          deliverable: 'Diseño de la web',
        },
        {
          id: 'desarrollo',
          timing: 'Días 8-13',
          title: 'Desarrollo',
          description:
            'Construimos tu web con código limpio, rápida y optimizada para SEO, con el panel de gestión y las integraciones ya conectadas.',
          deliverable: 'Web funcionando',
        },
        {
          id: 'lanzamiento',
          timing: 'Días 14-15',
          title: 'Lanzamiento',
          description:
            'Tu web online, funcionando y lista para recibir clientes desde el día uno. Nos ocupamos del hosting, el dominio y el certificado SSL.',
          deliverable: 'Web online',
        },
      ],
      after: {
        title: 'Y después, no desaparecemos.',
        text: 'El soporte post-lanzamiento va incluido para que todo siga funcionando.',
      },
    },
  },

  portfolio: {
    eyebrow: 'Portafolio',
    title: 'Webs que ya trabajan',
    highlight: 'para sus clientes.',
    description:
      'Sitios reales que hemos diseñado y puesto en marcha. Toca cualquiera para recorrer la página entera.',
    category: 'paginas-web',
    cta: { label: 'Ver todo el portafolio', href: '/portafolio' },
  },

  faq: {
    eyebrow: 'Antes de que preguntes',
    title: 'Las dudas que salen',
    highlight: 'en la primera reunión.',
    items: [
      {
        question: '¿Cuánto cuesta una página web?',
        answer:
          'Depende de lo que necesites: una web de presentación no es lo mismo que una tienda online. Tras el diagnóstico te enviamos una propuesta por escrito, con lo que incluye y lo que no. Sin letras pequeñas.',
      },
      {
        question: '¿Cuánto se tarda?',
        answer:
          'El plazo de referencia son 15 días desde el diagnóstico hasta el lanzamiento. Depende también de lo rápido que nos llegue tu material —textos, logotipo, fotos— y de tus aprobaciones.',
      },
      {
        question: '¿Trabajáis con plantillas?',
        answer:
          'No. Cada web se diseña a medida para que refleje tu marca y genere confianza al instante. Una plantilla la tiene también tu competencia.',
      },
      {
        question: '¿Puedo editar la web yo mismo?',
        answer:
          'Sí. Te entregamos un panel de gestión desde el que cambias textos, imágenes y productos sin depender de nadie. Para lo que se complique, estamos en el soporte.',
      },
      {
        question: '¿Qué pasa con el hosting, el dominio y el certificado SSL?',
        answer:
          'Los gestionamos nosotros. Tú no te preocupas por nada técnico: la web sale online segura, con su candado y funcionando.',
      },
      {
        question: '¿Y si vendo online?',
        answer:
          'Conectamos pasarelas de pago y tú gestionas tus productos desde el panel. Lo dejamos definido en el diagnóstico para que el diseño se construya alrededor de la venta.',
      },
      {
        question: '¿Qué pasa cuando la web ya está online?',
        answer:
          'No desaparecemos. Tienes soporte post-lanzamiento para resolver dudas y mantener todo funcionando, y si tu negocio crece, la web crece contigo.',
      },
    ],
  },

  offer: {
    eyebrow: 'Empieza por aquí',
    title: 'Revisamos tu web actual',
    highlight: 'gratis.',
    description:
      'Sin compromiso y sin una presentación comercial de cuarenta minutos. Te entregamos la revisión, la lees y decides tú. ¿Aún no tienes web? Te proponemos la estructura de la que necesitas.',
    bullets: [
      'Análisis de tu web: primera impresión, velocidad y visibilidad en Google',
      'Tres mejoras concretas que puedes aplicar esta misma semana',
      'Una propuesta de estructura para la web que te haría vender más',
    ],
    sample: {
      title: 'Revisión exprés',
      badge: 'Ejemplo',
      subject: 'Web de muestra · tunegocio.com',
      rows: [
        { label: 'Primera impresión y diseño', score: 4, max: 10 },
        { label: 'Velocidad de carga', score: 3, max: 10 },
        { label: 'Visibilidad en Google', score: 5, max: 10 },
        { label: 'Camino hasta el contacto', score: 2, max: 10 },
      ],
      verdict: 'La web se ve bien. Lo que falta es que lleve a alguien a escribirte.',
      footer: '3 mejoras detectadas · Entrega en 48 h',
    },
    primary: { label: 'Pedir mi revisión', href: '/contacto' },
    secondary: { label: 'Escribir por WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'Respondemos en menos de 24 horas laborables.',
  },
};
