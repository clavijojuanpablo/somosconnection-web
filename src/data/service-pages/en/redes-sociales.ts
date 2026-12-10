import { CONTACT } from '@data/site';
import type { ServicePage } from '../types';
import { redesSociales } from '../redes-sociales';

/** /en/services/social-media — English version of `../redes-sociales.ts` (same structure, same numbers). */
export const redesSocialesEn: ServicePage = {
  hero: {
    eyebrow: 'Social Media Management',
    title: 'Your social media is not a hobby.',
    highlight: 'It is your sales machine.',
    lead: 'Strategy, content and community managed by a full team. Every post has a goal behind it, and at the end of the month we prove it with metrics, not little hearts.',
    assurances: ['No lock-in contract', 'You approve before anything goes live', 'A report with real metrics every month'],
    metrics: [
      { value: '340%', label: 'More organic reach', note: 'Average across our clients' },
      { value: '4.8x', label: 'More engagement', note: 'Against their own baseline' },
      { value: '+12k', label: 'Real followers', note: 'No bots, no phone giveaways' },
    ],
    primary: { label: 'I want my free audit', href: '#auditoria' },
    secondary: { label: 'See real cases', href: '#portafolio' },
    visual: 'social-phone',
  },

  diagnosis: {
    eyebrow: '20-second test',
    title: 'How many of these',
    highlight: 'sound familiar?',
    description: 'Tick the ones that happen on your account. Only you and this page will know.',
    symptoms: [
      { pain: 'I post whenever I remember.', answer: 'We close the month’s calendar before it starts, and you approve it.' },
      { pain: 'I have followers, but nobody asks for prices.', answer: 'They follow you for the content and leave without knowing what you sell.' },
      { pain: 'Every piece is made by someone different, and it shows.', answer: 'We set the identity, tone and templates. Everything goes through them.' },
      { pain: 'Messages pile up unanswered.', answer: 'That is where the sale is lost. They get answered every working day.' },
      { pain: 'I get shown charts I do not understand.', answer: 'One report a month in plain English: what worked and what we are changing.' },
      { pain: 'I look at my competitors and get depressed.', answer: 'They are not more talented than you. They have someone taking care of it.' },
    ],
    scoreTitle: 'Your diagnosis',
    scoreLabel: 'signs ticked',
    idle: 'Tick the ones you recognise. Under each one you will see what we do about it.',
    verdict:
      'None of them is fixed by posting more. The difference between an account that entertains and one that sells is not talent: it is method.',
    cta: { label: 'I want my free audit', href: '#auditoria' },
  },

  deliverables: {
    eyebrow: 'All included',
    title: 'A full team,',
    highlight: 'not just another freelancer.',
    description:
      'A strategist, a designer, a video editor and a community manager working on your account for less than it costs to hire a single person. This is what a month of work looks like.',
    calendar: {
      title: 'The month’s plan',
      note: 'Sample schedule. Yours is adjusted to your sector, your formats and your posting times.',
      legend: [
        { kind: 'reel', label: 'Reel' },
        { kind: 'post', label: 'Post' },
        { kind: 'story', label: 'Stories' },
        { kind: 'report', label: 'Report' },
      ],
      entries: redesSociales.deliverables?.calendar?.entries ?? [],
    },
    pillars: [
      {
        icon: 'target',
        title: 'Strategy',
        summary: 'Before designing anything, we decide what needs to be achieved.',
        items: [
          'Audience and competitor research',
          'Content pillars and tone of voice',
          'Monthly editorial calendar',
          'Goals and metrics for each platform',
        ],
      },
      {
        icon: 'video',
        title: 'Production',
        summary: 'Pieces that stop the scroll and speak your visual language.',
        items: [
          'Graphic design for posts and stories',
          'Edited Reels and vertical video',
          'Captions and scripts written to sell',
          'Adapted to every format and every network',
        ],
      },
      {
        icon: 'chat',
        title: 'Management and growth',
        summary: 'Posting is half the job. The other half is replying.',
        items: [
          'Posting at the times that perform',
          'Replies to comments and messages',
          'Paid campaigns and targeting',
          'Monthly report with insights and adjustments',
        ],
      },
    ],
    footnote: 'Crisis management, creator collaborations or event coverage? That too, when the plan calls for it.',
  },

  platforms: {
    eyebrow: 'Where you should be',
    title: 'Not every network',
    highlight: 'will sell for you.',
    description:
      'We decide with you where the effort is worth it, even if that means closing a profile. These are the ones we master and what each one is for.',
    items: [
      {
        name: 'Instagram',
        icon: 'instagram',
        color: '#e1306c',
        angle: 'The shop window: a curated feed, Reels that reach and stories that keep the relationship going.',
        tags: ['Reels', 'Stories', 'Feed'],
      },
      {
        name: 'TikTok',
        icon: 'tiktok',
        color: '#25f4ee',
        angle: 'Pure reach. Native video to get to people who do not know you exist yet.',
        tags: ['Short video', 'Trends', 'Reach'],
      },
      {
        name: 'Facebook',
        icon: 'facebook',
        color: '#1877f2',
        angle: 'Community and ads. Still the best place to target local advertising.',
        tags: ['Ads', 'Groups', 'Leads'],
      },
      {
        name: 'LinkedIn',
        icon: 'linkedin',
        color: '#0a66c2',
        angle: 'B2B sales. Authority, client cases and contacts who end up signing.',
        tags: ['B2B', 'Authority', 'Contacts'],
      },
      {
        name: 'YouTube',
        icon: 'youtube',
        color: '#ff0000',
        angle: 'Content that lasts. What you upload today will keep bringing you clients two years from now.',
        tags: ['Shorts', 'Long form', 'Search'],
      },
      {
        name: 'WhatsApp Business',
        icon: 'whatsapp',
        color: '#25d366',
        angle: 'The close. From a post to a sales conversation in a single click.',
        tags: ['Catalogue', 'Broadcasts', 'Automation'],
      },
    ],
  },

  process: {
    eyebrow: 'How we work',
    title: 'Your first',
    highlight: '30 days.',
    description:
      'A short process with dates. Within a month your account is already posting with a strategy, and from there it only gets sharper.',
    steps: [
      {
        icon: 'search',
        timing: 'Days 1-3',
        from: 1,
        to: 3,
        title: 'Immersion',
        description:
          'We sit down with you and audit your account, your competitors and who you sell to. We come out with defined goals, tone and content pillars.',
        deliverable: 'Audit + strategy',
      },
      {
        icon: 'calendar',
        timing: 'Days 4-10',
        from: 4,
        to: 10,
        title: 'The month’s plan',
        description:
          'We design the full calendar: topics, formats and posting times. You approve it before absolutely anything is published.',
        deliverable: 'Approved calendar',
      },
      {
        icon: 'video',
        timing: 'Days 11-20',
        from: 11,
        to: 20,
        title: 'Production',
        description:
          'We design the pieces, shoot and edit the videos and write the captions. All in line with your visual identity.',
        deliverable: 'Pieces and videos ready',
      },
      {
        icon: 'send',
        timing: 'Days 21-30',
        from: 21,
        to: 30,
        title: 'Publishing and community',
        description:
          'We post at the times that perform, reply to comments and messages and steer the conversation towards the sale.',
        deliverable: 'An active, looked-after account',
      },
      {
        icon: 'chart',
        timing: 'Every month',
        recurring: true,
        title: 'Analysis and adjustment',
        description:
          'We measure what worked, repeat it and drop what did not. The strategy is corrected with data, not hunches.',
        deliverable: 'Report with decisions',
      },
    ],
  },

  portfolio: {
    eyebrow: 'Portfolio',
    title: 'Accounts that are',
    highlight: 'already growing.',
    description:
      'Real brands whose content, community and campaigns we manage. Tap any of them to see it full size.',
    category: 'redes-sociales',
    cta: { label: 'See the whole portfolio', href: '/portafolio' },
  },

  faq: {
    eyebrow: 'Before you ask',
    title: 'The questions that come up',
    highlight: 'in the first meeting.',
    items: [
      {
        question: 'Is there a minimum contract?',
        answer:
          'No. We work on renewable monthly agreements. If a month stops adding value for you, you say so and we stop: we would rather you stay because it works, not because there is a contract.',
      },
      {
        question: 'Who creates the content, you or me?',
        answer:
          'We do. You bring the knowledge of your business and any material you already have; we bring the strategy, design, video editing and copy. When we need to film with you or at your premises, we arrange it in advance.',
      },
      {
        question: 'Can I review the posts before they go out?',
        answer:
          'Always. You receive the month’s calendar with the pieces and captions, you comment on anything you want changed, and nothing is published without your approval.',
      },
      {
        question: 'How long until I see results?',
        answer:
          'In the first month you notice order and consistency. Reach and engagement usually move between the second and third month. Sales also depend on your offer and how quickly you reply, and we work on that with you too.',
      },
      {
        question: 'Is the ad spend included?',
        answer:
          'Campaign management, creative and optimisation are. The budget paid to the platform is yours, and you decide the amount; we tell you what figure makes sense to start with in your sector.',
      },
      {
        question: 'Do you work with my sector?',
        answer:
          'We have managed accounts in health, food, professional services, non-profits and retail. If your sector is new to us, we study it before proposing anything: you will never receive a template.',
      },
      {
        question: 'How many networks should we be on?',
        answer:
          'The ones where your customers are and that you can sustain with quality. Two well-run accounts perform better than five half-done ones, and in the audit we tell you which ones and why.',
      },
    ],
  },

  offer: {
    eyebrow: 'Start here',
    title: 'We audit your social media',
    highlight: 'for free.',
    description:
      'No commitment and no forty-minute sales presentation. We hand you the diagnosis, you read it and you decide.',
    bullets: [
      'A review of your profile, your content and your direct competitors',
      'Three concrete opportunities you can apply this very week',
      'A proposed content plan for your next month',
    ],
    sample: {
      title: 'Express audit',
      badge: 'Sample',
      subject: 'Sample account · 4,200 followers',
      rows: [
        { label: 'Profile and value proposition', score: 4, max: 10 },
        { label: 'Posting consistency', score: 3, max: 10 },
        { label: 'Formats and variety', score: 6, max: 10 },
        { label: 'Path to purchase', score: 2, max: 10 },
      ],
      verdict: 'The content is fine. What is missing is where it leads.',
      footer: '3 opportunities found · Delivered in 48 h',
    },
    primary: { label: 'Request my audit', href: '/contacto' },
    secondary: { label: 'Message us on WhatsApp', href: CONTACT.whatsappHref, external: true },
    note: 'We reply in under 24 working hours.',
  },
};
