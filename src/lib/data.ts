import type {
  Service,
  TradeGradient,
  HowItWorksCard,
  FAQItem,
  StatItem,
  MarqueeItem,
  FooterCopy,
} from './types';
import { APP_ROUTES } from './appRoutes';

// ── Services / Trade Categories ───────────────────────────────
export const SERVICES: Service[] = [
  { id: 'electrician', label: 'Electrician',       icon: 'Zap'         },
  { id: 'plumber',     label: 'Plumber',            icon: 'Droplets'    },
  { id: 'ac',          label: 'AC Technician',      icon: 'Snowflake'   },
  { id: 'cctv',        label: 'CCTV Installation',  icon: 'Camera'      },
  { id: 'carpenter',   label: 'Carpenter',           icon: 'Hammer'      },
  { id: 'painter',     label: 'Painter',             icon: 'Paintbrush'  },
  { id: 'mason',       label: 'Mason',               icon: 'HardHat'     },
  { id: 'welder',      label: 'Welder',              icon: 'Flame'       },
  { id: 'appliance',   label: 'Appliance Repair',    icon: 'WashingMachine' },
  { id: 'solar',       label: 'Solar Installation',  icon: 'Sun'         },
  { id: 'cleaning',    label: 'Cleaning Services',   icon: 'Sparkles'    },
  { id: 'pest',        label: 'Pest Control',        icon: 'Bug'         },
  { id: 'locksmith',   label: 'Locksmith',           icon: 'Lock'        },
  { id: 'geyser',      label: 'Geyser Repair',       icon: 'Thermometer' },
];

// ── Trade Gradients ───────────────────────────────────────────
export const TRADE_GRADIENTS: Record<string, TradeGradient> = {
  electrician: { from: '#FB8C00', to: '#C2410C' },
  plumber:     { from: '#0D47A1', to: '#38BDF8' },
  ac:          { from: '#06B6D4', to: '#0D47A1' },
  cctv:        { from: '#7C3AED', to: '#0D47A1' },
  carpenter:   { from: '#92400E', to: '#FB8C00' },
  painter:     { from: '#9D174D', to: '#DB2777' },
  mason:       { from: '#2E7D32', to: '#1F6F31' },
  welder:      { from: '#374151', to: '#111827' },
  appliance:   { from: '#0F766E', to: '#155E75' },
  solar:       { from: '#F59E0B', to: '#0D47A1' },
  cleaning:    { from: '#06B6D4', to: '#2E7D32' },
  pest:        { from: '#365314', to: '#2E7D32' },
  locksmith:   { from: '#7C2D12', to: '#FB8C00' },
  geyser:      { from: '#0EA5E9', to: '#0D47A1' },
};

// ── Worker Counts ─────────────────────────────────────────────
export const TRADE_WORKER_COUNTS: Record<string, number> = {
  electrician: 234,
  plumber:     187,
  ac:          142,
  carpenter:    98,
  painter:     156,
  mason:        76,
  cctv:         91,
  welder:       64,
  appliance:   119,
  solar:        58,
  cleaning:    203,
  pest:         82,
  locksmith:    47,
  geyser:       69,
};

// ── How It Works Cards ────────────────────────────────────────
export const HOW_IT_WORKS_CARDS: HowItWorksCard[] = [
  {
    number: '01',
    title:  'Post the work clearly',
    body:   'Clients pick a service, city, area, and time. No price guessing, no bargaining setup.',
  },
  {
    number: '02',
    title:  'KarobarLink sets the price',
    body:   'Every service has a fixed platform rate. Workers express interest at that rate; clients choose by trust signals.',
  },
  {
    number: '03',
    title:  'Choose verified help nearby',
    body:   'Ratings, distance, availability, badges, and response time help clients make a confident choice.',
  },
];

// ── Stats ─────────────────────────────────────────────────────
export const STATS: StatItem[] = [
  { value: 3200,              suffix: '+',      label: 'Verified workers across Pakistan' },
  { value: SERVICES.length,   suffix: '',       label: 'Trade categories supported'       },
  { value: 4,                 suffix: ' cities', label: 'Live now — more rolling out monthly' },
];

