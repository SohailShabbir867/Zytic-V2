export const SERVICE_DETAILS = [
  {
    id: 'crm',
    number: '01',
    title: 'Marketing Agency CRMs',
    tagline: 'Your sales and delivery teams share one client record.',
    description:
      'Track deals, retainers and campaign performance in a dashboard built around your process. Give clients their own view of open approvals and results.',
    timeline: '3–5 weeks',
    deliverables: [
      'Custom lead-to-retainer pipeline & automated stage triggers',
      'Client health pacing & lead target trackers',
      'Built-in approval queues, tasks & invoice sync',
      'Meta Ads, Google Ads, HubSpot & Stripe integrations',
    ],
    outcomes: [
      { value: '3.2×', label: 'Faster client onboarding' },
      { value: '14 hrs', label: 'Saved per AM weekly' },
      { value: '0', label: 'Per-seat SaaS lock-in' },
    ],
  },
  {
    id: 'saas',
    number: '02',
    title: 'Website & SaaS Platforms',
    tagline: 'Turn a repeatable service into a product.',
    description:
      'We design and build responsive websites, subscription products and white-label portals. Each client gets the right permissions and a workspace that feels like your brand.',
    timeline: '4–8 weeks',
    deliverables: [
      'Multi-tenant architecture with role-based permissions',
      'Custom client domains & white-label branding engine',
      'Live attribution dashboards & automated PDF exports',
      'Stripe subscription billing, webhooks & analytics',
    ],
    outcomes: [
      { value: '99.98%', label: 'Production uptime target' },
      { value: '4.8×', label: 'Client portal engagement' },
      { value: '100%', label: 'Full source code ownership' },
    ],
  },
  {
    id: 'ai-agents',
    number: '03',
    title: 'AI Agents & Automations',
    tagline: 'Keep routine work moving between your apps.',
    description:
      'We connect your tools with n8n and AI agents. Choose which updates run automatically and which need your team’s approval before they go out.',
    timeline: '1–3 weeks',
    deliverables: [
      '24/7 AI SDR agent that enriches, qualifies & books calls',
      'Automated weekly client ROAS summaries to Slack & email',
      'n8n webhook pipelines connecting Meta, CRM & Cal.com',
      'Guardrails, retry logs & instant manual override',
    ],
    outcomes: [
      { value: '< 45s', label: 'Inbound lead reply time' },
      { value: '164 hrs', label: 'Monthly team hours saved' },
      { value: '99.4%', label: 'Workflow execution SLA' },
    ],
  },
  {
    id: 'graphic-design',
    number: '04',
    title: 'Graphic & Brand Design',
    tagline: 'One recognizable identity across every client touchpoint.',
    description:
      'We turn your positioning into a visual system your team can use in pitches, paid campaigns and product interfaces. You get editable templates alongside the finished designs.',
    timeline: '2–4 weeks',
    deliverables: [
      'Logo system, geometric grid & full brand guidelines',
      'Performance ad creative packs (Meta, LinkedIn, Stories)',
      'Reusable Figma component library & design tokens',
      'High-converting agency sales decks & case study templates',
    ],
    outcomes: [
      { value: '24+', label: 'Ad variants per campaign kit' },
      { value: '2.1×', label: 'Higher pitch-to-close rate' },
      { value: '100%', label: 'Editable Figma source files' },
    ],
  },
];

