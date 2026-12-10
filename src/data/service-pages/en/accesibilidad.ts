import { CONTACT } from '@data/site';
import type { ServicePage } from '../types';

/**
 * /en/services/accessibility — English version of `../accesibilidad.ts`.
 * The same pending client checks apply (unsourced figures, legal claims, the illustrative install line).
 */
export const accesibilidadEn: ServicePage = {
  hero: {
    eyebrow: 'Accessibility',
    title: 'Your website should work',
    highlight: 'for everyone.',
    lead: '95.9% of websites are not accessible. We make sure yours is: legal compliance, real inclusion and our own widget that transforms every user’s experience.',
    assurances: [
      'Audit against WCAG 2.2 AA',
      'Our own widget, running on this very website',
      'Works with screen readers and keyboards',
    ],
    metrics: [
      { value: '95.9%', label: 'Of websites not accessible' },
      { value: 'AA', label: 'WCAG 2.2' },
      { value: '1 line', label: 'For the widget' },
    ],
    primary: { label: 'I want to be accessible', href: '#auditoria' },
    secondary: { label: 'Try the widget', href: '#a11y-widget' },
    visual: 'a11y-widget',
  },

  access: {
    reality: {
      eyebrow: 'The reality',
      title: 'Out of every 100 websites,',
      highlight: '96 fail.',
      description:
        'Basic accessibility (contrast, alternative text, forms, keyboard) is still missing from almost every website. This is a typical website, scanned a hundred times.',
      pass: 4,
      waffleLabel: 'Websites scanned',
      stats: [
        { value: '5,114', label: 'ADA lawsuits in 2025', note: 'United States' },
        { value: '1.3 bn', label: 'People with disabilities shut out of many websites' },
        { value: '$100', label: 'Return for every $1 invested in accessibility' },
      ],
      source: 'Figures from the current Somos Connection website; their source must be cited before publishing.',
    },

    lab: {
      eyebrow: 'Our widget',
      title: 'Our widget.',
      highlight: 'Your competitive edge.',
      description:
        'A button in the corner of your website that lets each person adapt it to how they see, read and browse. It is already working on this one: look at the bottom left.',
      features: [
        'Installs on your website with a single line of code',
        'Adjusts typography, contrast and spacing',
        'Works with screen readers',
        'Full keyboard navigation',
        'Customisable with your brand colours',
      ],
      install: {
        title: 'A single line',
        line: '<script src="…/accessibility.js" defer></script>',
        note: 'Illustrative example of the approach: you receive the real address when you sign up.',
      },
      cta: { label: 'Open this website’s widget', href: '#a11y-widget' },
      shortcut: 'Also with Alt + A from any page.',
      sandbox: {
        hint: 'Switch them on and see how this sample website changes',
        options: [
          { id: 'size', label: 'Large text' },
          { id: 'contrast', label: 'High contrast' },
          { id: 'font', label: 'Readable font' },
          { id: 'spacing', label: 'More spacing' },
          { id: 'links', label: 'Highlight links' },
          { id: 'guide', label: 'Reading guide' },
        ],
        brand: 'Aurora Clinic',
        heading: 'Book your appointment today',
        text: 'We look after your health with a friendly team and no waiting lists. Browse our treatments and choose the time that suits you best; we will confirm your appointment by message within minutes.',
        link: 'Discover our treatments',
        button: 'Book now',
        legal: 'Opening hours: Monday to Friday, 9:00 to 18:00 · Legal notice',
      },
    },

    reader: {
      eyebrow: 'Put yourself in their shoes',
      title: 'This is how a screen reader',
      highlight: 'reads your website.',
      description:
        'A blind person does not see the button, the logo or the form: they hear them. If the code does not say what they are, what they hear makes no sense. It is the first thing we fix.',
      beforeLabel: 'Your website today',
      afterLabel: 'With accessibility',
      items: [
        { kind: 'logo', before: 'Image, logo-final-v3-copy.png', after: 'Aurora Clinic logo, link to the home page' },
        {
          kind: 'link',
          ui: 'Read more',
          before: 'Link, read more. Link, read more. Link, read more.',
          after: 'Link, read more about orthodontics',
        },
        { kind: 'button', before: 'Button', after: 'Button, send message' },
        { kind: 'field', before: 'Edit text', after: 'Edit text, full name, required' },
      ],
      note: 'Sample transcript of how a screen reader sounds on a website without and with accessible labels.',
    },

    layers: {
      eyebrow: 'Accessibility from start to finish',
      title: 'Four layers,',
      highlight: 'one website for everyone.',
      description:
        'The widget helps each person adapt the website, but it does not replace fixing the code. That is why we pair it with everything else.',
      layers: [
        {
          id: 'auditoria',
          kicker: 'Audit',
          title: 'Web audit and remediation',
          text: 'We analyse your whole site against WCAG 2.2 AA. We identify every barrier and fix it in the code.',
          points: ['Full analysis against WCAG 2.2 AA', 'Every barrier identified', 'Fixed directly in the code'],
        },
        {
          id: 'legal',
          kicker: 'Legal',
          title: 'Legal and regulatory consulting',
          text: 'We guide you through compliance with the ADA, the EAA, Section 508 and local legislation.',
          points: ['ADA and Section 508', 'EAA (European Accessibility Act)', 'Local legislation', 'Protection against lawsuits'],
        },
        {
          id: 'contenido',
          kicker: 'Content',
          title: 'Accessible content',
          text: 'PDFs, subtitled videos, audio description, alternative text and plain language.',
          points: ['Accessible PDFs', 'Subtitled videos', 'Audio description', 'Alternative text', 'Plain language'],
        },
        {
          id: 'monitor',
          kicker: 'Monitoring',
          title: 'Ongoing monitoring',
          text: 'Regular scans and automatic validation, so your website stays accessible as it changes.',
          points: ['Regular scans', 'Automatic validation'],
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
        question: 'Is installing a widget enough?',
        answer:
          'No, and it is worth saying clearly. The widget lets each person adapt the website (text, contrast, spacing…), but it does not fix what is wrong in the code: images without descriptions, unlabelled forms or navigation that is impossible with a keyboard. That is why we combine it with the audit and remediation.',
      },
      {
        question: 'What is WCAG 2.2 AA?',
        answer:
          'It is the international web accessibility standard, and level AA is the one regulations usually require. We audit your website against it, point by point, and tell you what fails and how to fix it.',
      },
      {
        question: 'Am I required to comply?',
        answer:
          'It depends on your activity and where you operate: in the European Union, the European Accessibility Act (EAA) covers many digital services, and in the United States the ADA and Section 508 apply. In the audit we tell you what affects you.',
      },
      {
        question: 'How is the widget installed?',
        answer:
          'With a single line of code on your website. You can customise it with your brand colours, and it works with screen readers and full keyboard navigation.',
      },
      {
        question: 'Can I try it before deciding?',
        answer:
          'It is right in front of you: the button at the bottom left is the widget, working on this very website. Open it, change the contrast or the text size and see how it responds.',
      },
      {
        question: 'What if my website changes after the audit?',
        answer:
          'That is what ongoing monitoring is for: regular scans and automatic validation to catch any new barrier before it reaches your users.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'It depends on the size of your website and what needs fixing. After the audit we send you a written proposal stating what is included and what is not.',
      },
    ],
  },

  offer: {
    eyebrow: 'Start here',
    title: 'We audit your website’s accessibility',
    highlight: 'for free.',
    description:
      'No commitment and no forty-minute sales presentation. We hand you the report, you read it and you decide. No website yet? We explain what to keep in mind from the design stage.',
    bullets: [
      'A review of your website against the basic WCAG 2.2 AA criteria',
      'Three concrete barriers you can fix this very week',
      'A proposal for how to comply with the regulations that affect you',
    ],
    sample: {
      title: 'Express audit',
      badge: 'Sample',
      subject: 'Sample website · yourbusiness.com',
      rows: [
        { label: 'Colour contrast', score: 5, max: 10 },
        { label: 'Alternative text', score: 3, max: 10 },
        { label: 'Forms and labels', score: 4, max: 10 },
        { label: 'Keyboard navigation', score: 2, max: 10 },
      ],
      verdict: 'The website looks good. What fails is what you cannot see: what people who cannot use a mouse or their sight need.',
      footer: '3 barriers found · Delivered in 48 h',
    },
    primary: { label: 'Request my audit', href: '/contacto' },
    secondary: { label: 'Message us on WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'We reply in under 24 working hours.',
  },
};
