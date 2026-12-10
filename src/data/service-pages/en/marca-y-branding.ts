import { CONTACT } from '@data/site';
import type { ServicePage } from '../types';
import { marcaYBranding } from '../marca-y-branding';

/** Names and traits of the four BrandLab personalities, in the same order as the Spanish ones */
const MOODS_EN = [
  { name: 'Trustworthy', trait: 'Sober, solid, reliable' },
  { name: 'Friendly', trait: 'Warm, human, kind' },
  { name: 'Premium', trait: 'Elegant, exclusive, precise' },
  { name: 'Natural', trait: 'Fresh, lively, honest' },
];

/** /en/services/branding — English version of `../marca-y-branding.ts` (same structure, same colours). */
export const marcaYBrandingEn: ServicePage = {
  hero: {
    eyebrow: 'Brand and branding',
    title: 'Your brand is not a logo.',
    highlight: 'It is how people feel about you.',
    lead: 'We design visual identities that convey trust from the very first contact. From the logo to the last graphic piece, everything communicates professionalism.',
    assurances: [
      'From the logo to the last graphic piece',
      'Files ready for digital and print',
      'Editable presentations in PowerPoint and Keynote',
    ],
    metrics: [
      { value: '+21', label: 'Brands created' },
      { value: '100%', label: 'Reliability' },
      { value: '7', label: 'Active countries' },
    ],
    primary: { label: 'Get a branding quote', href: '#auditoria' },
    visual: 'brand-board',
  },

  brand: {
    iceberg: {
      eyebrow: 'What people see and what they feel',
      title: 'The logo is the tip.',
      highlight: 'The rest is what they remember.',
      description:
        'A logo is seen in a second. What your customers remember, talk about and end up paying for is everything below the waterline.',
      seen: { label: 'What people see', items: ['Logo', 'Colours', 'Typography'] },
      felt: {
        label: 'What people feel',
        layers: [
          { title: 'Trust', text: 'The first thing a customer decides, in seconds: whether you are serious or not.' },
          { title: 'Personality', text: 'Who you are, how you speak and what sets you apart from those selling the same thing.' },
          { title: 'Consistency', text: 'The same brand on the website, the business card, the presentation and every social network.' },
          { title: 'Recall', text: 'Being recognised at first glance, at any size and on any medium.' },
          { title: 'Professionalism', text: 'From the logo to the last graphic piece, everything says the same thing.' },
          { title: 'Evolution', text: 'A living brand changes with you without losing its essence.' },
        ],
      },
    },

    lab: {
      eyebrow: 'Living brand',
      title: 'A brand does not freeze:',
      highlight: 'it adapts.',
      description:
        'The 2026 trend is living brands, not static ones: systems that evolve with your business instead of a PDF that goes out of date. Pick a personality and watch the whole identity readjust.',
      hint: 'Pick a personality',
      moods: marcaYBranding.brand!.lab.moods.map((mood, index) => ({ ...mood, ...MOODS_EN[index] })),
      caption:
        'Illustrative example: the same fictional brand with four personalities. Yours is built from your business, not from a template, and then applied like this without losing consistency.',
    },

    workbench: {
      eyebrow: 'Everything your brand needs',
      title: 'Every piece,',
      highlight: 'with your identity.',
      description: 'Every piece is designed to reflect your brand’s personality with professional consistency.',
      pieces: [
        {
          id: 'logotipos',
          title: 'Logo design',
          text: 'Adaptable, minimalist and memorable logos. Identities that work digitally, in print and at any scale.',
          image: 'branding-logotipos',
          alt: 'A brand logo on a surface, with its geometric construction',
        },
        {
          id: 'tarjetas',
          title: 'Business cards',
          text: 'Cards that leave a mark. Premium design with special finishes, ready for professional printing.',
          image: 'branding-tarjetas',
          alt: 'Business cards with special finishes on a table',
        },
        {
          id: 'brochures',
          title: 'Brochures and catalogues',
          text: 'Editorial pieces that sell for you. Design that guides the reader and turns interest into action.',
          image: 'branding-brochures',
          alt: 'A trifold brochure and a catalogue open, with editorial design',
        },
        {
          id: 'portafolios',
          title: 'Professional portfolios',
          text: 'Present your work with impact. Editorial design that showcases your projects and closes more deals.',
          image: 'branding-portafolios',
          alt: 'A professional portfolio open on a double-page spread of projects',
        },
        {
          id: 'presentaciones',
          title: 'Corporate presentations',
          text: 'High-impact decks for pitches, sales or meetings. Editable templates in PowerPoint and Keynote.',
          image: 'branding-presentaciones',
          alt: 'Slides from a corporate presentation on a screen',
        },
        {
          id: 'sistemas',
          title: 'Adaptable brand systems',
          text: 'Flexible identities that evolve with your business. The 2026 trend: living brands, not static ones.',
          image: 'branding-sistemas',
          alt: 'Variations of the same identity in different colours and formats',
        },
      ],
      note: 'The images are illustrative mockups of each type of piece.',
    },

    book: {
      eyebrow: 'How it is built',
      title: 'Your brand guidelines,',
      highlight: 'page by page.',
      description:
        'Five chapters, from listening to you to handing over a brand ready to use. Each one ends with something you can see and approve.',
      pages: [
        {
          title: 'Listen',
          description: 'We sit down with you: your business, your audience, your competitors and how you want people to feel about you.',
          deliverable: 'Brand brief',
        },
        {
          title: 'Explore',
          description: 'Moodboards, references and creative routes. You choose a direction before anything final is drawn.',
          deliverable: 'Moodboard and routes',
        },
        {
          title: 'Design',
          description: 'Logo, palette and typography, tested at any scale and in digital and print.',
          deliverable: 'Visual identity',
        },
        {
          title: 'Apply',
          description: 'The brand on real pieces: business cards, brochures, presentations and social media.',
          deliverable: 'Applied pieces',
        },
        {
          title: 'Deliver',
          description: 'The brand guidelines and all the files ready, so the identity stays the same whoever uses it.',
          deliverable: 'Guidelines + files',
        },
      ],
    },
  },

  faq: {
    eyebrow: 'Before you ask',
    title: 'The questions that come up',
    highlight: 'in the first meeting.',
    items: [
      {
        question: 'Do you create the brand from scratch, or can I update the one I have?',
        answer:
          'Both. We create your brand image from scratch or refresh it: in the diagnosis we look at what to keep and what no longer represents you.',
      },
      {
        question: 'What exactly does a branding project include?',
        answer:
          'It depends on what you need: just the logo, a complete identity or a system with all its pieces (business cards, brochures, portfolio, presentations). We put it in writing before we start.',
      },
      {
        question: 'What files do I receive?',
        answer:
          'Adaptable logos, ready for digital and print and at any scale; the applied pieces prepared for professional printing; and the presentations as editable templates in PowerPoint and Keynote.',
      },
      {
        question: 'What is a “living brand”?',
        answer:
          'An identity designed as a system rather than a standalone logo: its colours, shapes and tone adapt to every medium and evolve with your business without losing consistency. It is the 2026 trend, as opposed to static brands.',
      },
      {
        question: 'Can I have my say during the process?',
        answer:
          'You should. You choose the direction from a moodboard before anything final is designed, and you review each chapter before we move on to the next.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'It depends on the scope: a logo does not cost the same as a complete identity with all its pieces. After the diagnosis we send you a written proposal stating what is included and what is not.',
      },
      {
        question: 'Do you work with brands from other countries?',
        answer:
          'Yes. The work is remote and we are currently active in seven countries, so meetings and deliveries adapt to your time zone.',
      },
    ],
  },

  offer: {
    eyebrow: 'Start here',
    title: 'We review your brand',
    highlight: 'for free.',
    description:
      'No commitment and no forty-minute sales presentation. We hand you the review, you read it and you decide. No brand yet? We tell you where to start.',
    bullets: [
      'An analysis of your current identity: consistency, personality and first impression',
      'Three concrete improvements you can apply this very week',
      'A proposal for how to evolve the brand without losing what already works',
    ],
    sample: {
      title: 'Brand review',
      badge: 'Sample',
      subject: 'Sample brand · yourbrand',
      rows: [
        { label: 'Consistency across media', score: 3, max: 10 },
        { label: 'Personality and differentiation', score: 4, max: 10 },
        { label: 'Logo legibility', score: 6, max: 10 },
        { label: 'Trust at first sight', score: 5, max: 10 },
      ],
      verdict: 'The logo works. What is missing is for it to look the same everywhere.',
      footer: '3 improvements found · Delivered in 48 h',
    },
    primary: { label: 'Request my review', href: '/contacto' },
    secondary: { label: 'Message us on WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'We reply in under 24 working hours.',
  },
};
