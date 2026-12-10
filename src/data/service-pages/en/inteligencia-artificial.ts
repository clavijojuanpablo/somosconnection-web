import { CONTACT } from '@data/site';
import type { ServicePage } from '../types';

/** /en/services/artificial-intelligence — English version of `../inteligencia-artificial.ts`. */
export const inteligenciaArtificialEn: ServicePage = {
  hero: {
    eyebrow: 'Artificial intelligence',
    title: 'Automate your marketing.',
    highlight: 'Multiply your results.',
    lead: 'We bring real AI into your business: chatbots that sell, videos that create themselves, automations that work 24/7 and content generated at scale.',
    assurances: ['Real AI, not a template', 'A human reviews everything before it goes live', 'Integrated with WhatsApp, Instagram and your website'],
    metrics: [
      { value: '80%', label: 'Time saved' },
      { value: '5x', label: 'More content' },
      { value: '24/7', label: 'Always on' },
    ],
    primary: { label: 'I want to innovate', href: '#auditoria' },
    secondary: { label: 'See reels', href: '#reels' },
    visual: 'ai-core',
  },

  ai: {
    race: {
      eyebrow: 'Without AI vs with AI',
      title: 'Two ways of working.',
      highlight: 'One gets there first.',
      description:
        'The same things you do by hand today, done by a system that never gets tired. See the difference in four everyday tasks.',
      slowLabel: 'Without AI',
      fastLabel: 'With AI',
      rows: [
        {
          topic: 'Answering messages',
          slow: 'Replying by hand: hours every day answering the same messages.',
          fast: 'A chatbot that never sleeps: instant replies 24/7, with automatic lead scoring and closing.',
        },
        {
          topic: 'Producing video',
          slow: 'Two videos a month: crews, locations, actors and weeks of production.',
          fast: 'More than 30 videos a month: generated in hours, with avatars and automatic editing.',
        },
        {
          topic: 'Writing content',
          slow: 'Writing everything by hand: captions, emails and posts depend on how much time you have.',
          fast: 'Content that writes itself: the AI drafts it and the team approves and publishes it.',
        },
        {
          topic: 'Product photography',
          slow: 'Costly photo shoots, with a studio, a photographer and models.',
          fast: 'Unlimited photos: backgrounds, models and settings changed instantly.',
        },
      ],
      cta: { label: 'I want to innovate', href: '#auditoria' },
    },

    network: {
      eyebrow: 'What we implement',
      title: 'Six AIs,',
      highlight: 'one single system.',
      description:
        'We do not sell standalone tools: we connect them to each other and to your business, so what one detects, the next one acts on.',
      hub: 'Your business',
      leftLabel: 'They serve and decide',
      rightLabel: 'They create at scale',
      services: [
        {
          id: 'chatbots',
          kicker: 'Conversational',
          title: 'Smart chatbots',
          text: 'Virtual assistants that serve customers, score leads and close sales. Integrated with WhatsApp, Instagram and your website. 24/7.',
        },
        {
          id: 'automatizacion',
          kicker: 'Automation',
          title: 'Automation with n8n',
          text: 'Automated workflows connecting your CRM, email, WhatsApp and social media. Lead nurturing, reports and more on autopilot.',
        },
        {
          id: 'analytics',
          kicker: 'Analytics',
          title: 'Predictive analytics',
          text: 'AI that predicts which customers will buy, when and what to offer them. Campaigns optimised with data, not gut feeling.',
        },
        {
          id: 'video',
          kicker: 'AI video',
          title: 'AI videos',
          text: 'Professional videos with Nano Banana Pro and Higgsfield. Avatars, synthetic UGC and ads at scale, without cameras or actors.',
        },
        {
          id: 'imagen',
          kicker: 'AI imagery',
          title: 'AI images',
          text: 'Product photos with generated backgrounds, model and setting swaps. Virtual photo shoots without a studio.',
        },
        {
          id: 'contenido',
          kicker: 'Generative',
          title: 'Content at scale',
          text: 'Captions, emails, blogs and scripts generated with AI and refined by humans. 10x faster production without losing your voice.',
        },
      ],
    },

    chat: {
      eyebrow: 'Try it',
      title: 'Ask your assistant',
      highlight: 'a question.',
      description:
        'This is how a brand assistant trained on your business talks: it answers instantly, resolves questions and takes the conversation all the way to the sale. Tap a question.',
      greeting: 'Hi! I am your brand’s assistant. How can I help you today?',
      prompt: 'Choose a question',
      topics: [
        {
          question: 'Do you have any slots this week?',
          answer: 'Yes, I have two free slots. Which one suits you best?',
          chips: ['Thursday 17:00', 'Friday 10:30'],
        },
        {
          question: 'How much does it cost?',
          answer: 'It depends on what you need. Tell me what you are looking for and I will prepare a proposal in a minute.',
          chips: ['I would like a quote', 'Talk to a person'],
        },
        {
          question: 'Do you deliver?',
          answer: 'Yes, we deliver all over Spain. I will send you the order tracking on WhatsApp.',
          chips: ['See my order'],
        },
      ],
      bullets: [
        'Serves customers, scores leads and closes sales',
        'Integrated with WhatsApp, Instagram and your website',
        'Available 24 hours a day, every day',
      ],
      stat: { value: '+462%', label: 'Automated replies' },
      note: 'Sample conversation: the real assistant is trained on your business information.',
    },

    studio: {
      eyebrow: 'Made with AI',
      title: 'No cameras.',
      highlight: 'No studio. No limits.',
      description:
        'Professional photos and videos generated with AI and fine-tuned by our team: your same brand, in as many settings as you need.',
      image: {
        title: 'Virtual photo shoots',
        text: 'Change your product’s background, model and setting without building a studio. Choose a setting:',
        scenes: [
          { label: 'Studio', image: 'ia-imagen-estudio', alt: 'Product photographed on a minimalist studio background, generated with AI' },
          { label: 'Nature', image: 'ia-imagen-naturaleza', alt: 'The same product in a natural setting with sunset light, generated with AI' },
          { label: 'Home', image: 'ia-imagen-hogar', alt: 'The same product on a bright kitchen worktop, generated with AI' },
          { label: 'City', image: 'ia-imagen-ciudad', alt: 'The same product on an urban street at night with neon lights, generated with AI' },
        ],
      },
      video: {
        title: 'Video without cameras or actors',
        text: 'Avatars, synthetic UGC and ads at scale, generated in hours with Nano Banana Pro and Higgsfield.',
        reels: [
          { label: 'Presenter avatar', tag: 'Avatar', image: 'ia-video-avatar', alt: 'Vertical frame of an AI-generated presenter avatar' },
          { label: 'Synthetic UGC review', tag: 'UGC', image: 'ia-video-ugc', alt: 'Vertical frame of an AI-generated synthetic customer review' },
          { label: 'Product ad', tag: 'Ad', image: 'ia-video-anuncio', alt: 'Vertical frame of an AI-generated product ad' },
        ],
      },
      note: 'Illustrative examples generated with AI.',
    },

    pipeline: {
      eyebrow: 'How we implement it',
      title: 'From your daily routine to a system',
      highlight: 'that works on its own.',
      description:
        'Four steps to go from manual tasks to a workflow that runs itself, measured and with a person supervising.',
      steps: [
        {
          title: 'Audit',
          description:
            'We find the repetitive tasks that steal most of your time and decide where AI really adds value and where it does not.',
          deliverable: 'Automation map',
        },
        {
          title: 'Design',
          description:
            'We draw the full workflow: what connects to what (CRM, email, WhatsApp, social media), who approves and which tools we use.',
          deliverable: 'Designed workflow',
        },
        {
          title: 'Build',
          description:
            'We set up the chatbots, the n8n automations and the content workflows, and test them with real cases before switching them on.',
          deliverable: 'Working system',
        },
        {
          title: 'Measure and improve',
          description:
            'We switch it on, measure the hours saved and the results, and fine-tune every month. A person always supervises.',
          deliverable: 'Results dashboard',
        },
      ],
    },
  },

  reels: {
    eyebrow: 'Portfolio',
    title: 'Reels created',
    highlight: 'with AI.',
    description:
      'Videos we have produced for brands: script, images, voice and editing with artificial intelligence, reviewed by a person before publishing. Tap any of them to watch it (the videos are in Spanish).',
  },

  faq: {
    eyebrow: 'Before you ask',
    title: 'The questions that come up',
    highlight: 'in the first meeting.',
    items: [
      {
        question: 'What does “real AI” mean compared with a template chatbot?',
        answer:
          'It means the assistant is trained on your business information, connects to your tools (CRM, WhatsApp, email…) and actually does things: scores leads, books appointments, closes sales. A template only answers frequently asked questions.',
      },
      {
        question: 'Do I need to know about technology?',
        answer:
          'No. We design, build and maintain the system. You tell us how you work and see the results on an easy-to-read dashboard, without touching any workflow.',
      },
      {
        question: 'What is n8n and why do you use it?',
        answer:
          'It is the platform we use to build automated workflows that connect your CRM, email, WhatsApp and social media. It lets us build custom solutions that a closed tool cannot.',
      },
      {
        question: 'Don’t AI videos and images look fake?',
        answer:
          'We generate them with tools such as Nano Banana Pro and Higgsfield and our team refines them. You also see every piece before it goes out, and only what you approve is published.',
      },
      {
        question: 'Who reviews what the AI generates?',
        answer:
          'Always a person. The AI generates the drafts and our team approves and publishes them: you produce much more without losing your voice or control.',
      },
      {
        question: 'What about my customers’ data?',
        answer:
          'Before connecting anything we review with you what data each automation touches, where it is stored and who has access, including what the GDPR requires. We only use what is strictly necessary.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'It depends on what you automate: a chatbot is not the same as a complete system with workflows, content and analytics. After the automation map we send you a written proposal stating what is included and the time it would save you.',
      },
    ],
  },

  offer: {
    eyebrow: 'Start here',
    title: 'We tell you what to automate,',
    highlight: 'for free.',
    description:
      'No commitment and no forty-minute sales presentation. We analyse your daily routine and hand you a map of where AI saves you the most time.',
    bullets: [
      'A review of how you handle customers, produce content and follow up today',
      'Three concrete automations, with the time they would save you',
      'A proposal for where to start, with tools and timelines',
    ],
    sample: {
      title: 'Automation map',
      badge: 'Sample',
      subject: 'Sample business · yourbusiness',
      rows: [
        { label: 'Customer service potential', score: 8, max: 10 },
        { label: 'Content potential', score: 7, max: 10 },
        { label: 'Lead follow-up potential', score: 9, max: 10 },
        { label: 'Reporting potential', score: 5, max: 10 },
      ],
      verdict: 'Your team loses hours on repetitive work. That is where AI pays off first.',
      footer: '3 automations found · Delivered in 48 h',
    },
    primary: { label: 'Request my map', href: '/contacto' },
    secondary: { label: 'Message us on WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'We reply in under 24 working hours.',
  },
};
