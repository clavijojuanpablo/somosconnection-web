import { CONTACT } from '@data/site';
import type { ServicePage } from './types';

/**
 * Contenido de /servicios/inteligencia-artificial.
 *
 * Hero, seis servicios, comparativa «sin IA / con IA» y el saludo del asistente
 * salen de la página original (somosconnection.com/inteligencia-artificial).
 * La red, el chat de prueba, el estudio, el proceso, la FAQ y la oferta de
 * mapa de automatización son nuestros. Esta es la página que define cuán
 * modernos somos: la idea es que se sienta viva, no que se lea.
 *
 * Como Páginas Web y Marca y Branding, NO usa diagnóstico / entregables /
 * proceso genéricos: su cuerpo (`ai`) tiene componentes propios en
 * `src/components/ai`. Comparte hero, portafolio, FAQ y oferta.
 *
 * TODO (cliente): confirmar antes de publicar
 *  - las métricas del hero (80 % tiempo ahorrado, 5x más contenido, 24/7) y el
 *    «+462 % de respuestas automatizadas» del asistente son los contadores de
 *    la web actual, sin más contexto: no se sabe de qué medición salen;
 *  - «30+ vídeos al mes» y «2 vídeos al mes» de la comparativa son de la
 *    original; se quitó la cifra de «2.000 $» de las sesiones de foto (no
 *    verificable, y la moneda no encaja con España);
 *  - el proceso en cuatro pasos (`pipeline`) no está en la original: propuesta
 *    nuestra, que valide quien lo ejecuta;
 *  - la FAQ afirma que se revisan los datos (RGPD incluido) antes de conectar
 *    nada: confirmar que es lo que se hace;
 *  - la oferta de mapa de automatización gratuito (48 h) compromete trabajo.
 *
 * PORTAFOLIO: pendiente. Al llegar los proyectos reales, añade aquí un bloque
 * `portfolio` con `category: 'inteligencia-artificial'` y, en el hero, el botón
 * secundario «Ver proyectos» apuntando a `#portafolio`. Ojo: en `projects.ts` ya
 * hay un proyecto de relleno con esa categoría (Clínica Vitalis).
 *
 * IMÁGENES: los siete huecos del estudio están en `src/assets/images/ia/`
 * (ver LEEME.md).
 */