export const AGENCY_PLAYBOOKS = [
  {
    id: 'paid-media',
    label: 'Performance & Paid Media',
    serviceIds: ['crm', 'saas', 'ai-agents'],
    headline: 'Connect ad spend directly to CRM deals and automated client recaps.',
    summary:
      'Built for Meta, Google, and TikTok ad agencies tired of manually stitching together Looker Studio, Slack messages, and CRM spreadsheets every Monday morning.',
    painPoints: [
      'Account managers losing 6+ hours/week building manual client ROAS decks',
      'Clients asking "how many leads did we get?" across scattered WhatsApp & email threads',
      'High-intent ad leads going cold because nobody replied within 5 minutes',
    ],
    stackBuilt: [
      'White-label client ROAS portal with live ad sync',
      'Instant Meta Lead Webhook → AI Qualifier Agent → Calendar booking',
      'Automated Friday Slack & PDF client performance digest',
    ],
    metrics: [
      { value: '18 hrs', label: 'Saved weekly per 10 clients' },
      { value: '42s', label: 'Avg lead speed-to-contact' },
      { value: '+34%', label: 'Client retention lift' },
    ],
  },
  {
    id: 'outbound',
    label: 'Lead-Gen & Outbound',
    serviceIds: ['crm', 'ai-agents', 'saas'],
    headline: 'Turn cold replies into booked discovery calls on autopilot.',
    summary:
      'Purpose-built pipelines and AI SDR agents for B2B appointment-setting and outbound agencies managing dozens of client inboxes simultaneously.',
    painPoints: [
      'Positive email/LinkedIn replies sitting unread for hours across client workspaces',
      'Manual CRM data entry between Smartlead, Clay, HubSpot, and Calendly',
      'No clean client-facing dashboard proving pipeline value generated',
    ],
    stackBuilt: [
      'Multi-client outbound CRM with unified reply triage',
      'AI reply-drafting & instant calendar-routing n8n flows',
      'Live client attribution dashboard showing booked calls & pipeline',
    ],
    metrics: [
      { value: '2.8×', label: 'Reply-to-meeting conversion' },
      { value: '1,200+', label: 'Automated runs per week' },
      { value: '100%', label: 'Attribution visibility' },
    ],
  },
  {
    id: 'creative',
    label: 'Creative & Branding Shops',
    serviceIds: ['graphic-design', 'saas', 'crm'],
    headline: 'Streamline briefs, client approvals, and retainer velocity.',
    summary:
      'Keep designers designing instead of chasing feedback across email threads. Give every client a polished white-label portal for asset reviews and deliverables.',
    painPoints: [
      'Feedback scattered across Slack, email, Loom, and Figma comments',
      'Scope creep eroding monthly creative retainer margins',
      'Slow onboarding when kicking off new brand or ad creative retainers',
    ],
    stackBuilt: [
      'Branded client portal with 1-click creative approval queues',
      'Automated onboarding checklists, contract & Stripe invoice triggers',
      'Modular Figma design system & performance creative templates',
    ],
    metrics: [
      { value: '3.2×', label: 'Faster approval turnaround' },
      { value: '+22%', label: 'Retainer margin recovery' },
      { value: '0', label: 'Lost revision threads' },
    ],
  },
  {
    id: 'full-service',
    label: 'Full-Service Digital Agencies',
    serviceIds: ['crm', 'saas', 'ai-agents', 'graphic-design'],
    headline: 'One unified operating system for sales, delivery, AI, and design.',
    summary:
      'Consolidate fragmented SaaS subscriptions into one owned agency platform where leadership, delivery teams, clients, and AI agents share a single source of truth.',
    painPoints: [
      'Paying $800–$2,400/mo across ClickUp, HubSpot, Zapier, and reporting tools',
      'Leadership lacking real-time visibility into which retainers are behind pace',
      'Desire to launch a proprietary SaaS tool to create recurring agency valuation',
    ],
    stackBuilt: [
      'Custom Agency CRM + Client Portal SaaS owned 100% by your agency',
      'Cross-department n8n AI automation layer',
      'Complete agency rebrand & enterprise sales collateral',
    ],
    metrics: [
      { value: '$14k+', label: 'Annual SaaS fees replaced' },
      { value: '1 OS', label: 'CRM, portals & AI unified' },
      { value: '6 wks', label: 'Audit to live launch' },
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: 'northstar-crm',
    category: 'CRM',
    client: 'Northstar Performance Media',
    title: 'Custom Agency CRM & Retainer Pacing OS',
    impact: '+41% faster onboarding · 16 hrs saved/week',
    summary:
      'Replaced HubSpot + 4 Airtable bases with a bespoke agency CRM tracking 28 active dental & fitness retainers, live lead pacing, and automated client approval reminders.',
    challenge:
      'Account managers were manually auditing lead counts every morning across ad accounts and spreadsheets, causing delayed intervention when campaigns fell behind target.',
    solution:
      'Engineered a custom React + Node CRM with live Meta/Google lead ingestion, color-coded pacing alerts, interactive daily task queues, and automated Slack escalations.',
    deliverables: ['Custom Agency CRM', 'Meta & Google Ads Sync', 'Client Approval Queue', 'Stripe Retainer Sync'],
    metrics: [
      { value: '28', label: 'Active client retainers migrated' },
      { value: '16 hrs', label: 'Saved per week across AMs' },
      { value: '38.4%', label: 'Proposal win rate (+9%)' },
    ],
    frameType: 'crm',
  },
  {
    id: 'veloce-saas',
    category: 'SaaS',
    client: 'Veloce Growth Partners',
    title: 'Multi-Tenant Client Reporting & ROAS SaaS Portal',
    impact: '$38.4k/mo new SaaS MRR · 4.8× ROAS visibility',
    summary:
      'Productized Veloce’s internal ad reporting framework into a white-label multi-tenant SaaS portal with custom domains, live ROAS attribution charts, and Stripe billing.',
    challenge:
      'Clients churned when they couldn’t clearly see attributed revenue alongside ad spend, and building custom Looker reports for each new account took 2 full days.',
    solution:
      'Built a multi-tenant web application where agencies spin up a branded client workspace on a custom domain in 60 seconds with automated funnel tracking and subscription billing.',
    deliverables: ['Multi-Tenant SaaS App', 'Custom Domain Routing', 'Live ROAS Analytics', 'Stripe Billing Engine'],
    metrics: [
      { value: '$38.4k', label: 'Recurring SaaS MRR' },
      { value: '60 sec', label: 'New workspace provisioning' },
      { value: '99.98%', label: 'Production uptime' },
    ],
    frameType: 'saas',
  },
  {
    id: 'apex-ai-agents',
    category: 'AI Agents',
    client: 'Apex Outbound Lab',
    title: '24/7 AI Lead Qualifier & n8n Booking Pipeline',
    impact: '39 discovery calls/week · 1.4s avg latency',
    summary:
      'Deployed an autonomous n8n + LLM lead qualification flow that enriches incoming Meta & webhook leads, checks CRM memory, books Cal.com slots, and briefs sales reps in Slack.',
    challenge:
      'Paid ads generated 400+ leads per week, but slow manual follow-up meant 60% of high-intent prospects never booked a discovery call.',
    solution:
      'Architected an observable n8n workflow powered by a tool-calling AI Qualifier Agent connected directly to CRM history, live calendar availability, and Slack notifications.',
    deliverables: ['n8n Automation Architecture', 'AI SDR Qualifier Agent', 'CRM Memory Sync', 'Cal.com & Slack Routing'],
    metrics: [
      { value: '1,284', label: 'Automated runs per week' },
      { value: '1.4s', label: 'Median response latency' },
      { value: '39', label: 'Qualified calls booked weekly' },
    ],
    frameType: 'ai-agents',
  },
  {
    id: 'kestrel-brand',
    category: 'Design',
    client: 'Kestrel Creative Collective',
    title: 'Agency Brand System, Paid Ad Kit & Pitch Deck',
    impact: '2.1× pitch close rate · 24 modular ad variants',
    summary:
      'Crafted a bold Swiss-editorial visual identity, design token system, high-converting Meta/LinkedIn creative suite, and interactive sales deck for a scaling B2B agency.',
    challenge:
      'Kestrel delivered strong client results, but their outdated branding and mismatched decks made it hard to command $10k+/month retainers with enterprise buyers.',
    solution:
      'Developed a geometric mark, cohesive typography & color token system, modular Figma ad templates, and a flagship sales deck built around clear proof and visual clarity.',
    deliverables: ['Brand Identity & Grid', 'Design Token System', '24 Paid Social Ad Templates', 'Enterprise Pitch Deck'],
    metrics: [
      { value: '2.1×', label: 'Increase in proposal close rate' },
      { value: '24', label: 'Reusable paid ad templates' },
      { value: '3 wks', label: 'Kickoff to full handoff' },
    ],
    frameType: 'graphic-design',
  },
];

export const ABOUT_VALUES = [
  {
    number: '01',
    title: 'Built for agency economics',
    description:
      'We understand retainers, ROAS reporting, lead speed, and scope creep firsthand. Every feature we ship is tied to saving hours or increasing client retention.',
  },
  {
    number: '02',
    title: 'Engineering & design under one roof',
    description:
      'No handoff friction between a separate dev shop and a design freelancer. The same studio shaping your visual identity engineers your CRM, SaaS, and AI agents.',
  },
  {
    number: '03',
    title: 'You own the stack',
    description:
      'Clean, documented React, Node, and n8n architectures with zero proprietary lock-in or bloated per-seat licensing fees eating into your margins.',
  },
  {
    number: '04',
    title: 'Shipped in weekly sprints',
    description:
      'You see live clickable builds every Friday—never disappearing into a 3-month black box before showing working software.',
  },
];

export const TECH_STACK = [
  'React & Next.js',
  'TypeScript & Node.js',
  'Tailwind CSS & Framer Motion',
  'PostgreSQL & MongoDB',
  'n8n & Make Workflows',
  'Gemini / OpenAI / Claude Agents',
  'Stripe & HubSpot APIs',
  'Meta & Google Ads APIs',
  'Figma Design Systems',
];

export const INSIGHTS_ARTICLES = [
  {
    id: 'custom-crm-vs-hubspot',
    topic: 'crm',
    coverAlt: 'Minimalist cream stone desk with a forest green notebook, laptop edge, ceramic espresso cup, and eucalyptus shadows.',
    example: {
      heading: 'Audit one retainer before choosing a CRM',
      text: 'Follow one account from the signed agreement to its next client report. Each time someone copies a figure or chases an approval, write down the task, its owner and the minutes it takes.',
      action: 'Multiply those hours by your team’s hourly cost. Compare the monthly total with the cost of building and maintaining the screens that would remove the work.',
      alt: 'Orange reporting bars and a trend line on a dimensional analytics dashboard.',
    },
    category: 'Agency CRMs',
    readTime: '6 min read',
    date: 'Dec 2026',
    title: 'When a marketing agency should outgrow generic CRMs and build its own',
    excerpt:
      'Generic CRMs charge per seat and still force account managers into spreadsheets for retainer pacing and client approvals. Here is the break-even math.',
    takeaways: [
      'Track copied numbers and approval chases across one real retainer for a full month before comparing tools.',
      'Custom builds pay off fastest once you cross 12–25 active retainers and per-seat licenses stack up.',
      'Focus on four daily screens first: lead pacing, approval queues, retainer MRR, and automated nudges.',
    ],
    sections: [
      {
        heading: 'Where delivery leaves the CRM',
        paragraphs: [
          'Most growing marketing agencies hit the same ceiling between 12 and 25 active retainers: HubSpot or GoHighLevel tracks top-of-funnel leads well enough, but the moment a client signs, delivery splinters across ClickUp, Slack, Google Sheets, and manual Looker decks.',
          'When your account managers spend 5 to 8 hours every week copying numbers between ad managers and client updates, the hidden cost isn’t just software subscriptions—it is senior capacity you could be putting into strategy and upsells.',
        ],
      },
      {
        heading: 'What belongs in a custom build',
        paragraphs: [
          'A focused custom agency CRM doesn’t try to replicate every enterprise feature in Salesforce. Instead, it nails the four screens your team lives in daily: live lead pacing against monthly client targets, waiting-on-client approval queues, retainer MRR visibility, and automated Slack/email nudges.',
          'In our builds, agencies typically recover the full build investment within 4 to 6 months through reclaimed account-manager hours and dramatically lower client churn.',
        ],
      },
    ],
  },
  {
    id: 'n8n-ai-lead-qualifier',
    topic: 'ai-agents',
    coverAlt: 'Architectural still life of frosted glass blocks, forest green cubes, and a glowing emerald prism guiding sunlight.',
    example: {
      heading: 'Walk one inquiry through the workflow',
      text: 'Suppose a new form submission uses the email address of an existing client. Look up the contact before drafting a reply. Route the inquiry to the account owner and skip the sales booking link.',
      action: 'Run the same test with a new contact and with a missing email address. Check the log to see which path each submission took and why.',
      alt: 'A small robot surrounded by connected workflow tiles.',
    },
    category: 'AI Agents',
    readTime: '5 min read',
    date: 'Dec 2026',
    title: 'Architecture of a 45-second AI lead qualifier using n8n, CRM memory, and Cal.com',
    excerpt:
      'A practical breakdown of how we wire Meta lead webhooks to an LLM agent with guardrails, CRM context, and instant calendar booking.',
    takeaways: [
      'Always run a CRM lookup before prompting the model so existing clients never get a cold-lead reply.',
      'Separate webhook ingestion, structured LLM scoring, and deterministic calendar/Slack actions.',
      'Log latency, token usage, and routing confidence on every run so founders can audit edge cases fast.',
    ],
    sections: [
      {
        heading: 'The first response',
        paragraphs: [
          'Speed-to-lead remains the single highest-leverage metric for performance marketing agencies. Responding within 60 seconds instead of 45 minutes regularly doubles booked discovery calls on the exact same ad spend.',
        ],
      },
      {
        heading: 'From a form submission to a booked call',
        paragraphs: [
          'Rather than brittle prompt chains, our production n8n architecture separates four clear responsibilities: instant webhook ingestion, CRM memory lookup (so existing clients or active deals are never treated like cold strangers), structured LLM qualification, and deterministic tool execution for Cal.com booking and Slack briefs.',
          'Every run logs latency, token usage, and classification confidence into a lightweight audit strip—giving agency founders total confidence that no lead slips through the cracks at 2:00 AM.',
        ],
      },
    ],
  },
  {
    id: 'productizing-agency-saas',
    topic: 'saas',
    coverAlt: 'Silver laptop showing minimalist forest green and emerald dashboard blocks beside a matcha latte on warm oak.',
    example: {
      heading: 'Give a new team one task to finish',
      text: 'Ask a pilot customer to connect a data source and publish a weekly report using the portal. Watch where they pause, what they expect to happen and when they need an account manager.',
      action: 'Use the first point of friction to choose your next product change. Repeat the task with a second team before expanding the feature list.',
      alt: 'Laptop and mobile screens displaying the same responsive design.',
    },
    category: 'SaaS',
    readTime: '7 min read',
    date: 'Nov 2026',
    title: 'How agencies turn internal client portals into $30k+/mo recurring SaaS products',
    excerpt:
      'Start by solving your own reporting and onboarding bottlenecks, then open the same white-label platform to smaller brands and peer agencies.',
    takeaways: [
      'Turn your highest-retention internal workflow into software before guessing at a brand-new market.',
      'Offer a lower-tier self-serve portal to capture prospects who aren’t ready for full-service retainers.',
      'Ship multi-tenant workspaces, custom domains, and Stripe billing before expanding feature breadth.',
    ],
    sections: [
      {
        heading: 'Find a workflow worth repeating',
        paragraphs: [
          'Pure service agencies trade hours for retainers and often struggle to command high exit multiples. Adding a proprietary SaaS product built directly from your agency’s proven workflow changes both retention and valuation.',
        ],
      },
      {
        heading: 'Package the client portal',
        paragraphs: [
          'The lowest-risk path isn’t guessing a startup idea from scratch—it is turning the client portal your team already uses to display ROAS, approvals, and deliverables into a clean multi-tenant web app with Stripe billing and custom domains.',
          'Clients who cannot afford your $6,000/month done-for-you retainer gladly pay $299–$799/month for the software portal and AI workflows that run your framework.',
        ],
      },
    ],
  },
  {
    id: 'editorial-design-for-agencies',
    topic: 'graphic-design',
    coverAlt: 'Overhead flat-lay of an emerald green geometric print poster, dark forest green backing sheet, and sage color swatch card.',
    example: {
      heading: 'Review three screens side by side',
      text: 'Lay out the proposal cover, the portal home screen and the first page of a monthly report. Mark the first thing you read on each. Does the hierarchy direct your client to the decision they need to make?',
      action: 'Choose one heading style and one accent for the main action. Apply both across the three screens, then ask a colleague to find the next step on each.',
      alt: 'Coordinated printed brand materials with a repeating graphic motif.',
    },
    category: 'Design',
    readTime: '4 min read',
    date: 'Nov 2026',
    title: 'Why sharp editorial design lets agencies charge 2× higher retainers',
    excerpt:
      'Enterprise marketing buyers judge your delivery quality in the first 5 seconds of opening your website, client portal, or pitch deck.',
    takeaways: [
      'Use one cohesive token set—typography, spacing, and accent color—across sales decks and client portals.',
      'Restrained hierarchy guides executive buyers straight to decisions instead of cluttering slides.',
      'Modular Figma templates turn every weekly report and paid ad kit into quiet brand proof.',
    ],
    sections: [
      {
        heading: 'Look across client touchpoints',
        paragraphs: [
          'Marketing agencies sell perception and conversion—yet many run on templated websites, cluttered dashboards, and inconsistent proposal decks.',
        ],
      },
      {
        heading: 'Build a shared visual language',
        paragraphs: [
          'Investing in one unified design system—clear typographic hierarchy, restrained color tokens, crisp product mockups, and reusable Figma ad templates—compounds across every client touchpoint from cold landing page to monthly renewal call.',
        ],
      },
    ],
  },
  {
    id: 'client-onboarding-system',
    topic: 'crm',
    coverAlt: 'Two designers reviewing an emerald green layout on a studio monitor in warm natural window light.',
    example: {
      heading: 'Trim your kickoff checklist to one screen',
      text: 'List every asset, login, and questionnaire you request during week one. Group items into “needed before kickoff” and “can follow in sprint one” so new clients finish setup in one sitting.',
      action: 'Replace manual reminder emails with an automated progress nudge tied to each missing item inside the portal.',
      alt: 'Orange reporting bars and a trend line on a dimensional analytics dashboard.',
    },
    category: 'Agency CRMs',
    readTime: '5 min read',
    date: 'Nov 2026',
    title: 'How to turn a 12-email client onboarding into one calm 15-minute portal flow',
    excerpt:
      'Momentum is highest the hour a retainer is signed. Replacing messy Drive folders and follow-up threads with a guided portal cuts kickoff time in half.',
    takeaways: [
      'Split onboarding into a single guided checklist instead of scattering links across email threads.',
      'Collect ad-account access, brand assets, and KPI targets once and sync them straight into delivery.',
      'Trigger automatic Slack alerts when a client completes setup—or stalls for more than 48 hours.',
    ],
    sections: [
      {
        heading: 'Stop losing momentum after the signature',
        paragraphs: [
          'Most agencies put tremendous energy into closing the deal, then drop new clients into a jarring chain of intake forms, shared drives, and permission requests spread across twelve separate emails.',
          'When onboarding drags into week three, clients question the pace before a single campaign launches. A calm, single-screen portal reverses that first impression immediately.',
        ],
      },
      {
        heading: 'Automate the handoff to delivery',
        paragraphs: [
          'Once a client finishes their guided steps—brand files, access invites, goals, and billing—webhooks create the Slack channel, spin up the recurring sprint tasks, and notify the account owner automatically.',
          'Account managers stop chasing missing passwords and spend their first call discussing strategy instead of logistics.',
        ],
      },
    ],
  },
  {
    id: 'automated-weekly-reporting',
    topic: 'ai-agents',
    coverAlt: 'Minimalist ascending steps in cream limestone, sage marble, forest green stone, and emerald glass in sunlight.',
    example: {
      heading: 'Lead every update with one clear decision',
      text: 'Take last Friday’s client report and delete every metric that didn’t change a campaign decision. Put the outcome, the reason, and next week’s priority above the fold.',
      action: 'Schedule your pipeline to draft that summary automatically every Thursday night so your team only reviews and adds strategic context.',
      alt: 'A small robot surrounded by connected workflow tiles.',
    },
    category: 'AI Agents',
    readTime: '6 min read',
    date: 'Oct 2026',
    title: 'Building automated weekly client reports that actually protect retainers',
    excerpt:
      'Clients don’t churn because of one soft week—they churn when updates go quiet or hide the story behind twenty raw screenshots.',
    takeaways: [
      'Pull ad-platform and CRM metrics automatically so account managers never copy CSVs on Fridays.',
      'Draft concise executive narratives highlighting what changed, why it moved, and what happens next.',
      'Keep a human review gate before sending so strategic nuance always stays in your team’s voice.',
    ],
    sections: [
      {
        heading: 'Why manual Friday reporting breaks at scale',
        paragraphs: [
          'Between Meta Ads, Google Ads, GA4, and your CRM, gathering weekly performance numbers takes 30 to 45 minutes per client. Multiply that across twenty retainers and Friday becomes a reporting assembly line.',
          'Fatigued account managers paste raw screenshots with a generic two-line email—giving busy founders no clear signal on whether their investment is working.',
        ],
      },
      {
        heading: 'Pair data pipelines with human judgment',
        paragraphs: [
          'An automated n8n workflow pulls live metrics every Thursday night, compares pacing against monthly targets, and drafts a crisp three-bullet executive brief inside Slack for the strategist to approve in two minutes.',
          'Clients receive sharper, more consistent reporting before their morning coffee—and renewals stop being a surprise.',
        ],
      },
    ],
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  'Custom Agency CRM',
  'Website & SaaS Platform',
  'AI Agents & n8n Automations',
  'Graphic & Brand Design',
  'Full Agency Stack',
];

export const CONTACT_BUDGET_OPTIONS = [
  '$3k – $8k',
  '$8k – $18k',
  '$18k – $35k',
  '$35k+',
];
