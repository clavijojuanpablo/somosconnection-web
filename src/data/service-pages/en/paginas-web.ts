import { CONTACT } from '@data/site';
import type { ServicePage } from '../types';

/** /en/services/web-design — English version of `../paginas-web.ts` (same structure, same numbers). */
export const paginasWebEn: ServicePage = {
  hero: {
    eyebrow: 'Web development',
    title: 'Your website is not an expense.',
    highlight: 'It is your best salesperson.',
    lead: 'We design websites that work for you 24/7. Every element has a purpose: to attract, persuade and turn visitors into customers.',
    assurances: ['Custom design, no templates', 'Hosting, domain and SSL included', 'You edit the content yourself'],
    metrics: [
      { value: '+69', label: 'Projects' },
      { value: '15', label: 'Days to delivery' },
      { value: '100%', label: 'Guaranteed' },
    ],
    primary: { label: 'I want my website', href: '#auditoria' },
    secondary: { label: 'See projects', href: '#portafolio' },
    visual: 'browser',
  },

  web: {
    beforeAfter: {
      eyebrow: 'Your website today, your website tomorrow',
      title: 'The same website,',
      highlight: 'two outcomes.',
      description:
        'A website does not sell just by being online: it sells by how it loads, how it looks on a phone and where it takes the visitor. Flip the switch.',
      beforeLabel: 'Your website today',
      afterLabel: 'With Somos Connection',
      hint: 'Tap the second option',
      rows: [
        {
          topic: 'Speed',
          before: 'It takes almost 7 seconds to load. Nobody waits that long.',
          after: 'It loads in under 2 seconds. Every slow second costs you customers.',
        },
        {
          topic: 'On mobile',
          before: 'You have to zoom in to read it and the buttons run off the screen.',
          after: 'Perfect on phone, tablet and desktop. No excuses, no errors.',
        },
        {
          topic: 'What you want visitors to do',
          before: 'Four identical buttons, a pop-up and no clear path.',
          after: 'One goal per page and a direct path to getting in touch.',
        },
        {
          topic: 'Google',
          before: 'Not even you can find it by searching for your own business name.',
          after: 'A structure optimised for SEO from day one, not as an afterthought.',
        },
      ],
      cta: { label: 'I want my website', href: '#auditoria' },
    },

    alwaysOn: {
      eyebrow: 'Works 24/7',
      clock: '03:14',
      title: 'You sleep.',
      highlight: 'Your website sells.',
      description:
        'A well-built website informs, answers and captures leads at three in the morning, on bank holidays and while you are in another meeting. That is what it is designed for: to work when you cannot.',
      events: [
        { time: '02:14', icon: 'whatsapp', title: 'New WhatsApp message', detail: '“Do you do custom quotes?”' },
        { time: '03:40', icon: 'mail', title: 'Form received', detail: 'Contact request from your website' },
        { time: '05:12', icon: 'cart', title: 'New order', detail: 'Your shop made a sale while you slept' },
        { time: '07:30', icon: 'search', title: 'Visit from Google', detail: 'Someone found you searching for your service' },
      ],
      note: 'Sample notifications: what a well-built website can do for you, not the results of a specific client.',
      image: 'web-24-7',
    },

    features: {
      eyebrow: 'What is included?',
      title: 'We do not just deliver a website:',
      highlight: 'we deliver a sales tool.',
      description:
        'Design, code, hosting, search optimisation and support in a single project. This is what is inside, working.',
      items: [
        { id: 'design', title: 'Custom design', text: 'No templates. A unique design that reflects your brand and builds trust instantly.' },
        { id: 'speed', title: 'Extreme speed', text: 'It loads in under 2 seconds. Every slow second costs you customers.' },
        { id: 'responsive', title: '100% responsive', text: 'Perfect on phone, tablet and desktop. No excuses, no errors.' },
        { id: 'seo', title: 'Built-in SEO', text: 'A structure optimised so Google can find you. More visibility, more customers.' },
        { id: 'panel', title: 'Management panel', text: 'Edit text, images and products yourself. Without depending on anyone.' },
        { id: 'hosting', title: 'Hosting + domain + SSL', text: 'All managed by us. You do not have to worry about anything technical.' },
        { id: 'integrations', title: 'Integrations', text: 'WhatsApp, forms, Google Analytics and payment gateways. Your website connected to everything.' },
        { id: 'support', title: 'Post-launch support', text: 'We do not disappear after delivery. We stay with you so everything keeps working.' },
      ],
    },

    build: {
      eyebrow: 'Our process',
      title: 'From idea to website',
      highlight: 'in 4 steps.',
      description:
        'No complications. No small print. No surprises. Click through the tabs: each one shows what is being built.',
      hint: 'Your website, fifteen days',
      stages: [
        {
          id: 'diagnostico',
          timing: 'Days 1-2',
          title: 'Diagnosis',
          description:
            'We get to know your business, your audience and what you need your website to achieve. We come out with clear goals and the sitemap.',
          deliverable: 'Goals + structure',
        },
        {
          id: 'diseno',
          timing: 'Days 3-7',
          title: 'UX/UI design',
          description:
            'We create the structure and visual design focused on converting visitors: what each person sees first and where we take them.',
          deliverable: 'Website design',
        },
        {
          id: 'desarrollo',
          timing: 'Days 8-13',
          title: 'Development',
          description:
            'We build your website with clean code, fast and optimised for SEO, with the management panel and integrations already connected.',
          deliverable: 'Working website',
        },
        {
          id: 'lanzamiento',
          timing: 'Days 14-15',
          title: 'Launch',
          description:
            'Your website online, working and ready to receive customers from day one. We take care of the hosting, the domain and the SSL certificate.',
          deliverable: 'Website online',
        },
      ],
      after: {
        title: 'And afterwards, we do not disappear.',
        text: 'Post-launch support is included so everything keeps working.',
      },
    },
  },

  portfolio: {
    eyebrow: 'Portfolio',
    title: 'Websites already working',
    highlight: 'for their clients.',
    description: 'Real sites we have designed and launched. Tap any of them to scroll through the whole page.',
    category: 'paginas-web',
    cta: { label: 'See the whole portfolio', href: '/portafolio' },
  },

  faq: {
    eyebrow: 'Before you ask',
    title: 'The questions that come up',
    highlight: 'in the first meeting.',
    items: [
      {
        question: 'How much does a website cost?',
        answer:
          'It depends on what you need: a brochure website is not the same as an online shop. After the diagnosis we send you a written proposal stating what is included and what is not. No small print.',
      },
      {
        question: 'How long does it take?',
        answer:
          'The reference timeframe is 15 days from diagnosis to launch. It also depends on how quickly we receive your material (copy, logo, photos) and your approvals.',
      },
      {
        question: 'Do you work with templates?',
        answer:
          'No. Every website is custom-designed to reflect your brand and build trust instantly. Your competitors can use the same template too.',
      },
      {
        question: 'Can I edit the website myself?',
        answer:
          'Yes. We hand over a management panel where you can change text, images and products without depending on anyone. For anything trickier, our support is there.',
      },
      {
        question: 'What about hosting, the domain and the SSL certificate?',
        answer:
          'We manage them. You do not have to worry about anything technical: the website goes live secure, with its padlock and working.',
      },
      {
        question: 'What if I sell online?',
        answer:
          'We connect payment gateways and you manage your products from the panel. We define it during the diagnosis so the design is built around the sale.',
      },
      {
        question: 'What happens once the website is live?',
        answer:
          'We do not disappear. You get post-launch support to answer questions and keep everything working, and if your business grows, the website grows with you.',
      },
    ],
  },

  offer: {
    eyebrow: 'Start here',
    title: 'We review your current website',
    highlight: 'for free.',
    description:
      'No commitment and no forty-minute sales presentation. We hand you the review, you read it and you decide. No website yet? We propose the structure of the one you need.',
    bullets: [
      'An analysis of your website: first impression, speed and visibility on Google',
      'Three concrete improvements you can apply this very week',
      'A proposed structure for a website that would help you sell more',
    ],
    sample: {
      title: 'Express review',
      badge: 'Sample',
      subject: 'Sample website · yourbusiness.com',
      rows: [
        { label: 'First impression and design', score: 4, max: 10 },
        { label: 'Loading speed', score: 3, max: 10 },
        { label: 'Visibility on Google', score: 5, max: 10 },
        { label: 'Path to contact', score: 2, max: 10 },
      ],
      verdict: 'The website looks good. What is missing is getting someone to write to you.',
      footer: '3 improvements found · Delivered in 48 h',
    },
    primary: { label: 'Request my review', href: '/contacto' },
    secondary: { label: 'Message us on WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'We reply in under 24 working hours.',
  },
};
