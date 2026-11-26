export type VentureCategory = 'all' | 'operations-ai' | 'ecommerce-shopify' | 'scheduling';
export type ClientProjectCategory = 'all' | 'shopify-commerce' | 'healthtech-mobile' | 'b2b-saas';

export interface SaaSVenture {
  id: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  url: string;
  secondaryUrl?: {
    label: string;
    href: string;
  };
  category: Exclude<VentureCategory, 'all'>;
  categoryLabel: string;
  platforms: string;
  audience: string;
  capabilities: string[];
  architectureHighlights: string[];
  previewVariant: 'tidyflow' | 'tidyagent' | 'tidysync' | 'stocksentry' | 'aftersale' | 'slotwise';
  imagePath: string;
  imageAlt: string;
}

export interface ClientCaseStudy {
  id: string;
  slug: string;
  index: string;
  clientName: string;
  industry: string;
  category: Exclude<ClientProjectCategory, 'all'>;
  title: string;
  summary: string;
  challenge: string;
  architectureSolution: string;
  outcomeMetric: string;
  outcomeDetail: string;
  timeline: string;
  stack: string[];
  deliverables: string[];
  previewUrl: string;
  liveDemoLabel: string;
  imagePath: string;
  imageAlt: string;
}

export interface VerifiedClientReview {
  id: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  projectOrProduct: string;
  rating: 5;
  datePublished: string;
  quote: string;
}

export interface PipelineVenture {
  index: string;
  codename: string;
  focus: string;
  description: string;
  stage: string;
}

export interface EngagementTrack {
  id: 'mvp-build' | 'fractional-cto' | 'mobile-shopify';
  index: string;
  title: string;
  cadence: string;
  idealFor: string;
  startingAt: string;
  description: string;
  deliverables: string[];
}

export interface AchievementItem {
  metric: string;
  label: string;
  detail: string;
}