export const inteligenciaArtificial: ServicePage = {
  hero: {
    eyebrow: 'Inteligencia artificial',
    title: 'Automatiza tu marketing.',
    highlight: 'Multiplica resultados.',
    lead: 'Implementamos IA real en tu negocio: chatbots que venden, vídeos que se crean solos, automatizaciones que trabajan 24/7 y contenido generado a escala.',
    assurances: [
      'IA real, no una plantilla',
      'Un humano revisa todo antes de publicar',
      'Integrada en WhatsApp, Instagram y tu web',
    ],
    metrics: [
      { value: '80%', label: 'Tiempo ahorrado' },
      { value: '5x', label: 'Más contenido' },
      { value: '24/7', label: 'Activo siempre' },
    ],
    primary: { label: 'Quiero innovar', href: '#auditoria' },
    secondary: { label: 'Ver reels', href: '#reels' },
    visual: 'ai-core',
  },

  ai: {
    race: {
      eyebrow: 'Sin IA vs con IA',
      title: 'Dos formas de trabajar.',
      highlight: 'Una llega antes.',
      description:
        'Lo mismo que haces hoy a mano, hecho por un sistema que no se cansa. Mira la diferencia en cuatro tareas de tu día a día.',
      slowLabel: 'Sin IA',
      fastLabel: 'Con IA',
      rows: [
        {
          topic: 'Atender mensajes',
          slow: 'Responder a mano: horas diarias contestando mensajes repetitivos.',
          fast: 'Un chatbot que nunca duerme: respuestas instantáneas 24/7, con calificación y cierre automáticos.',
        },
        {
          topic: 'Producir vídeo',
          slow: 'Dos vídeos al mes: equipos, locaciones, actores y semanas de producción.',
          fast: 'Más de 30 vídeos al mes: generados en horas, con avatares y edición automática.',
        },
        {
          topic: 'Escribir contenido',
          slow: 'Escribirlo todo a mano: copys, emails y posts dependen del tiempo que tengas.',
          fast: 'Contenido que se genera solo: la IA redacta borradores y el equipo los aprueba y publica.',
        },
        {
          topic: 'Fotografiar producto',
          slow: 'Sesiones de foto costosas, con estudio, fotógrafo y modelos.',
          fast: 'Fotos sin límite: fondos, modelos y escenarios cambiados al instante.',
        },
      ],
      cta: { label: 'Quiero innovar', href: '#auditoria' },
    },

    network: {
      eyebrow: 'Lo que implantamos',
      title: 'Seis IA,',
      highlight: 'un solo sistema.',
      description:
        'No vendemos herramientas sueltas: las conectamos entre sí y a tu negocio, para que lo que una detecta lo ejecute la siguiente.',
      hub: 'Tu negocio',
      leftLabel: 'Atienden y deciden',
      rightLabel: 'Crean a escala',
      services: [
        {
          id: 'chatbots',
          kicker: 'Conversacional',
          title: 'Chatbots inteligentes',
          text: 'Asistentes virtuales que atienden, califican leads y cierran ventas. Integrados en WhatsApp, Instagram y tu web. 24/7.',
        },
        {
          id: 'automatizacion',
          kicker: 'Automatización',
          title: 'Automatización con n8n',
          text: 'Flujos automatizados que conectan tu CRM, email, WhatsApp y redes. Lead nurturing, reportes y más en piloto automático.',
        },
        {
          id: 'analytics',
          kicker: 'Analytics',
          title: 'Análisis predictivo',
          text: 'IA que predice qué clientes van a comprar, cuándo y qué ofrecerles. Campañas optimizadas con datos, no intuición.',
        },
        {
          id: 'video',
          kicker: 'Vídeo IA',
          title: 'Vídeos con IA',
          text: 'Vídeos profesionales con Nano Banana Pro y Higgsfield. Avatares, UGC sintético y anuncios a escala, sin cámaras ni actores.',
        },
        {
          id: 'imagen',
          kicker: 'Imagen IA',
          title: 'Imágenes con IA',
          text: 'Fotos de producto con fondos generados, cambio de modelos y escenarios. Sesiones fotográficas virtuales sin estudio.',
        },
        {
          id: 'contenido',
          kicker: 'Generativo',
          title: 'Contenido a escala',
          text: 'Copys, emails, blogs y guiones generados con IA y refinados por humanos. Producción 10x más rápida sin perder tu voz.',
        },
      ],
    },

    chat: {
      eyebrow: 'Pruébalo',
      title: 'Hazle una pregunta',
      highlight: 'a tu asistente.',
      description:
        'Así conversa un asistente de marca entrenado con tu negocio: contesta al instante, resuelve dudas y lleva la conversación hasta la venta. Toca una pregunta.',
      greeting: '¡Hola! Soy el asistente de tu marca. ¿En qué puedo ayudarte hoy?',
      prompt: 'Elige una pregunta',
      topics: [
        {
          question: '¿Tenéis hueco esta semana?',
          answer: 'Sí, tengo dos huecos libres. ¿Cuál te viene mejor?',
          chips: ['Jueves 17:00', 'Viernes 10:30'],
        },
        {
          question: '¿Cuánto cuesta?',
          answer:
            'Depende de lo que necesites. Cuéntame qué buscas y te preparo una propuesta en un minuto.',
          chips: ['Quiero un presupuesto', 'Hablar con una persona'],
        },
        {
          question: '¿Hacéis envíos?',
          answer: 'Sí, enviamos a toda España. Te mando el seguimiento del pedido por WhatsApp.',
          chips: ['Ver mi pedido'],
        },
      ],
      bullets: [
        'Atiende, califica leads y cierra ventas',
        'Integrado en WhatsApp, Instagram y tu web',
        'Disponible las 24 horas, todos los días',
      ],
      stat: { value: '+462%', label: 'Respuestas automatizadas' },
      note: 'Conversación de ejemplo: el asistente real se entrena con la información de tu negocio.',
    },

    studio: {
      eyebrow: 'Creado con IA',
      title: 'Sin cámaras.',
      highlight: 'Sin estudio. Sin límites.',
      description:
        'Fotos y vídeos profesionales generados con IA y afinados por nuestro equipo: tu misma marca, en tantos escenarios como necesites.',
      image: {
        title: 'Sesiones fotográficas virtuales',
        text: 'Cambia el fondo, el modelo y el escenario de tu producto sin montar un estudio. Elige un escenario:',
        scenes: [
          {
            label: 'Estudio',
            image: 'ia-imagen-estudio',
            alt: 'Producto fotografiado sobre un fondo de estudio minimalista, generado con IA',
          },
          {
            label: 'Naturaleza',
            image: 'ia-imagen-naturaleza',
            alt: 'El mismo producto en un entorno natural con luz de atardecer, generado con IA',
          },
          {
            label: 'Hogar',
            image: 'ia-imagen-hogar',
            alt: 'El mismo producto sobre una encimera de cocina luminosa, generado con IA',
          },
          {
            label: 'Ciudad',
            image: 'ia-imagen-ciudad',
            alt: 'El mismo producto en una calle urbana de noche con luces de neón, generado con IA',
          },
        ],
      },
      video: {
        title: 'Vídeo sin cámaras ni actores',
        text: 'Avatares, UGC sintético y anuncios a escala, generados en horas con Nano Banana Pro y Higgsfield.',
        reels: [
          {
            label: 'Avatar presentador',
            tag: 'Avatar',
            image: 'ia-video-avatar',
            alt: 'Fotograma vertical de un avatar presentador generado con IA',
          },
          {
            label: 'Reseña UGC sintética',
            tag: 'UGC',
            image: 'ia-video-ugc',
            alt: 'Fotograma vertical de una reseña de cliente sintética generada con IA',
          },
          {
            label: 'Anuncio de producto',
            tag: 'Anuncio',
            image: 'ia-video-anuncio',
            alt: 'Fotograma vertical de un anuncio de producto generado con IA',
          },
        ],
      },
      note: 'Ejemplos ilustrativos generados con IA.',
    },

    pipeline: {
      eyebrow: 'Cómo lo implantamos',
      title: 'De tu día a día a un sistema',
      highlight: 'que trabaja solo.',
      description:
        'Cuatro pasos para pasar de tareas manuales a un flujo que se ejecuta solo, medido y con una persona supervisando.',
      steps: [
        {
          title: 'Auditar',
          description:
            'Localizamos las tareas repetitivas que más tiempo te roban y decidimos dónde la IA aporta de verdad y dónde no.',
          deliverable: 'Mapa de automatización',
        },
        {
          title: 'Diseñar',
          description:
            'Dibujamos el flujo completo: qué se conecta con qué (CRM, email, WhatsApp, redes), quién aprueba y qué herramientas usamos.',
          deliverable: 'Flujo diseñado',
        },
        {
          title: 'Construir',
          description:
            'Montamos los chatbots, las automatizaciones en n8n y los flujos de contenido, y los probamos con casos reales antes de encenderlos.',
          deliverable: 'Sistema funcionando',
        },
        {
          title: 'Medir y mejorar',
          description:
            'Lo activamos, medimos las horas ahorradas y los resultados, y afinamos cada mes. Una persona supervisa siempre.',
          deliverable: 'Panel de resultados',
        },
      ],
    },
  },

  reels: {
    eyebrow: 'Portafolio',
    title: 'Reels creados',
    highlight: 'con IA.',
    description:
      'Vídeos que hemos producido para marcas: guion, imágenes, voz y montaje con inteligencia artificial, revisados por una persona antes de publicar. Toca cualquiera para verlo.',
  },

  faq: {
    eyebrow: 'Antes de que preguntes',
    title: 'Las dudas que salen',
    highlight: 'en la primera reunión.',
    items: [
      {
        question: '¿Qué significa «IA real» frente a un chatbot de plantilla?',
        answer:
          'Que el asistente se entrena con la información de tu negocio, se conecta a tus herramientas (CRM, WhatsApp, email…) y hace cosas: califica leads, agenda, cierra ventas. Una plantilla solo responde preguntas frecuentes.',
      },
      {
        question: '¿Necesito saber de tecnología?',
        answer:
          'No. Nosotros diseñamos, montamos y mantenemos el sistema. Tú nos cuentas cómo trabajas y ves los resultados en un panel entendible, sin tocar ningún flujo.',
      },
      {
        question: '¿Qué es n8n y por qué lo usáis?',
        answer:
          'Es la plataforma con la que construimos flujos automáticos que conectan tu CRM, email, WhatsApp y redes sociales. Nos permite montar a medida lo que una herramienta cerrada no hace.',
      },
      {
        question: '¿Los vídeos y las imágenes con IA no se ven falsos?',
        answer:
          'Los generamos con herramientas como Nano Banana Pro y Higgsfield y los refina nuestro equipo. Además, ves cada pieza antes de que salga, y solo se publica lo que apruebas.',
      },
      {
        question: '¿Quién revisa lo que genera la IA?',
        answer:
          'Siempre una persona. La IA genera los borradores y nuestro equipo los aprueba y publica: produces mucho más, sin perder tu voz ni perder el control.',
      },
      {
        question: '¿Qué pasa con los datos de mis clientes?',
        answer:
          'Antes de conectar nada revisamos contigo qué datos toca cada automatización, dónde se guardan y quién accede, incluido lo que exige el RGPD. Usamos solo lo imprescindible.',
      },
      {
        question: '¿Cuánto cuesta?',
        answer:
          'Depende de lo que automatices: un chatbot no es lo mismo que un sistema completo con flujos, contenido y análisis. Tras el mapa de automatización te enviamos una propuesta por escrito, con lo que incluye y el tiempo que te ahorraría.',
      },
    ],
  },

  offer: {
    eyebrow: 'Empieza por aquí',
    title: 'Te decimos qué automatizar,',
    highlight: 'gratis.',
    description:
      'Sin compromiso y sin una presentación comercial de cuarenta minutos. Analizamos tu día a día y te entregamos el mapa de dónde la IA te ahorra más tiempo.',
    bullets: [
      'Revisión de cómo atiendes, produces contenido y haces seguimiento hoy',
      'Tres automatizaciones concretas, con el tiempo que te ahorrarían',
      'Una propuesta de por dónde empezar, con herramientas y plazos',
    ],
    sample: {
      title: 'Mapa de automatización',
      badge: 'Ejemplo',
      subject: 'Negocio de muestra · tunegocio',
      rows: [
        { label: 'Potencial en atención al cliente', score: 8, max: 10 },
        { label: 'Potencial en contenido', score: 7, max: 10 },
        { label: 'Potencial en seguimiento de leads', score: 9, max: 10 },
        { label: 'Potencial en informes', score: 5, max: 10 },
      ],
      verdict: 'Tu equipo pierde horas en lo repetitivo. Ahí es donde la IA rinde primero.',
      footer: '3 automatizaciones detectadas · Entrega en 48 h',
    },
    primary: { label: 'Pedir mi mapa', href: '/contacto' },
    secondary: { label: 'Escribir por WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'Respondemos en menos de 24 horas laborables.',
  },
};