// ── Cities Marquee ────────────────────────────────────────────
export const MARQUEE_CITIES: MarqueeItem[] = [
  { label: 'Karachi'              },
  { label: 'Lahore'               },
  { label: 'Islamabad'            },
  { label: 'Rawalpindi'           },
  { label: 'Hyderabad — coming soon', soon: true },
  { label: 'Faisalabad — coming soon', soon: true },
  { label: 'Multan — coming soon',     soon: true },
];

// ── FAQs ──────────────────────────────────────────────────────
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-karobarlink',
    question: 'What is KarobarLink?',
    answer: 'KarobarLink is a platform that connects skilled individuals like electricians, plumbers, AC technicians, and other service providers with real service opportunities. Right now, we\'re collecting interest and preparing verified profiles for launch.',
  },
  {
    id: 'is-live',
    question: 'Is KarobarLink live yet?',
    answer: 'Not fully. We\'re currently in the pre-launch phase, where skilled professionals can register their details. Once the platform launches, registered users will be activated first.',
  },
  {
    id: 'why-register-early',
    question: 'Why should I register before launch?',
    answer: 'Early registration helps us organize skilled professionals by city and skill, prioritize verified and ready workers, and activate you faster once jobs and training go live. It also ensures you don\'t miss opportunities when KarobarLink opens in your area.',
  },
  {
    id: 'documents-required',
    question: 'Do I need to upload documents or certificates now?',
    answer: 'No. There are no documents or uploads required at this stage. Verification and certifications will be handled later, once the platform is live.',
  },
  {
    id: 'registration-fee',
    question: 'Is there any registration fee?',
    answer: 'No. Registering your interest on KarobarLink is completely free during the pre-launch phase.',
  },
  {
    id: 'how-get-work',
    question: 'How will KarobarLink help me get work?',
    answer: 'KarobarLink is designed to match skilled workers with nearby service requests, reduce time wasted finding clients, and connect you with people who actually need your services. Once live, you\'ll be notified when work opportunities or training become available.',
  },
  {
    id: 'phone-sharing',
    question: 'Will my phone number be shared publicly?',
    answer: 'No. Your contact information is kept private and secure. You\'ll only be contacted by KarobarLink for onboarding, updates, or activation — based on your consent.',
  },
  {
    id: 'need-training',
    question: 'I\'m skilled but need training. Can I still register?',
    answer: 'Yes. KarobarLink is also building training pathways for individuals who want to improve or formalize their skills. You can register now and indicate that you\'re interested in training.',
  },
  {
    id: 'cities-supported',
    question: 'Which cities does KarobarLink support?',
    answer: 'We\'re launching city by city. You can register from any city, and we\'ll notify you as soon as KarobarLink becomes active in your area.',
  },
  {
    id: 'registration-time',
    question: 'How long does registration take?',
    answer: 'Usually 2–3 minutes. We only ask for essential information to keep things simple and respectful of your time.',
  },
  {
    id: 'after-registration',
    question: 'What happens after I register?',
    answer: 'After registering, your details are securely stored, our team organizes profiles by skill and location, you\'ll receive updates via WhatsApp or SMS, and you\'ll be notified when your account is activated at launch.',
  },
  {
    id: 'businesses-register',
    question: 'Can companies or businesses register?',
    answer: 'Yes, but at a later stage. Right now, KarobarLink is focusing on onboarding skilled professionals. Business onboarding will open soon.',
  },
  {
    id: 'only-technicians',
    question: 'Is KarobarLink only for technicians?',
    answer: 'Primarily yes — electricians, plumbers, AC technicians, CCTV installers, and similar trades. However, the platform will expand to other service roles over time.',
  },
  {
    id: 'who-behind',
    question: 'Who is behind KarobarLink?',
    answer: 'KarobarLink is being built by a local team focused on organizing Pakistan\'s service industry through skills, structure, and technology — starting with the people who do the actual work.',
  },
];

