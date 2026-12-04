export type VentureCategory = 'all' | 'operations-ai' | 'ecommerce-shopify' | 'scheduling';
export type ClientProjectCategory = 'all' | 'shopify-commerce' | 'healthtech-mobile' | 'b2b-saas';
export type ServiceCategory = 'all' | 'ai-automation' | 'apps-saas' | 'design-systems';
export type ServiceIconKey =
  | 'sparkles'
  | 'bot'
  | 'message'
  | 'smartphone'
  | 'globe'
  | 'layers'
  | 'code'
  | 'palette'
  | 'plug';

export interface ProductLegalInfo {
  entity: string;
  copyright: string;
  contactEmail?: string;
  contactUrl?: string;
  privacyUrl?: string;
  termsUrl?: string;
  notes: string;
}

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
  logoPath?: string;
  logoAlt?: string;
  legalInfo?: ProductLegalInfo;
}

export interface ConceptShowcase {
  id: string;
  index: string;
  name: string;
  tagline: string;
  statusLabel: 'Concept Showcase · Capability Demo';
  isConcept: true;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  platforms: string;
  summary: string;
  capabilities: string[];
  architectureHighlights: string[];
  recommendedSurface: 'web-saas' | 'mobile-app' | 'shopify-app' | 'ai-agent';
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
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  iconKey: ServiceIconKey;
  recommendedSurface: 'web-saas' | 'mobile-app' | 'shopify-app' | 'ai-agent';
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
  lightLogoPath: '/assets/aistudio/Glossy_Lavender_Ribbon_Emblem_7b48ceec.png',
  heroStudioImagePath: '/src/assets/images/hero_agency_showcase_1796209724731.jpg',
  heroStudioImageAlt:
    'Hindara Labs international keynote showcase displaying AI agent orchestration, SaaS platforms, and multi-device digital product interfaces',
  aboutTeamImagePath: '/src/assets/images/about_studio_team_warm_1796281725688.jpg',
  aboutTeamImageAlt:
    'Hindara Labs senior software engineers and product designers smiling and reviewing product wireframes around a sunlit studio table',
  supportCollabImagePath: '/src/assets/images/support_squad_collab_warm_1796281725524.jpg',
  supportCollabImageAlt:
    'Hindara Labs engineering specialists collaborating over a live product architecture review in a modern daylight workspace',
  studioDeskImagePath: '/src/assets/images/studio_architecture_desk_1795070961032.jpg',
  studioDeskImageAlt:
    'Hindara Labs engineering studio workstation displaying cloud topology, SaaS interfaces, and mobile builds',
  bioLead:
    'Hindara Labs is an architecture-first AI, SaaS, mobile application, and custom software engineering agency partnering with funded startups, scaleups, and enterprise product teams worldwide.',
  bioExtended:
    'Rather than shipping fragile prototypes or delegating work to disconnected subcontractors, our senior engineering squads combine grounded AI agents and evaluation pipelines, sub-second web platforms, offline-ready iOS and Android apps, UI/UX design systems, and idempotent API integrations inside one accountable team. Operating live commercial platforms including TidyFlow, SlotWise, TidyAgent, and TidySync keeps our standards anchored in real production uptime.',
  founderNote: {
    name: 'Suleman Khan',
    title: 'Founder & Principal Architect',
    summary:
      'Founded Hindara Labs to replace bloated dev-shop layers with senior-led software craftsmanship—pairing architectural ownership across AI, web, mobile, and SaaS systems with weekly live staging releases.',
  },
  achievements: [
    {
      metric: '40+',
      label: 'Client Builds & Live Systems',
      detail:
        'Enterprise AI agents, multi-tenant SaaS products, native mobile apps, and headless commerce architectures shipped for growth-stage and enterprise teams.',
    },
    {
      metric: '6+',
      label: 'Commercial SaaS Products',
      detail:
        'Real-world software platforms engineered and operated by Hindara Labs—including TidyFlow, SlotWise, TidyAgent, and TidySync.',
    },
    {
      metric: '4.9 ★',
      label: 'Verified Client Rating',
      detail:
        'Rated 4.9 out of 5 across 42 client engineering engagements, Shopify App Store deployments, and ongoing product retainers.',
    },
    {
      metric: '100%',
      label: 'IP & Code Ownership',
      detail:
        'Every line of code, model pipeline, cloud configuration, and design system ships directly into your GitHub organization from day one.',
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

export const PARTNER_PLATFORMS = [
  { id: 'shopify', name: 'Shopify Plus', detail: 'Enterprise Commerce' },
  { id: 'aws', name: 'AWS Cloud', detail: 'Cloud Infrastructure' },
  { id: 'openai', name: 'OpenAI & Gemini', detail: 'LLM & AI Agents' },
  { id: 'nextjs', name: 'Next.js & Vercel', detail: 'Web Engineering' },
  { id: 'stripe', name: 'Stripe Connect', detail: 'Global Billing' },
  { id: 'react-native', name: 'React Native', detail: 'iOS & Android' },
  { id: 'webflow', name: 'Webflow', detail: 'Brand Sites & AI' },
  { id: 'postgres', name: 'PostgreSQL', detail: 'Multi-Tenant Data' },
] as const;

export const SAAS_VENTURES: SaaSVenture[] = [
  {
    id: 'tidyflow',
    index: '01',
    name: 'TidyFlow',
    tagline: 'Cleaning Business Management & Field Operations Platform',
    summary:
      'Production multi-tenant SaaS built by Hindara Labs for cleaning and field-service companies worldwide. Centralizes recurring job dispatch, crew rotas, GPS-verified check-ins, live timers, photo checklists, payroll reporting, and QuickBooks synchronization across web, iOS, and Android.',
    url: 'https://tidyflowapp.com/',
    category: 'operations-ai',
    categoryLabel: 'Live Product · Operations SaaS',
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
    imagePath: '/images/products/tidyflow-hero.png',
    imageAlt: 'TidyFlow web Dispatch Board alongside its iOS and Android field crew mobile app',
    logoPath: '/images/products/tidyflow-logo.png',
    logoAlt: 'TidyFlow product logo',
    legalInfo: {
      entity: 'TidyFlow Operations Ltd.',
      copyright: '© 2026 TidyFlow Operations Ltd. All rights reserved.',
      contactEmail: 'tidyflaw@gmail.com',
      contactUrl: 'https://tidyflowapp.com/contact',
      notes:
        'Commercial field operations SaaS supporting desktop web consoles and offline-ready iOS 14+ and Android 10+ mobile companions.',
    },
  },
  {
    id: 'tidyagent',
    index: '02',
    name: 'TidyAgent',
    tagline: 'AI Support & Sales Chatbot for Webflow, Wix & Shopify Store Owners',
    summary:
      'Live conversational AI assistant engineered for Webflow sites, Wix websites, and Shopify stores. TidyAgent embeds onto any brand site in minutes—automatically indexing product catalogs, pricing, and policies to answer shopper inquiries, recommend items, and qualify leads 24/7.',
    url: 'https://agent.tidyflowapp.com/',
    secondaryUrl: {
      label: 'Shopify App Store',
      href: 'https://apps.shopify.com/tidy-agent',
    },
    category: 'operations-ai',
    categoryLabel: 'Live Product · AI Chatbot',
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
      'TidyAgent conversational AI chatbot running live inside an online storefront for Webflow, Wix, and Shopify',
    logoPath: '/images/products/tidyagent-logo.png',
    logoAlt: 'tidyAgent AI chatbot logo',
    legalInfo: {
      entity: 'tidyAgent (Hindara Labs)',
      copyright: '© 2026 tidyAgent. All rights reserved.',
      contactEmail: 'support@tidyflowapp.com',
      privacyUrl: 'https://agent.tidyflowapp.com/privacy',
      termsUrl: 'https://agent.tidyflowapp.com/terms',
      notes:
        'Privacy Policy & Terms (updated Aug 25, 2026): tidyAgent serves as data controller for merchant accounts and data processor for live Wix, Webflow, and Shopify visitor chats.',
    },
  },
  {
    id: 'tidysync',
    index: '03',
    name: 'TidySync',
    tagline: 'Published Shopify Data & Catalog Synchronization App',
    summary:
      'Production Shopify App Store integration engineered to keep high-volume merchant catalogs, inventory counts, orders, and operational spreadsheets continuously synchronized without fragile manual CSV exports.',
    url: 'https://sync.tidyflowapp.com/',
    secondaryUrl: {
      label: 'Shopify App Store',
      href: 'https://apps.shopify.com/tidysync',
    },
    category: 'ecommerce-shopify',
    categoryLabel: 'Live Product · Shopify Integration',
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
    logoPath: '/images/products/tidysync-logo.png',
    logoAlt: 'TidySync Shopify integration logo',
    legalInfo: {
      entity: 'TidySync (Hindara Labs)',
      copyright: '© 2026 TidySync. All rights reserved.',
      contactEmail: 'support@tidyflowapp.com',
      privacyUrl: 'https://sync.tidyflowapp.com/privacy',
      termsUrl: 'https://sync.tidyflowapp.com/terms',
      notes:
        'Privacy Policy & Terms (updated Aug 30, 2026): Embedded Shopify Admin app handling verified shop domains, offline OAuth tokens, and store catalog synchronization.',
    },
  },
  {
    id: 'stocksentry',
    index: '04',
    name: 'StockSentry',
    tagline: 'Real-Time Inventory Surveillance & Stock-Out Protection',
    summary:
      'Proactive stock monitoring and inventory defense SaaS for high-velocity sellers. Detects low-stock velocity spikes early, protects active listings from unexpected stock-outs, and surfaces replenishment alerts before acquisition spend is wasted.',
    url: 'https://stocksentry.tidyflowapp.com/',
    category: 'ecommerce-shopify',
    categoryLabel: 'Live Product · E-Commerce Defense',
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
    imageAlt: 'StockSentry inventory shield and SKU surveillance telemetry dashboard',
    legalInfo: {
      entity: 'Hindara Labs',
      copyright: '© 2026 Hindara Labs. All rights reserved.',
      contactEmail: 'hindarapro@gmail.com',
      notes: 'Owned and maintained by Hindara Labs for merchant inventory velocity surveillance.',
    },
  },
  {
    id: 'aftersale',
    index: '05',
    name: 'AfterSale OS',
    tagline: 'Warranty & After-Sales Claims OS for Shopify Merchants',
    summary:
      'Complete post-purchase infrastructure for Shopify brands. Enables customers to register purchases, verify warranty coverage, and submit photo-backed claims through a branded portal while merchants govern rules and analytics in one dashboard.',
    url: 'https://aftersale.tidyflowapp.com/',
    category: 'ecommerce-shopify',
    categoryLabel: 'Live Product · Post-Purchase SaaS',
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
    imageAlt: 'AfterSale OS warranty registration certificates and merchant claims portal',
    legalInfo: {
      entity: 'Hindara Labs',
      copyright: '© 2026 Hindara Labs. All rights reserved.',
      contactEmail: 'hindarapro@gmail.com',
      notes: 'Owned and operated by Hindara Labs for automated warranty registration and claims management.',
    },
  },
  {
    id: 'slotwise',
    index: '06',
    name: 'SlotWise',
    tagline: 'Online Booking & Appointment Scheduling Platform',
    summary:
      'Lightweight, theme-adaptable appointment booking and calendar scheduling SaaS built by Hindara Labs to embed cleanly into Webflow, Wix, Shopify, or custom websites—pairing an intuitive customer booking flow with a centralized availability console.',
    url: 'https://slotwise.hindaralabs.com/',
    category: 'scheduling',
    categoryLabel: 'Live Product · Scheduling SaaS',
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
    imagePath: '/images/products/slotwise-hero.png',
    imageAlt: 'SlotWise 3D appointment booking calendar, reminders, and timezone scheduling preview',
    logoPath: '/images/products/slotwise-logo.png',
    logoAlt: 'SlotWise online booking platform logo',
    legalInfo: {
      entity: 'Slotwise by Hindara Labs',
      copyright: '© 2026 Slotwise by Hindara Labs. All rights reserved.',
      contactEmail: 'hindarapro@gmail.com',
      privacyUrl: 'https://slotwise.hindaralabs.com/privacy',
      termsUrl: 'https://slotwise.hindaralabs.com/terms',
      notes:
        'Privacy Notice (updated Nov 26, 2026): Data controller Hindara Labs. Covers Webflow Designer Extension, hosted booking widget, Stripe, Google Calendar, and Zoom/Teams sync.',
    },
  },
];

export const CONCEPT_SHOWCASES: ConceptShowcase[] = [
  {
    id: 'aetherflow-ai',
    index: 'Concept 01',
    name: 'AetherFlow AI',
    tagline: 'Autonomous Multi-Agent & RAG Workflow Studio',
    statusLabel: 'Concept Showcase · Capability Demo',
    isConcept: true,
    category: 'ai-automation',
    categoryLabel: 'AI Agents & Automation Concept',
    platforms: 'Concept Web App · LLM & RAG Pipeline',
    summary:
      'Conceptual architecture demonstrating how Hindara Labs designs visual multi-agent orchestration studios—connecting retrieval-augmented generation (RAG), human-in-the-loop approvals, and auditable API tool execution for enterprise teams.',
    capabilities: [
      'Visual node canvas wiring CRM triggers to multi-step LLM agents',
      'Vector knowledge grounding with source citation verification',
      'Deterministic latency telemetry, guardrails & token cost ceilings',
      'Audit trail logs tailored for GDPR and EU AI Act readiness',
    ],
    architectureHighlights: [
      'Event-driven Python & TypeScript orchestrator with streaming execution state',
      'Dual-index semantic retrieval + hybrid PostgreSQL metadata filtering',
      'Human-escalation checkpoints before high-stakes ERP or billing mutations',
    ],
    recommendedSurface: 'ai-agent',
    imagePath: '/src/assets/images/concept_novaops_ai_1796209727907.jpg',
    imageAlt:
      'AetherFlow AI multi-agent workflow builder and telemetry dashboard concept UI on soft lavender canvas',
  },
  {
    id: 'pulsepay-mobile',
    index: 'Concept 02',
    name: 'PulsePay Mobile',
    tagline: 'Cross-Border Multi-Currency Mobile App (iOS & Android)',
    statusLabel: 'Concept Showcase · Capability Demo',
    isConcept: true,
    category: 'apps-saas',
    categoryLabel: 'iOS & Android Mobile Concept',
    platforms: 'Concept Mobile App · iOS & Android',
    summary:
      'Conceptual mobile fintech & treasury experience illustrating our UI/UX and React Native / native mobile capabilities—featuring real-time USD/EUR/GBP balance views, biometric approvals, and automated invoice reconciliation.',
    capabilities: [
      'Real-time multi-currency balance tracking & FX settlement previews',
      'Biometric-gated transfer approvals and instant virtual card controls',
      'Interactive cash-flow sparklines and category anomaly alerts',
      'Offline-resilient state caching for frequent international travelers',
    ],
    architectureHighlights: [
      'Native iOS & Android biometric keychain integration paired with 60fps gestures',
      'Idempotent ledger API contracts eliminating duplicate transfer triggers',
      'WCAG-compliant high-contrast typography across light and dark mobile themes',
    ],
    recommendedSurface: 'mobile-app',
    imagePath: '/src/assets/images/concept_pulsepay_mobile_1796209727602.jpg',
    imageAlt:
      'PulsePay dual smartphone concept interface showcasing mobile fintech analytics and multi-currency balances',
  },
  {
    id: 'vantagecloud-api',
    index: 'Concept 03',
    name: 'VantageCloud API Hub',
    tagline: 'Enterprise Billing, SaaS Telemetry & System Integration Hub',
    statusLabel: 'Concept Showcase · Capability Demo',
    isConcept: true,
    category: 'design-systems',
    categoryLabel: 'SaaS & Enterprise API Concept',
    platforms: 'Concept SaaS Portal · REST & GraphQL Hub',
    summary:
      'Conceptual B2B SaaS control plane showcasing how Hindara Labs architects complex third-party integrations, usage-based Stripe Connect billing, and live ERP synchronization dashboards for scaling software companies.',
    capabilities: [
      'Unified API gateway connecting Salesforce, HubSpot, NetSuite & Stripe',
      'Dead-letter webhook inspector with one-click payload replay',
      'Multi-tenant role permissions, SSO readiness & granular audit exports',
      'Executive revenue & automated usage-metering analytics console',
    ],
    architectureHighlights: [
      'Zero-downtime queue workers built for burst enterprise webhook throughput',
      'Strict tenant-scoped PostgreSQL schemas with automated SLA alerting',
      'Interactive UI component library ready for white-label partner portals',
    ],
    recommendedSurface: 'web-saas',
    imagePath: '/src/assets/images/project_klarapay_saas_1795070960498.jpg',
    imageAlt:
      'VantageCloud enterprise API billing and multi-tenant SaaS analytics concept interface',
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
      'Custom headless Shopify Plus botanical retail website displayed on desktop monitor and smartphone cart drawer',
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
      'HealWell clinical scheduling web dashboard on tablet beside React Native patient mobile app',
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
      'Dual-screen laptop B2B freight dispatch board and ruggedized driver invoice ledger tablet',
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
      'TreasuryFlow B2B cash-flow analytics and automated invoicing web platform displayed on laptop',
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
    codename: 'Enterprise AI Evaluation Lab',
    focus: 'Agent Guardrails & Accuracy Telemetry',
    description:
      'Internal evaluation harnesses benchmarking RAG citation grounding, API tool execution accuracy, and compliance logging before shipping AI systems to enterprise clients.',
    stage: 'In Active R&D',
  },
  {
    index: '08',
    codename: 'Vertical AI & Automation SaaS',
    focus: 'Commercial Software Incubation',
    description:
      'Hindara Labs continuously validates practical B2B problems and engineers focused SaaS tools alongside our client agency practice.',
    stage: 'Pipeline Open',
  },
];

export const SERVICE_CAPABILITIES: ServiceCapability[] = [
  {
    id: 'ai-development',
    index: '01',
    category: 'ai-automation',
    categoryLabel: 'AI & Automation',
    iconKey: 'sparkles',
    recommendedSurface: 'ai-agent',
    title: 'AI Development & AI-Powered Solutions',
    description:
      'Production hybrid RAG search, permission-filtered vector pipelines, citation grounding, and automated accuracy evaluation suites—built beyond fragile chat wrappers.',
    stack: 'Python · Gemini & OpenAI · pgvector · FastAPI · Automated Evals',
  },
  {
    id: 'ai-agents',
    index: '02',
    category: 'ai-automation',
    categoryLabel: 'AI & Automation',
    iconKey: 'bot',
    recommendedSurface: 'ai-agent',
    title: 'AI Agents & Intelligent Automation',
    description:
      'Stateful multi-step AI agents executing CRM, ERP, finance, and ops workflows with deterministic schema guardrails, cost-capped routing, and human review gates.',
    stack: 'Multi-Agent Systems · Typed Tool Calling · Queues · Audit Logs',
  },
  {
    id: 'ai-chatbots',
    index: '03',
    category: 'ai-automation',
    categoryLabel: 'AI & Automation',
    iconKey: 'message',
    recommendedSurface: 'ai-agent',
    title: 'AI Chatbots & Conversational AI',
    description:
      'Sub-second catalog-grounded AI concierges for Shopify, Webflow, Wix, and client portals delivering multilingual support, lead capture, and instant escalation.',
    stack: 'Streaming Chat · Multilingual Voice · Catalog Grounding · Handoff',
  },
  {
    id: 'mobile-apps',
    index: '04',
    category: 'apps-saas',
    categoryLabel: 'Mobile, Web & SaaS',
    iconKey: 'smartphone',
    recommendedSurface: 'mobile-app',
    title: 'Mobile App Development (iOS & Android)',
    description:
      'Offline-resilient native and cross-platform mobile applications with local sync queues, biometric security, 60fps gestures, and guided App Store & Play launches.',
    stack: 'Swift · Kotlin · React Native · Flutter · App Store & Play',
  },
  {
    id: 'website-development',
    index: '05',
    category: 'apps-saas',
    categoryLabel: 'Mobile, Web & SaaS',
    iconKey: 'globe',
    recommendedSurface: 'web-saas',
    title: 'Website Design & Development',
    description:
      'Conversion-engineered flagship websites, edge-cached Next.js platforms, and headless Shopify Plus storefronts built for sub-second mobile browsing.',
    stack: 'Next.js · React · TypeScript · Shopify Plus · Edge CDN',
  },
  {
    id: 'saas-development',
    index: '06',
    category: 'apps-saas',
    categoryLabel: 'Mobile, Web & SaaS',
    iconKey: 'layers',
    recommendedSurface: 'web-saas',
    title: 'SaaS Product Development',
    description:
      'Organization-first 0-to-1 multi-tenant SaaS products shipping with role-based permissions, idempotent Stripe Connect usage billing, and automated CI/CD.',
    stack: 'Multi-Tenant PostgreSQL · Stripe Billing · Next.js · Node.js',
  },
  {
    id: 'custom-software',
    index: '07',
    category: 'design-systems',
    categoryLabel: 'Software, UI/UX & APIs',
    iconKey: 'code',
    recommendedSurface: 'web-saas',
    title: 'Custom Software Development',
    description:
      'Bespoke internal platforms, operational dispatch control towers, legacy modernization, and GDPR-aligned enterprise software owned cleanly in your repo.',
    stack: 'TypeScript · Python · Go · Cloud DevOps · Automated QA',
  },
  {
    id: 'ui-ux-design',
    index: '08',
    category: 'design-systems',
    categoryLabel: 'Software, UI/UX & APIs',
    iconKey: 'palette',
    recommendedSurface: 'web-saas',
    title: 'UI/UX Design',
    description:
      'High-clarity product design systems, AI workflow ergonomics (streaming feedback, citation drawers, error recovery), and WCAG AA accessible Figma prototypes.',
    stack: 'Figma Systems · Interactive Prototypes · Design Tokens · WCAG AA',
  },
  {
    id: 'api-integrations',
    index: '09',
    category: 'design-systems',
    categoryLabel: 'Software, UI/UX & APIs',
    iconKey: 'plug',
    recommendedSurface: 'shopify-app',
    title: 'API Development & System Integrations',
    description:
      'Idempotent REST and GraphQL APIs connecting QuickBooks, NetSuite, Salesforce, Shopify Plus, Stripe, and ERPs with resilient dead-letter retry queues.',
    stack: 'GraphQL · REST · Idempotent Webhooks · ERP & CRM Sync',
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: '01',
    title: 'Dedicated senior squads—zero mystery handoffs',
    detail:
      'You collaborate directly with the Hindara Labs AI architects, engineers, and product designers shipping your roadmap. We maintain tight accountability inside one senior team from kickoff to launch.',
  },
  {
    number: '02',
    title: 'Right-fit engineering for global enterprise standards',
    detail:
      'Every product has distinct latency, compliance, and scaling realities. Our team builds across Python, TypeScript, React, Next.js, Node.js, Go, Swift, Kotlin, React Native, Flutter, Shopify Plus, AWS, and GCP.',
  },
  {
    number: '03',
    title: 'Battle-tested through real commercial software',
    detail:
      'Alongside client projects worldwide, Hindara Labs operates commercial SaaS products of our own—giving our team sharp judgment around uptime, billing accuracy, and retention UX.',
  },
  {
    number: '04',
    title: '100% clean IP and repository ownership from day one',
    detail:
      'Every commit, infrastructure script, and automated test suite lands directly inside your own GitHub organization with zero vendor lock-in.',
  },
];

export const AGENCY_COMPARISON: StudioComparisonRow[] = [
  {
    dimension: 'Who ships your code',
    hindaraWay: 'Senior Hindara Labs AI architects, engineers & product designers',
    typicalAgency: 'Rotating junior contractors & anonymous outsourcing layers',
  },
  {
    dimension: 'AI & software breadth',
    hindaraWay: 'Full-spectrum AI agents, RAG, mobile, SaaS, UI/UX & API systems',
    typicalAgency: 'Single-template builds wrapped in surface-level wrappers',
  },
  {
    dimension: 'Delivery rhythm',
    hindaraWay: 'Weekly live staging drops & overlapping sprint hours',
    typicalAgency: 'Slow account-manager status slides with vague timelines',
  },
  {
    dimension: 'Security & compliance',
    hindaraWay: '100% client IP, parameterized APIs, tenant isolation & GDPR rigor',
    typicalAgency: 'Ad-hoc scripts, unclear IP terms & brittle third-party debt',
  },
];

export const ENGAGEMENT_TRACKS: EngagementTrack[] = [
  {
    id: 'mvp-build',
    index: '01',
    title: '0 → 1 SaaS & AI Product Build',
    cadence: '4–8 Weeks Target Launch',
    idealFor: 'Founders & Product Teams',
    startingAt: 'From $5,000 fixed scope',
    description:
      'Take a new AI platform, SaaS application, or custom enterprise portal from architectural discovery and UI/UX design through to production launch.',
    deliverables: [
      'System architecture, UI/UX design system & database modeling',
      'Full-stack web application, AI pipelines & admin dashboard',
      'Auth, billing, automated tests & production deployment',
    ],
  },
  {
    id: 'fractional-cto',
    index: '02',
    title: 'Dedicated Engineering Squad & Retainer',
    cadence: 'Ongoing Monthly Retainer',
    idealFor: 'Scaleups & Global Enterprises',
    startingAt: 'Monthly agency retainer',
    description:
      'Embed our senior AI engineers, product designers, and full-stack architects into your roadmap to ship high-impact capabilities every week.',
    deliverables: [
      'Weekly architecture, AI agent & full-stack feature sprints',
      'Performance, cloud scalability & GDPR security hardening',
      'Dedicated team communication & continuous QA',
    ],
  },
  {
    id: 'mobile-shopify',
    index: '03',
    title: 'Mobile, Chatbot & API Integration Build',
    cadence: '3–6 Weeks Fixed Scope',
    idealFor: 'Enterprise Brands & Services',
    startingAt: 'From $3,500 focused build',
    description:
      'Focused delivery of iOS & Android mobile apps, custom conversational AI chatbots, headless storefronts, and mission-critical ERP or billing APIs.',
    deliverables: [
      'Production mobile app, AI concierge, or custom storefront',
      'App Store / Play Store / Shopify review readiness',
      'Clean ERP, CRM, QuickBooks & webhook integrations',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-is-founder',
    question: 'Who is the team behind Hindara Labs?',
    answer:
      'Hindara Labs is an international digital technology and AI engineering agency led by Founder & Principal Architect Suleman Khan alongside our multidisciplinary team of AI engineers, full-stack architects, iOS and Android developers, UI/UX designers, and integration specialists.',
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
      'Yes. Alongside client development services, Hindara Labs built and operates live SaaS products including TidyFlow (tidyflowapp.com), SlotWise (slotwise.hindaralabs.com), TidyAgent, TidySync, StockSentry, and AfterSale OS—demonstrating production software engineering firsthand.',
  },
  {
    id: 'how-hire-me',
    question: 'How can I hire the Hindara Labs team for a custom build or client project?',
    answer:
      'Use the project brief builder on our homepage or Services page to choose an engagement model and send your goals to hindarapro@gmail.com. Our team responds within one business day with a clear roadmap, timeline, and estimate.',
  },
  {
    id: 'timeline-pricing',
    question: 'What does a typical build timeline and delivery model look like?',
    answer:
      'Focused AI agents, conversational chatbots, API integrations, and mobile MVPs typically ship in 3 to 6 weeks, while full multi-tenant SaaS platforms launch in 4 to 8 weeks. Every engagement includes weekly working builds, clear milestone estimates, and 100% source ownership.',
  },
  {
    id: 'tech-stack-expertise',
    question: 'What technologies and AI frameworks does Hindara Labs work with?',
    answer:
      'Our team engineers across Python, TypeScript, React, Next.js, Node.js, Go, Swift, Kotlin, React Native, Flutter, PostgreSQL, vector databases, RAG pipelines, LLM orchestration, Shopify Plus, AWS, and GCP—always choosing what fits your business goals best.',
  },
  {
    id: 'why-hindara-vs-agency',
    question: 'Why choose Hindara Labs over a traditional software agency?',
    answer:
      'Many traditional agencies sell senior expertise and delegate delivery to disconnected subcontractors. At Hindara Labs, you work directly with senior architects and product designers who build commercial software of their own, enforce GDPR and enterprise security standards, and ship working builds weekly.',
  },
  {
    id: 'ai-guardrails-cost',
    question: 'How do you prevent AI hallucinations, data leaks, and runaway token costs?',
    answer:
      'Every AI agent and RAG workflow we engineer enforces row-level tenant isolation, permission-filtered retrieval, strict typed JSON tool schemas with human approval gates for high-stakes mutations, intelligent model routing and response caching, and automated evaluation suites before production release.',
  },
];

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'Discovery & Product Scoping',
    shortTitle: 'Discovery & Scope',
    timeframe: 'Week 1',
    summary: 'Align business metrics, AI feasibility, and fixed milestone scope.',
    focus:
      'Before writing production code, we map user workflows, data compliance boundaries, and third-party APIs so timeline and engineering priorities stay unambiguous.',
    activities: [
      'Stakeholder discovery workshops clarifying revenue goals, user roles, and edge cases',
      'End-to-end journey mapping across AI workflows, B2B web dashboards, and mobile surfaces',
      'Integration feasibility review across OpenAI, Gemini, Stripe Connect, QuickBooks, and ERP feeds',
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
    summary: 'Translate user journeys into cohesive interfaces, design tokens, and data models.',
    focus:
      'We design responsive layouts, interaction states, and relational schemas together so visual craft and backend data models align without rework.',
    activities: [
      'Interactive Figma flows covering onboarding, AI copilot panels, dashboards, and mobile screens',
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
    summary: 'Build APIs, AI agents, web modules, auth, billing, and mobile apps in weekly drops.',
    focus:
      'Our senior engineering team ships functional, tested modules directly into your staging environment every week—giving teams real software to inspect, not static status slides.',
    activities: [
      'Authentication, workspace roles, and row-level tenant isolation implemented upfront',
      'AI agent orchestration, RAG retrieval endpoints, and Stripe subscription or usage billing',
      'React / Next.js web dashboards paired with iOS & Android mobile builds where scoped',
      'Weekly live staging deployments on Friday with recorded walkthroughs and direct feedback loops',
    ],
    deliverables: [
      'Versioned Frontend, AI & Backend Codebase',
      'Live Weekly Staging Deployments',
      'Working Auth, Billing & Workflow Pipelines',
    ],
    exitGate: 'Feature-complete 0 → 1 product operating end-to-end on staging.',
  },
  {
    id: 'integrations-qa',
    step: '04',
    title: 'Integrations, QA & Performance Hardening',
    shortTitle: 'Integrations & QA',
    timeframe: 'Weeks 5–6',
    summary: 'Verify webhooks, AI guardrails, automated tests, security rules, and sub-second speed.',
    focus:
      'Production software earns trust under real load. We test failure paths, prompt injection guardrails, retry queues, mobile touch behavior, and payload sizes before customers touch the app.',
    activities: [
      'Resilient webhook consumers and two-way sync across CRM, QuickBooks, Shopify, and ERP APIs',
      'Automated unit, API, and end-to-end checks covering billing, validation, and edge states',
      'Bundle splitting, image sizing, and API query indexing tuned for sub-second interaction',
      'Cross-browser desktop and real-viewport mobile verification for zero layout drift',
    ],
    deliverables: [
      'Automated Logic & API Verification Suite',
      'Security, Permissions & AI Guardrail Hardening',
      'Mobile & Web Performance Audit Sign-Off',
    ],
    exitGate: 'Zero critical defects across desktop, mobile, and connected APIs.',
  },
  {
    id: 'deployment-handover',
    step: '05',
    title: 'Production Deployment & Clean Handover',
    shortTitle: 'Launch & Handover',
    timeframe: 'Launch & Beyond',
    summary: 'Execute zero-downtime rollout, monitoring setup, and complete repository ownership.',
    focus:
      'We launch smoothly to production, wire up error alerting and uptime checks, and hand over clean documentation so your organization holds 100% control from day one.',
    activities: [
      'Production cloud setup, DNS cutover, and automated CI/CD deployment pipeline',
      'Structured error tracking, webhook health alerts, and database backup verification',
      'Architecture documentation, environment setup guide, and stakeholder walkthrough session',
      'Optional post-launch iteration sprints or App Store / Play Store release follow-through',
    ],
    deliverables: [
      'Live Production Release & CI/CD Pipeline',
      '100% Client-Owned GitHub Repository & Docs',
      'Observability Alerts & Post-Launch Runbook',
    ],
    exitGate: 'Live production software serving users with full organizational ownership.',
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
      'Every commit, database migration, AI prompt template, and cloud deployment config lives inside your GitHub organization with zero vendor lock-in.',
    commitments: [
      'Direct pushes into client-owned repositories from sprint one',
      'Clean environment templates, API docs, and setup scripts included',
      'Full intellectual property rights transferred automatically on delivery',
    ],
    deliveryNote: 'Ready for your internal engineers or long-term Hindara Labs retainers anytime.',
  },
  {
    id: 'senior-engineering',
    index: '02',
    title: 'Senior-Led Engineering',
    category: 'engineering',
    categoryLabel: 'Architecture & QA',
    benchmark: '100% Peer-Reviewed Releases',
    summary:
      'Principal architects and senior developers design schemas, AI pipelines, mobile apps, and storefronts—never outsourcing client builds to unvetted junior pools.',
    commitments: [
      'Relational data boundaries and role permissions designed upfront',
      'Right-fit stacks across Python, TypeScript, React, mobile, cloud, and Shopify Plus',
      'Automated test coverage and real-browser verification before release',
    ],
    deliveryNote: 'Consistent engineering rigor trusted by enterprise product teams.',
  },
  {
    id: 'founder-access',
    index: '03',
    title: 'Direct-to-Founder Access',
    category: 'collaboration',
    categoryLabel: 'Leadership & Comms',
    benchmark: 'Weekly Live Staging Reviews',
    summary:
      'Collaborate directly with Hindara Labs technical leadership and the senior engineers shipping your product—eliminating slow account-manager relays.',
    commitments: [
      'Shared Slack channel and direct engineering access from kickoff through launch',
      'Architecture trade-offs and milestone priorities reviewed straight with leads',
      'Clear weekly product demos with overlapping international time zone coverage',
    ],
    deliveryNote: 'Accountable technical leadership embedded into every weekly sprint.',
  },
  {
    id: 'security-by-default',
    index: '04',
    title: 'Security & GDPR Readiness',
    category: 'engineering',
    categoryLabel: 'Data & AI Hardening',
    benchmark: 'Zero Hardcoded Secrets',
    summary:
      'Parameterized database queries, strict multi-tenant isolation, GDPR-aligned data boundaries, and verified webhook signatures safeguard your users.',
    commitments: [
      'Row-level workspace isolation and server-side access checks on every route',
      'Idempotent payment, ERP, and Shopify webhook retry pipelines',
      'Strict AI data privacy controls preventing unauthorized training retention',
    ],
    deliveryNote: 'Built to pass enterprise procurement and EU/UK privacy reviews cleanly.',
  },
  {
    id: 'weekly-staging',
    index: '05',
    title: 'Weekly Working Staging',
    category: 'collaboration',
    categoryLabel: 'Delivery Cadence',
    benchmark: 'Friday Live Previews',
    summary:
      'Stakeholders test real working features on live staging URLs every single week instead of waiting for month-end slide decks.',
    commitments: [
      'Continuous staging deployments linked to milestone acceptance checklists',
      'Early mobile and storefront testing across real device viewports',
      'Predictable sprint cadence with transparent backlog tracking',
    ],
    deliveryNote: 'Early visibility catches edge cases weeks before launch day.',
  },
  {
    id: 'transparent-handover',
    index: '06',
    title: 'Clean Operations Handover',
    category: 'ownership',
    categoryLabel: 'Continuity & Runbooks',
    benchmark: 'Zero Lock-In Architecture',
    summary:
      'Cloud hosting, CI/CD pipelines, domain DNS, and observability alerts run under your organization accounts with clear runbooks for scaling.',
    commitments: [
      'Production deployed straight to your AWS, GCP, Vercel, or Shopify accounts',
      'Automated CI/CD workflows and documented rollback procedures',
      'Live architectural walkthrough session with your internal team',
    ],
    deliveryNote: 'Your technology remains resilient, documented, and fully under your command.',
  },
];
