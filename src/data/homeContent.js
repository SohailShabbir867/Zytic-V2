import discover from '../assets/process/discover.webp';
import design from '../assets/process/design.webp';
import build from '../assets/process/build.webp';
import launch from '../assets/process/launch.webp';

export const HERO_CONTENT = {
  headlineTop: 'Software that works',
  headlineAccent: 'the way you do.',
  subtitle:
    'Custom CRMs, AI agents, automations, SaaS products and graphic design built for growing marketing agencies.',
  ctaLabel: 'Book a discovery call',
};

export const SERVICES = [
  {
    id: 'crm',
    number: '01',
    title: 'Marketing Agency CRMs',
    summary:
      'Replace bloated generic CRMs with a pipeline tailored to retainers, ad-spend attribution, client onboarding, and live deliverables.',
    highlights: [
      'Custom deal stages & retainer billing',
      'White-label client portals',
      'Meta, Google & Stripe live sync',
    ],
  },
  {
    id: 'ai-agents',
    number: '02',
    title: 'AI Agents & Automations',
    summary:
      'Deploy autonomous agents that qualify inbound leads in seconds, chase approvals, generate client ROAS briefs, and update your CRM automatically.',
    highlights: [
      '24/7 AI lead qualification & booking',
      'Automated weekly client reporting',
      'Slack, HubSpot, Make & webhook ops',
    ],
  },
  {
    id: 'saas',
    number: '03',
    title: 'Custom SaaS Software',
    summary:
      'Turn your agency playbook into a recurring software product. We architect, build, and ship full-stack multi-tenant web applications.',
    highlights: [
      'Multi-tenant auth & role permissions',
      'Subscription billing & analytics',
      'Fast React, Node & cloud backends',
    ],
  },
  {
    id: 'design',
    number: '04',
    title: 'Graphic & Brand Design',
    summary:
      'Sharp visual identity, conversion-focused ad creatives, pitch decks, and product interfaces that make your agency and clients stand out.',
    highlights: [
      'Brand systems & visual guidelines',
      'High-converting ad & social kits',
      'Figma UI design systems & decks',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Discover & Plan',
    image: discover,
    description: 'We map how your team works and choose which steps to simplify first.',
    duration: 'Week 1',
    details: 'We follow a real project from the first client request to delivery. Your team shows us where work slows down and which decisions need a person.',
    deliverables: ['A map of your current workflow', 'A list of tools and data to connect', 'A first release plan with clear priorities'],
  },
  {
    title: 'Design & Test',
    image: design,
    description: 'Your team tries a clickable prototype and helps shape every screen.',
    duration: 'Week 2',
    details: 'We design the screens around tasks your team performs every day. You try a real scenario, such as approving a client brief, and we refine the flow before development.',
    deliverables: ['Desktop and mobile layouts', 'An interactive prototype', 'Revised screens based on team feedback'],
  },
  {
    title: 'Build & Integrate',
    image: build,
    description: 'We connect your tools and release new features each week for your team to test.',
    duration: 'Weeks 3–5',
    details: 'We build the software in small releases and connect the systems you already use. Each week, your team can try the latest version and check that the right data reaches each tool.',
    deliverables: ['A working test environment', 'Connected apps and automated workflows', 'Weekly feature demos and integration checks'],
  },
  {
    title: 'Launch & Train',
    image: launch,
    description: 'We launch your software, train your team and help onboard your first clients.',
    duration: 'Week 6+',
    details: 'We review permissions and data with you before going live. After launch, we walk your team through the new workflow and help resolve issues as clients get started.',
    deliverables: ['Your live workspace', 'Team walkthroughs and a setup guide', 'Source files and handover notes'],
  },
];