// ── Footer Copy ───────────────────────────────────────────────
export const FOOTER_COPY: FooterCopy = {
  en: {
    paragraph: "Managed crews for offices and verified experts for homes across Islamabad and Rawalpindi, with a real career path for the people who do the work.",
    built:     '© 2026 KarobarLink (SMC-Private) Limited · Built in Pakistan 🇵🇰',
    columns: [
      {
        title: 'For workers',
        links: [
          { label: 'Get verified',    href: APP_ROUTES.onboardingCandidate },
          { label: 'Browse jobs',     href: APP_ROUTES.dashboardCandidate  },
          { label: 'Earnings',        href: APP_ROUTES.dashboardCandidate  },
          { label: 'Worker app',      href: APP_ROUTES.registerCandidate   },
        ],
      },
      {
        title: 'For clients',
        links: [
          { label: 'Find a worker',      href: APP_ROUTES.registerClient   },
          { label: 'Client dashboard',   href: APP_ROUTES.dashboardClient  },
          { label: 'Client onboarding',  href: APP_ROUTES.onboardingClient },
          { label: 'Post a job',         href: APP_ROUTES.createJob        },
        ],
      },
      {
        title: 'Business',
        links: [
          { label: 'Agencies',       href: APP_ROUTES.registerBusiness },
          { label: 'AI assistant',   href: APP_ROUTES.aiAssistant      },
          { label: 'Job listings',   href: APP_ROUTES.clientJobs       },
          { label: 'Contact sales',  href: '/contact-sales'            },
        ],
      },
      {
        title: 'Trust',
        links: [
          { label: 'Experts', href: '/experts' },
          { label: 'Articlenama',  href: '/articlenama'  },
          { label: 'KYC process',  href: '/kyc-process'  },
          { label: 'Privacy',      href: '/privacy'      },
          { label: 'Terms',        href: '/terms'        },
          { label: 'Help center',  href: '/help-center'  },
        ],
      },
    ],
  },
  ur: {
    paragraph: 'Islamabad aur Rawalpindi mein offices ke liye managed crews, gharon ke liye verified kaarigar, aur kaam karne walon ke liye asal career.',
    built:     '© 2026 KarobarLink (SMC-Private) Limited · Pakistan mein bana 🇵🇰',
    columns: [
      {
        title: 'Workers ke liye',
        links: [
          { label: 'Verified banein', href: APP_ROUTES.onboardingCandidate },
          { label: 'Jobs dekhein',    href: APP_ROUTES.dashboardCandidate  },
          { label: 'Kamai',           href: APP_ROUTES.dashboardCandidate  },
          { label: 'Worker app',      href: APP_ROUTES.registerCandidate   },
        ],
      },
      {
        title: 'Clients ke liye',
        links: [
          { label: 'Worker dhoondein',    href: APP_ROUTES.registerClient   },
          { label: 'Client dashboard',    href: APP_ROUTES.dashboardClient  },
          { label: 'Client signup',       href: APP_ROUTES.onboardingClient },
          { label: 'Job post karein',     href: APP_ROUTES.createJob        },
        ],
      },
      {
        title: 'Karobar ke liye',
        links: [
          { label: 'Agencies',      href: APP_ROUTES.registerBusiness },
          { label: 'AI assistant',  href: APP_ROUTES.aiAssistant      },
          { label: 'Job listings',  href: APP_ROUTES.clientJobs       },
          { label: 'Sales se baat', href: '/contact-sales'            },
        ],
      },
      {
        title: 'Bharosa',
        links: [
          { label: 'Experts', href: '/experts' },
          { label: 'Articlenama', href: '/articlenama' },
          { label: 'KYC ka tareeqa', href: '/kyc-process' },
          { label: 'Privacy policy', href: '/privacy'     },
          { label: 'Sharait',     href: '/terms'       },
          { label: 'Madad',       href: '/help-center' },
        ],
      },
    ],
  },
};