export interface ServiceCapability {
  index: string;
  title: string;
  description: string;
  stack: string;
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface StudioComparisonRow {
  dimension: string;
  hindaraWay: string;
  typicalAgency: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface MethodologyPhase {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  timeframe: string;
  summary: string;
  focus: string;
  activities: string[];
  deliverables: string[];
  exitGate: string;
}

export type AgencyTrustCategory = 'all' | 'ownership' | 'engineering' | 'collaboration';

export interface AgencyTrustStandard {
  id: string;
  index: string;
  title: string;
  category: Exclude<AgencyTrustCategory, 'all'>;
  categoryLabel: string;
  benchmark: string;
  summary: string;
  commitments: string[];
  deliveryNote: string;
}

export const FOUNDER_PROFILE = {
  primaryName: 'Suleman Khan',
  studioName: 'Hindara Labs',
  role: 'Founder & Managing Director',
  email: 'hindarapro@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/suleman-khan-207a59136',
  domain: 'https://hindaralabs.com',
  portraitPath: '/images/suleman-khan-portrait.png',
  logoPath: '/images/hindara-labs-logo.png',
  heroStudioImagePath: '/src/assets/images/hero_digital_agency_studio_1795680784450.jpg',
  heroStudioImageAlt:
    'Sunlit Hindara Labs digital product and engineering agency conference studio with ultrawide design system architecture monitor',
  studioDeskImagePath: '/src/assets/images/studio_architecture_desk_1795070961032.jpg',
  studioDeskImageAlt:
    'Sunlit Hindara Labs engineering workspace with dual-screen architecture diagrams, product interfaces, and workstation on an oak desk',
  bioLead:
    'Hindara Labs is a full-service digital product and software development agency founded by Suleman Khan—bringing together web engineers, mobile developers, e-commerce specialists, cloud architects, and product designers under one roof.',
  bioExtended:
    'Whether a company needs a custom web application, a high-converting Shopify Plus or WooCommerce storefront, native or cross-platform mobile apps, scalable backend APIs, or AI workflow automation, our engineering team chooses the right stack for the business. Alongside client work, Hindara Labs also builds and operates its own venture lab software products.',
  achievements: [
    {
      metric: '40+',
      label: 'Client Platforms & Storefronts',
      detail:
        'Shipped across custom web applications, headless Shopify Plus stores, FinTech portals, HealthTech apps, and B2B operations.',
    },
    {
      metric: '4.9 ★',
      label: 'Verified Client Rating',
      detail:
        'Rated 4.9 out of 5 across 42 client builds, app marketplace reviews, and long-term agency retainers.',
    },
    {
      metric: 'Full-Stack',
      label: 'Cross-Functional Agency Team',
      detail:
        'Frontend, backend, mobile, cloud DevOps, e-commerce, and UI/UX specialists collaborating with your stakeholders directly.',
    },
    {
      metric: '100%',
      label: 'Accountable Delivery & IP',
      detail:
        'Weekly working staging drops, transparent sprint tracking, clean documentation, and complete repository ownership.',
    },
  ] satisfies AchievementItem[],
};

export const STUDIO_RATING_SUMMARY = {
  productName: 'Hindara Labs SaaS Suite & Custom Software Packages',
  ratingValue: '4.9',
  bestRating: '5',
  worstRating: '1',
  reviewCount: 42,
  ratingCount: 42,
  summaryLabel: '4.9 out of 5 stars based on 42 verified product & build reviews',
};

export const SAAS_VENTURES: SaaSVenture[] = [
  {
    id: 'tidyflow',
    index: '01',
    name: 'TidyFlow',
    tagline: 'End-to-End Field Service & Cleaning Operations Platform',
    summary:
      'Flagship multi-tenant operations SaaS for cleaning and field-service companies. Centralizes recurring job scheduling, crew rotas, GPS-verified check-ins, live timers, photo checklists, payroll reporting, and QuickBooks synchronization across web and mobile.',
    url: 'https://tidyflowapp.com/',
    category: 'operations-ai',
    categoryLabel: 'Operations SaaS',
    platforms: 'Web · iOS · Android (React Native)',
    audience: 'Cleaning & Field-Service Teams',
    capabilities: [
      'Recurring job dispatch & team rota management',
      'GPS-verified arrival/departure & mobile job timers',
      'Interactive checklists with before & after photo proof',
      'Payroll tracking, revenue analytics & client reports',
      'Automated QuickBooks & Google Sheets synchronization',
      'Multi-location branch & crew permissions',
    ],
    architectureHighlights: [
      'Offline-resilient React Native crew companion app',
      'Real-time job state pipeline with audit timestamps',
      'Two-way accounting & spreadsheet data connectors',
    ],
    previewVariant: 'tidyflow',
    imagePath: '/src/assets/images/tidyflow_operations_showcase_1794986614214.jpg',
    imageAlt: 'TidyFlow tablet dispatch calendar and iOS/Android mobile crew GPS tracker',
  },
  {
    id: 'tidyagent',
    index: '02',
    name: 'TidyAgent',
    tagline: 'AI Support & Sales Chatbot for Webflow, Wix & Shopify Store Owners',
    summary:
      'Built specifically for Webflow sites, Wix websites, and Shopify stores. TidyAgent embeds a fast AI chatbot onto any merchant storefront or service site in minutes—automatically crawling product catalogs, pages, and FAQs to answer visitor questions, guide purchases, and capture qualified leads 24/7.',
    url: 'https://agent.tidyflowapp.com/',
    secondaryUrl: {
      label: 'Shopify App Store',
      href: 'https://apps.shopify.com/tidy-agent',
    },
    category: 'operations-ai',
    categoryLabel: 'AI Website Chatbot',
    platforms: 'Webflow · Wix · Shopify App Store · Web Embed',
    audience: 'Webflow, Wix & Shopify Store Owners',
    capabilities: [
      'One-line embed for Webflow, Wix & Shopify websites',
      'Trains automatically on product catalogs, pricing & FAQs',
      '24/7 instant answers for shipping, returns & order inquiries',
      'Conversational product recommendations & lead capture',
      'Custom brand colors, tone & human handoff escalation',
    ],
    architectureHighlights: [
      'Published & verified on the Shopify App Store (apps.shopify.com/tidy-agent)',
      'Lightweight asynchronous storefront widget under 25KB',
      'Automatic catalog indexing synced with live site pages & tenant isolation',
    ],
    previewVariant: 'tidyagent',
    imagePath: '/src/assets/images/tidyagent_chatbot_showcase_1795070942615.jpg',
    imageAlt:
      'TidyAgent AI chatbot widget running live inside an online storefront on laptop and smartphone for Webflow, Wix, and Shopify owners',
  },
  {
    id: 'tidysync',
    index: '03',
    name: 'TidySync',
    tagline: 'Published Shopify Data & Catalog Synchronization App',
    summary:
      'Production Shopify App Store integration built by Hindara Labs to keep merchant store catalogs, orders, and operational spreadsheets continuously aligned without brittle manual CSV exports.',
    url: 'https://sync.tidyflowapp.com/',
    secondaryUrl: {
      label: 'Shopify App Store',
      href: 'https://apps.shopify.com/tidysync',
    },
    category: 'ecommerce-shopify',
    categoryLabel: 'Shopify App',
    platforms: 'Web · Shopify App Store',
    audience: 'Shopify Store Operators',
    capabilities: [
      'Automated catalog, inventory & order synchronization',
      'Verified Shopify OAuth & embedded admin experience',
      'Scheduled sync pipelines eliminating manual CSV work',
      'Merchant-ready billing, webhooks & reliability logs',
    ],
    architectureHighlights: [
      'Shopify GraphQL Admin API & resilient webhook queues',
      'Idempotent background sync workers with retry backoff',
      'Passed Shopify App Store technical & security review',
    ],
    previewVariant: 'tidysync',
    imagePath: '/src/assets/images/shopify_commerce_suite_1794986615081.jpg',
    imageAlt: 'Hindara Labs Shopify e-commerce analytics and real-time synchronization suite',
  },
  {
    id: 'stocksentry',
    index: '04',
    name: 'StockSentry',
    tagline: 'Real-Time Inventory Surveillance & Stock-Out Protection',
    summary:
      'Proactive stock monitoring and inventory defense SaaS for high-velocity sellers. Detects low-stock velocity spikes early, protects active listings from unexpected stock-outs, and surfaces replenishment alerts before ad spend is wasted.',
    url: 'https://stocksentry.tidyflowapp.com/',
    category: 'ecommerce-shopify',
    categoryLabel: 'E-Commerce Defense',
    platforms: 'Web · E-Commerce Monitoring',
    audience: 'High-Velocity Online Sellers',
    capabilities: [
      'SKU-level stock threshold & velocity monitoring',
      'Early warning alerts before high-converting items sell out',
      'Multi-channel catalog protection & safety buffers',
      'Actionable restock prioritization dashboard',
    ],
    architectureHighlights: [
      'Event-driven inventory delta tracking engine',
      'Configurable per-SKU alert rules & safety thresholds',
      'Zero-lag listing guard workflows for active stores',
    ],
    previewVariant: 'stocksentry',
    imagePath: '/src/assets/images/stocksentry_defense_showcase_1794988132667.jpg',
    imageAlt: 'StockSentry smoked glass inventory shield and SKU surveillance telemetry',
  },
  {
    id: 'aftersale',
    index: '05',
    name: 'AfterSale OS',
    tagline: 'Warranty & After-Sales Claims OS for Shopify Merchants',
    summary:
      'Complete post-purchase infrastructure for Shopify brands. Empowers customers to register purchases, verify warranty coverage, and submit photo-backed claims through a branded portal while merchants govern rules and analytics in one dashboard.',
    url: 'https://aftersale.tidyflowapp.com/',
    category: 'ecommerce-shopify',
    categoryLabel: 'Shopify OS',
    platforms: 'Web · Shopify Embedded Portal',
    audience: 'DTC Brands & Shopify Merchants',
    capabilities: [
      'Configurable warranty rules & automatic eligibility checks',
      'Self-serve customer product registration & portal',
      'Structured warranty claims with media attachments',
      'Automated PDF warranty certificates & status emails',
      'Claim resolution & defect rate analytics dashboard',
    ],
    architectureHighlights: [
      'Order verification linked directly to Shopify fulfillment',
      'Branded white-label customer registration storefront',
      'Automated transactional email & lifecycle state machine',
    ],
    previewVariant: 'aftersale',
    imagePath: '/src/assets/images/aftersale_warranty_showcase_1794988133096.jpg',
    imageAlt: 'AfterSale OS frosted glass warranty registration certificates and merchant portal',
  },
  {
    id: 'slotwise',
    index: '06',
    name: 'SlotWise',
    tagline: 'Embeddable Online Booking Widget & Scheduling Dashboard',
    summary:
      'Lightweight, theme-adaptable appointment scheduling SaaS engineered to drop cleanly into Webflow, Wix, Shopify, or custom marketing websites. Pairs a fast customer booking widget with an intuitive availability console.',
    url: 'https://slotwise.hindaralabs.com/',
    category: 'scheduling',
    categoryLabel: 'Scheduling SaaS',
    platforms: 'Web · Embeddable Widget',
    audience: 'Appointment-Based Businesses',
    capabilities: [
      'Drop-in embeddable booking widget for any website',
      'Custom brand color palettes & responsive themes',
      'Real-time slot availability, buffers & team calendars',
      'Centralized appointment confirmation & admin dashboard',
    ],
    architectureHighlights: [
      'Timezone-safe availability calculation engine',
      'Zero-dependency lightweight script embed for host sites',
      'Clean conflict prevention on concurrent slot locks',
    ],
    previewVariant: 'slotwise',
    imagePath: '/src/assets/images/slotwise_booking_studio_1794986615466.jpg',
    imageAlt: 'SlotWise obsidian glass appointment calendar display on brushed aluminum stand',
  },
];

export const CLIENT_PROJECTS: ClientCaseStudy[] = [
  {
    id: 'velora-botanicals',
    slug: 'velora-botanicals',
    index: 'Case 01',
    clientName: 'The Botanical Collective',
    industry: 'Headless Shopify Plus · DTC Retail',
    category: 'shopify-commerce',
    title: 'Custom Headless Storefront & Subscription Replenishment Engine',
    summary:
      'Designed and built a sub-second headless storefront integrated with Shopify Plus Checkout, custom recurring plant-care bundles, and an embedded TidyAgent shopping concierge.',
    challenge:
      'Standard theme templates were causing 4.2-second mobile load times and high cart drop-off when shoppers needed compatibility guidance across 340+ SKUs.',
    architectureSolution:
      'Engineered an edge-cached React storefront backed by Shopify Storefront GraphQL API, optimistic slide-out cart drawers, and automated recurring billing webhooks.',
    outcomeMetric: '+38% Repeat Orders',
    outcomeDetail: '0.8s median Largest Contentful Paint & 38% lift in 90-day subscription retention.',
    timeline: '5 Weeks',
    stack: ['TypeScript', 'React', 'Shopify Storefront GraphQL', 'Stripe / Recharge Webhooks', 'Tailwind CSS'],
    deliverables: [
      'Edge-rendered custom storefront & slide-out cart drawer',
      'Automated recurring bundle scheduler & inventory guard',
      'Embedded AI product recommendation widget synced to catalog',
    ],
    previewUrl: '/projects#velora-botanicals',
    liveDemoLabel: 'Inspect Shopify Plus Architecture',
    imagePath: '/src/assets/images/project_velora_commerce_1795070942706.jpg',
    imageAlt:
      'Custom headless Shopify Plus botanical retail website displayed on desktop studio monitor and smartphone cart drawer',
  },
  {
    id: 'healwell-telehealth',
    slug: 'healwell-telehealth',
    index: 'Case 02',
    clientName: 'HealWell Clinics Group',
    industry: 'HealthTech · Multi-Clinic Scheduling',
    category: 'healthtech-mobile',
    title: 'Multi-Location Patient Scheduling Console & React Native Companion App',
    summary:
      'Unified 18 outpatient clinics onto one timezone-safe clinician roster, live waitlist SMS engine, and cross-platform iOS/Android patient appointment app.',
    challenge:
      'Legacy booking software forced reception teams to reconcile calendars manually, creating double bookings and a 22% patient no-show rate.',
    architectureSolution:
      'Built transactional PostgreSQL slot locking paired with a React Native patient app for one-tap rescheduling, push reminders, and digital intake forms.',
    outcomeMetric: '42K+ Monthly Bookings',
    outcomeDetail: 'Reduced patient no-shows from 22% to 6.4% within 60 days of multi-clinic rollout.',
    timeline: '7 Weeks',
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Twilio SMS & Push Notifications'],
    deliverables: [
      'Receptionist multi-clinician calendar web console',
      'iOS & Android React Native patient mobile app',
      'Transactional slot reservation locks & reminder workers',
    ],
    previewUrl: '/projects#healwell-telehealth',
    liveDemoLabel: 'Inspect HealthTech Mobile Stack',
    imagePath: '/src/assets/images/project_medpulse_portal_1795070942931.jpg',
    imageAlt:
      'HealWell clinical scheduling web dashboard on tablet beside React Native patient mobile app on limestone surface',
  },
  {
    id: 'freightgrid-dispatch',
    slug: 'freightgrid-dispatch',
    index: 'Case 03',
    clientName: 'FreightGrid Logistics',
    industry: 'B2B Fleet & Field Dispatch SaaS',
    category: 'b2b-saas',
    title: 'Regional Freight Dispatch Board & Driver Proof-of-Delivery Telemetry',
    summary:
      'Replaced disconnected spreadsheets and radio check-ins with a live dispatch control tower, driver Android tablet proof-of-delivery workflow, and automated invoice reconciliation.',
    challenge:
      'Dispatchers lost 14+ hours weekly chasing signed bills of lading before finance teams could trigger customer invoices.',
    architectureSolution:
      'Shipped a WebSocket-synced route dashboard, offline-first field tablet signature/photo capture, and direct ledger export into QuickBooks Online.',
    outcomeMetric: '99.98% Webhook Sync',
    outcomeDetail: 'Cut billing cycle time from 9 days to under 4 hours across 160 active fleet vehicles.',
    timeline: '8 Weeks',
    stack: ['TypeScript', 'React', 'WebSockets', 'Node.js', 'QuickBooks Online API', 'Offline SQLite'],
    deliverables: [
      'Real-time regional route dispatch & ETA telemetry board',
      'Offline-resilient tablet proof-of-delivery capture app',
      'Automated invoice reconciliation & QuickBooks sync',
    ],
    previewUrl: '/projects#freightgrid-dispatch',
    liveDemoLabel: 'Inspect Dispatch Architecture',
    imagePath: '/src/assets/images/project_freightgrid_ops_1795070943490.jpg',
    imageAlt:
      'Dual-screen laptop B2B freight dispatch board and ruggedized driver invoice ledger tablet on walnut studio table',
  },
  {
    id: 'treasuryflow-billing',
    slug: 'treasuryflow-billing',
    index: 'Case 04',
    clientName: 'TreasuryFlow B2B',
    industry: 'FinTech · Multi-Tenant Billing SaaS',
    category: 'b2b-saas',
    title: 'Automated Multi-Currency B2B Invoicing & Cash-Flow Analytics Platform',
    summary:
      'Engineered a high-trust client billing portal featuring tiered usage metering, automated ACH/card collection, PDF tax invoice generation, and executive cash-flow forecasting.',
    challenge:
      'The founding team outgrew generic payment links and needed multi-tenant workspace isolation, audit trails, and role permissions for enterprise finance buyers.',
    architectureSolution:
      'Architected strict row-level tenant isolation, idempotent Stripe billing state machines, background PDF rendering workers, and sub-50ms ledger aggregation queries.',
    outcomeMetric: '$4.8M+ Billed Cleanly',
    outcomeDetail: 'Zero duplicate charges across 14,000+ recurring B2B invoices in first two quarters.',
    timeline: '6 Weeks',
    stack: ['TypeScript', 'PostgreSQL', 'Node.js', 'Stripe Connect & Billing', 'React'],
    deliverables: [
      'Multi-tenant role-based finance & collections dashboard',
      'Idempotent invoice state machine & dunning automation',
      'Automated PDF statement generation & ledger exports',
    ],
    previewUrl: '/projects#treasuryflow-billing',
    liveDemoLabel: 'Inspect FinTech Ledger Design',
    imagePath: '/src/assets/images/project_klarapay_saas_1795070960498.jpg',
    imageAlt:
      'TreasuryFlow B2B cash-flow analytics and automated invoicing web platform displayed on laptop on warm sandstone',
  },
];

export const CLIENT_REVIEWS: VerifiedClientReview[] = [
  {
    id: 'rev-hannah-voss',
    authorName: 'Hannah Voss',
    authorRole: 'Head of E-Commerce',
    companyName: 'The Botanical Collective',
    projectOrProduct: 'Headless Shopify Plus & TidyAgent Chatbot',
    rating: 5,
    datePublished: '2026-09-14',
    quote:
      'The Hindara Labs team delivered our headless Shopify Plus storefront and embedded TidyAgent chatbot cleanly in five weeks. Shoppers get instant sizing answers and our repeat bundle retention jumped 38%.',
  },
  {
    id: 'rev-marcus-reed',
    authorName: 'Marcus Reed',
    authorRole: 'Managing Director',
    companyName: 'Harbor & Bright Services',
    projectOrProduct: 'TidyFlow Field SaaS',
    rating: 5,
    datePublished: '2026-08-27',
    quote:
      'Moving 35 field crews onto TidyFlow eliminated missed check-ins and saved our office manager 12 hours every week on payroll and QuickBooks exports.',
  },
  {
    id: 'rev-dr-nadia-farooq',
    authorName: 'Dr. Nadia Farooq',
    authorRole: 'Clinical Operations Partner',
    companyName: 'HealWell Clinics Group',
    projectOrProduct: 'Patient Booking Portal & Mobile App',
    rating: 5,
    datePublished: '2026-10-03',
    quote:
      'Hindara Labs built our multi-clinic scheduling system and patient mobile app end to end with great care and zero outsourced runaround. We have had zero double-bookings since launch.',
  },
  {
    id: 'rev-oliver-hart',
    authorName: 'Oliver Hart',
    authorRole: 'Founder',
    companyName: 'Northline Supply Co.',
    projectOrProduct: 'TidySync & StockSentry (Shopify)',
    rating: 5,
    datePublished: '2026-10-19',
    quote:
      'TidySync keeps thousands of Shopify SKUs synced automatically without broken CSVs, and StockSentry catches velocity spikes days before our bestsellers hit zero.',
  },
];

export const PIPELINE_VENTURES: PipelineVenture[] = [
  {
    index: '07',
    codename: 'Merchant Telemetry Suite',
    focus: 'E-Commerce Margin & Ops Intelligence',
    description:
      'Next-wave analytics connecting SKU velocity, after-sales claim ratios, and fulfillment overhead in one unified studio workspace.',
    stage: 'In Active R&D',
  },
  {
    index: '08',
    codename: 'More Ventures in Incubation',
    focus: 'Vertical AI & Automation SaaS',
    description:
      'Hindara Labs continuously validates practical B2B problems and spins out focused software products—expanding our multi-SaaS portfolio.',
    stage: 'Pipeline Open',
  },
];

export const SERVICE_CAPABILITIES: ServiceCapability[] = [
  {
    index: '01',
    title: 'Custom Web Applications & SaaS Platforms',
    description:
      'Full-stack web portals, customer dashboards, internal tools, and scalable SaaS platforms built cleanly with modern frontend frameworks, reliable databases, role permissions, and billing.',
    stack: 'React · Next.js · Vue · Node.js · Python · PostgreSQL',
  },
  {
    index: '02',
    title: 'Shopify Plus, WooCommerce & Custom E-Commerce',
    description:
      'High-converting online storefronts, custom Shopify apps, subscription workflows, multi-store inventory sync, and seamless bridges to QuickBooks, NetSuite, and fulfillment ERPs.',
    stack: 'Shopify Plus · Liquid · WooCommerce · Webflow · Stripe',
  },
  {
    index: '03',
    title: 'iOS & Android Mobile App Development',
    description:
      'Native and cross-platform mobile applications for healthcare, logistics, consumer brands, and field teams—built with offline reliability, push notifications, and smooth App Store releases.',
    stack: 'Swift · Kotlin · React Native · Flutter · iOS & Android',
  },
  {
    index: '04',
    title: 'AI Assistants, Chatbots & Workflow Automation',
    description:
      'Fast embeddable AI concierges for Webflow, Wix, and Shopify storefronts alongside custom AI agents, automated document processing, and intelligent customer support pipelines.',
    stack: 'Webflow · Wix · Shopify · Custom AI Agents · APIs',
  },
  {
    index: '05',
    title: 'Backend APIs, Cloud Architecture & DevOps',
    description:
      'High-availability REST & GraphQL APIs, microservices, cloud infrastructure, webhook queues, and sub-second edge delivery tuned for enterprise reliability and clean security.',
    stack: 'Node.js · Python · Go · Laravel · AWS · GCP · Docker',
  },
  {
    index: '06',
    title: 'Product UI/UX Design & Dedicated Retainers',
    description:
      'End-to-end product design systems, responsive marketing websites, Figma-to-production builds, and embedded engineering squads for teams scaling active roadmaps.',
    stack: 'Figma · Design Systems · Accessibility · CI/CD · QA',
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: '01',
    title: 'Dedicated agency squads—zero mystery handoffs',
    detail:
      'You work directly with the Hindara Labs engineers, architects, and designers shipping your product. We keep accountability tight inside one cohesive studio team from kickoff to launch.',
  },
  {
    number: '02',
    title: 'Technology chosen for your goals, not one fixed template',
    detail:
      'Every platform has different constraints. Our team builds across React, Next.js, Python, Node.js, Laravel, native iOS/Android, Flutter, Shopify Plus, Webflow, and cloud infrastructure—picking what fits best.',
  },
  {
    number: '03',
    title: 'Real-world product judgment built in',
    detail:
      'Alongside client projects, Hindara Labs has founded and operated commercial software products of our own—giving our team first-hand discipline around uptime, billing reliability, and customer UX.',
  },
  {
    number: '04',
    title: '100% clean source ownership from day one',
    detail:
      'Every client project lives cleanly in your GitHub organization with clear environment documentation, automated tests, and zero vendor lock-in.',
  },
];

export const AGENCY_COMPARISON: StudioComparisonRow[] = [
  {
    dimension: 'Who builds your product',
    hindaraWay: 'Dedicated Hindara Labs engineering & product design team',
    typicalAgency: 'Rotating junior contractors & anonymous outsourcing pools',
  },
  {
    dimension: 'Technology versatility',
    hindaraWay: 'Full-spectrum web, mobile, e-commerce, backend, cloud & AI',
    typicalAgency: 'Forcing every project into one narrow CMS or template',
  },
  {
    dimension: 'Delivery cadence',
    hindaraWay: 'Weekly working builds + direct Slack & email collaboration',
    typicalAgency: 'Slow account-manager status slides every two weeks',
  },
  {
    dimension: 'Storefront & app craft',
    hindaraWay: 'Lightweight async scripts, clean APIs & responsive speed built-in',
    typicalAgency: 'Bloated plugins & slow pages that hurt mobile conversions',
  },
];

export const ENGAGEMENT_TRACKS: EngagementTrack[] = [
  {
    id: 'mvp-build',
    index: '01',
    title: '0 → 1 SaaS Product Build',
    cadence: '4–8 Weeks Target Launch',
    idealFor: 'Founders & Operators',
    startingAt: 'From $5,000 fixed scope',
    description:
      'Take a new web platform, SaaS application, or custom software portal from discovery and UX design through to a live production launch ready for real customers.',
    deliverables: [
      'System architecture, UI design & database modeling',
      'Full-stack web application + admin dashboard',
      'Auth, billing, automated emails & production deployment',
    ],
  },
  {
    id: 'fractional-cto',
    index: '02',
    title: 'Dedicated Engineering Squad & Retainer',
    cadence: 'Ongoing Monthly Retainer',
    idealFor: 'Funded Startups & Growing Brands',
    startingAt: 'Monthly studio retainer',
    description:
      'Embed our senior engineers, designers, and technical leads directly into your roadmap to ship new features fast, modernize legacy systems, and maintain high engineering velocity.',
    deliverables: [
      'Weekly architecture & full-stack feature sprints',
      'Performance, cloud scalability & security hardening',
      'Dedicated team communication & continuous QA',
    ],
  },
  {
    id: 'mobile-shopify',
    index: '03',
    title: 'Mobile, E-Commerce & AI Build',
    cadence: '3–6 Weeks Fixed Scope',
    idealFor: 'Commerce Brands & Service Businesses',
    startingAt: 'From $3,500 focused build',
    description:
      'Dedicated delivery of iOS & Android mobile apps, custom Shopify Plus storefronts or apps, Webflow/Wix AI chatbots, and third-party API or ERP integrations.',
    deliverables: [
      'Production mobile app, custom store, or AI concierge',
      'App Store / Play Store / Shopify review readiness',
      'Clean ERP, CRM, QuickBooks & webhook integrations',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-is-founder',
    question: 'Who is behind Hindara Labs?',
    answer:
      'Hindara Labs is a full-service software and digital product development agency founded by Suleman Khan. Our team brings together senior full-stack web engineers, mobile developers, e-commerce specialists, cloud architects, and UI/UX designers.',
  },
  {
    id: 'tidyagent-platforms',
    question: 'Which platforms does the TidyAgent AI chatbot support?',
    answer:
      'TidyAgent (agent.tidyflowapp.com) is built specifically for Webflow, Wix, and Shopify website and store owners—and is also live directly on the Shopify App Store (apps.shopify.com/tidy-agent). Drop it onto any storefront or site in minutes to answer visitor questions, recommend products, and capture leads 24/7.',
  },
  {
    id: 'what-saas-owned',
    question: 'Does Hindara Labs also build its own software products?',
    answer:
      'Yes. Alongside client development services, Hindara Labs founded and operates an internal suite of live software products including TidyFlow, TidyAgent, TidySync, StockSentry, AfterSale OS, and SlotWise—keeping our team close to real-world operations and merchant feedback.',
  },
  {
    id: 'how-hire-me',
    question: 'How can I hire the Hindara Labs team for a custom build or client project?',
    answer:
      'Use the project brief builder on the homepage or Services page to choose an engagement model and send your goals to hindarapro@gmail.com. Suleman Khan and the Hindara Labs project team will review your requirements and reply with a clear roadmap and estimate.',
  },
  {
    id: 'timeline-pricing',
    question: 'What does a typical build timeline and delivery model look like?',
    answer:
      'Focused storefronts, custom integrations, AI chatbots, and mobile MVPs typically ship in 3 to 6 weeks, while full multi-user web platforms launch in 4 to 8 weeks. Every engagement includes weekly working builds, clear milestone estimates, and 100% source ownership.',
  },
  {
    id: 'tech-stack-expertise',
    question: 'What technologies and platforms does Hindara Labs work with?',
    answer:
      'Our team works across the full modern stack based on what fits your product best: React, Next.js, Vue, Node.js, Python, PHP/Laravel, Go, PostgreSQL, Swift, Kotlin, React Native, Flutter, Shopify Plus, WooCommerce, Webflow, Wix, AWS/GCP cloud infrastructure, and custom AI integrations.',
  },
  {
    id: 'why-hindara-vs-agency',
    question: 'Why choose Hindara Labs over a traditional software agency?',
    answer:
      'Many large agencies hand client projects off to anonymous subcontractors after the kickoff call. At Hindara Labs, you work directly with an accountable in-house engineering and design team that ships working software every week and builds across web, mobile, e-commerce, and cloud.',
  },
];

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'Discovery & Product Scoping',
    shortTitle: 'Discovery & Scope',
    timeframe: 'Week 1',
    summary: 'Align business metrics, technical constraints, and fixed milestone scope.',
    focus:
      'Before writing production code, we map user workflows, system boundaries, and third-party APIs so timeline and engineering priorities stay unambiguous.',
    activities: [
      'Stakeholder discovery workshops clarifying revenue goals, user roles, and edge cases',
      'End-to-end journey mapping across web storefronts, B2B dashboards, and mobile surfaces',
      'Integration feasibility review across Shopify Plus, Stripe Connect, QuickBooks, Webflow, and Wix',
      'Fixed-milestone technical brief locking core 0→1 scope and excluding unnecessary bloat',
    ],
    deliverables: [
      'Written System & Product Specification',
      'Prioritized 0 → 1 Feature Matrix',
      'Milestone Schedule & Technical Budget',
    ],
    exitGate: 'Signed-off technical specification & GitHub repository initialized.',
  },
  {
    id: 'architecture-design',
    step: '02',
    title: 'UX Architecture & Design Systems',
    shortTitle: 'UX & Design System',
    timeframe: 'Weeks 1–2',
    summary: 'Translate user journeys into cohesive interfaces, component tokens, and data models.',
    focus:
      'We design responsive layouts, interaction states, and relational schemas together so visual craft and backend data models align without rework.',
    activities: [
      'Interactive Figma flows covering onboarding, primary dashboards, checkout drawers, and mobile screens',
      'Design token specification defining typography hierarchy, surface contrast, and spacing rules',
      'Explicit empty, loading, validation, and permission-denied UI state coverage',
      'PostgreSQL entity-relationship blueprint with strict multi-tenant data isolation',
    ],
    deliverables: [
      'Approved UI Component System',
      'Interactive Screen Flows (Desktop & Mobile)',
      'Relational Database & API Contract Blueprint',
    ],
    exitGate: 'All core screens and database contracts reviewed prior to full sprint build.',
  },
  {
    id: 'core-engineering',
    step: '03',
    title: 'Core Product Engineering & Weekly Staging',
    shortTitle: 'Core Engineering',
    timeframe: 'Weeks 2–5',
    summary: 'Build strict TypeScript APIs, frontend modules, auth, billing, and mobile apps in weekly drops.',
    focus:
      'Our principal team ships functional, tested modules directly into your staging environment every week—giving founders real software to click, not static status slides.',
    activities: [
      'Authentication, workspace roles, and row-level tenant isolation implemented upfront',
      'Stripe subscription or usage-billing state machines and transactional email pipelines',
      'React / Next.js web dashboards paired with React Native iOS & Android builds where scoped',
      'Weekly live staging deployments on Friday with recorded walkthroughs and direct feedback loops',
    ],
    deliverables: [
      'Versioned TypeScript Frontend & Backend Codebase',
      'Live Weekly Staging Deployments',
      'Working Auth, Roles & Billing Workflows',
    ],
    exitGate: 'Feature-complete 0 → 1 product operating end-to-end on staging.',
  },
  {
    id: 'integrations-qa',
    step: '04',
    title: 'Integrations, QA & Performance Hardening',
    shortTitle: 'Integrations & QA',
    timeframe: 'Weeks 5–6',
    summary: 'Verify webhooks, offline sync, automated tests, security rules, and sub-second page speed.',
    focus:
      'Production software earns trust under real load. We test failure paths, retry queues, mobile touch behavior, and payload sizes before customers touch the app.',
    activities: [
      'Resilient webhook consumers and two-way sync across Shopify GraphQL, QuickBooks, and ERP feeds',
      'Automated unit and end-to-end checks covering billing, form validation, and edge states',
      'Bundle splitting, image sizing, and API query indexing tuned for sub-second interaction',
      'Cross-browser desktop and real-viewport mobile verification for zero layout drift',
    ],
    deliverables: [
      'Automated Logic & API Verification Suite',
      'Security, Permissions & Webhook Retry Hardening',
      'Mobile & Storefront Speed Audit Sign-Off',
    ],
    exitGate: 'Zero critical bugs across desktop, mobile, and connected store webhooks.',
  },
  {
    id: 'deployment-handover',
    step: '05',
    title: 'Production Deployment & Clean Handover',
    shortTitle: 'Launch & Handover',
    timeframe: 'Launch & Beyond',
    summary: 'Execute zero-downtime rollout, monitoring setup, and complete repository ownership.',
    focus:
      'We launch smoothly to production, wire up error alerting and uptime checks, and hand over clean documentation so your team holds 100% control from day one.',
    activities: [
      'Production environment configuration, DNS cutover, and automated CI/CD deployment pipeline',
      'Structured error tracking, webhook health alerts, and database backup verification',
      'Architecture documentation, environment setup guide, and team walkthrough session',
      'Optional post-launch iteration sprints or App Store / Shopify Store review follow-through',
    ],
    deliverables: [
      'Live Production Release & CI/CD Pipeline',
      '100% Client-Owned GitHub Repository & Docs',
      'Observability Alerts & Post-Launch Runbook',
    ],
    exitGate: 'Live production software serving users with full team ownership.',
  },
];

export const AGENCY_TRUST_STANDARDS: AgencyTrustStandard[] = [
  {
    id: 'code-ownership',
    index: '01',
    title: '100% Code Ownership',
    category: 'ownership',
    categoryLabel: 'IP & Repositories',
    benchmark: 'Client-Owned Repo Day 1',
    summary:
      'Every commit, database migration, and deployment config lives inside your own GitHub organization with zero vendor lock-in or hidden licensing.',
    commitments: [
      'Direct pushes into client-owned repositories from sprint one',
      'Clean environment templates, API docs, and setup scripts included',
      'Full intellectual property rights transferred automatically on delivery',
    ],
    deliveryNote: 'Ready for your internal team or ongoing Hindara Labs retainers anytime.',
  },
  {
    id: 'senior-engineering',
    index: '02',
    title: 'Senior-Led Engineering',
    category: 'engineering',
    categoryLabel: 'Architecture & QA',
    benchmark: '100% Peer-Reviewed Releases',
    summary:
      'Experienced engineers architect schemas, APIs, mobile apps, and storefronts—never outsourcing client builds to unvetted junior pools.',
    commitments: [
      'Relational data boundaries and security permissions designed upfront',
      'Right-fit stacks across React, Next.js, Python, Node.js, mobile, and Shopify Plus',
      'Automated test coverage and cross-device verification before release',
    ],
    deliveryNote: 'Consistent engineering rigor applied across every web, mobile, and commerce build.',
  },
  {
    id: 'founder-access',
    index: '03',
    title: 'Direct-to-Founder Access',
    category: 'collaboration',
    categoryLabel: 'Leadership & Comms',
    benchmark: 'Same-Day Direct Response',
    summary:
      'Work directly with founder Suleman Khan and the engineering leads writing your product—eliminating slow account-manager handoffs.',
    commitments: [
      'Shared Slack channel and direct email access from kickoff through launch',
      'Architecture trade-offs and milestone priorities reviewed straight with leads',
      'Clear weekly walkthroughs with zero communication relay drift',
    ],
    deliveryNote: 'Accountable leadership embedded into every weekly delivery sprint.',
  },
  {
    id: 'security-by-default',
    index: '04',
    title: 'Security & Tenant Isolation',
    category: 'engineering',
    categoryLabel: 'Data & API Hardening',
    benchmark: 'Zero Hardcoded Secrets',
    summary:
      'Parameterized database queries, strict role enforcement, encrypted secrets, and verified webhook signatures protect your users and revenue.',
    commitments: [
      'Row-level workspace isolation and server-side access checks on every route',
      'Idempotent payment, ERP, and Shopify webhook retry pipelines',
      'Audit-ready dependency hygiene and least-privilege cloud credentials',
    ],
    deliveryNote: 'Built to hold up under real enterprise customer security reviews.',
  },
  {
    id: 'weekly-staging',
    index: '05',
    title: 'Weekly Working Staging',
    category: 'collaboration',
    categoryLabel: 'Delivery Cadence',
    benchmark: 'Friday Live Previews',
    summary:
      'Stakeholders click through real working features on staging URLs and test builds every single week instead of waiting for month-end slide decks.',
    commitments: [
      'Continuous staging deployments linked to milestone acceptance checklists',
      'Early mobile and storefront testing on real viewport sizes',
      'Predictable sprint rhythm with transparent backlog tracking',
    ],
    deliveryNote: 'Early feedback catches edge cases weeks before launch day.',
  },
  {
    id: 'transparent-handover',
    index: '06',
    title: 'Clean Operations Handover',
    category: 'ownership',
    categoryLabel: 'Continuity & Runbooks',
    benchmark: 'Zero Lock-In Architecture',
    summary:
      'Cloud hosting, CI/CD pipelines, domain DNS, and observability alerts run under your accounts with clear runbooks for effortless scaling.',
    commitments: [
      'Production deployed directly to your AWS, GCP, Vercel, or Shopify accounts',
      'Automated CI/CD workflows and documented rollback procedures',
      'Live architectural walkthrough session with your internal stakeholders',
    ],
    deliveryNote: 'Your product stays fast, maintainable, and fully under your command.',
  },
];


