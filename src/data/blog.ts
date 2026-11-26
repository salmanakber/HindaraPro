export type BlogCategory =
  | 'all'
  | 'web-architecture'
  | 'shopify-commerce'
  | 'saas-ai-engineering';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'all'>;
  categoryLabel: string;
  publishedAt: string;
  updatedAt: string;
  publishedLabel: string;
  readTimeMinutes: number;
  authorName: string;
  authorRole: string;
  coverImagePath: string;
  coverImageAlt: string;
  targetKeywords: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export const BLOG_CATEGORIES: Array<{ id: BlogCategory; label: string }> = [
  { id: 'all', label: 'All Insights' },
  { id: 'web-architecture', label: 'Web Architecture' },
  { id: 'shopify-commerce', label: 'Shopify & Commerce' },
  { id: 'saas-ai-engineering', label: 'SaaS & AI Engineering' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'sub-second-web-architecture-for-nextjs-and-shopify-plus',
    title: 'Sub-Second Storefronts: Engineering Fast React, Next.js & Shopify Plus Platforms',
    excerpt:
      'Heavy JavaScript bundles, third-party scripts, and unoptimized media silently cost brands mobile checkout conversions. Here is how Hindara Labs engineers sub-second storefronts and web apps.',
    category: 'web-architecture',
    categoryLabel: 'Web Architecture',
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-26',
    publishedLabel: 'Nov 2026',
    readTimeMinutes: 7,
    authorName: 'Suleman Khan',
    authorRole: 'Founder & Principal Architect, Hindara Labs',
    coverImagePath: '/src/assets/images/blog_technical_seo_architecture_1795680784524.jpg',
    coverImageAlt:
      'Hindara Labs web engineering workstation showing 98 performance score telemetry and clean architecture code',
    targetKeywords: [
      'headless Shopify Plus agency',
      'React web performance engineering',
      'Next.js custom web agency',
      'sub-second ecommerce storefront',
      'custom web platform engineering',
    ],
    keyTakeaways: [
      'Shipping a single lightweight HTML payload with clean server-rendered page metadata ensures every deep link loads cleanly on mobile networks and shares properly across channels.',
      'Replacing heavy runtime 3D hero scenes and synchronous third-party scripts cuts mobile First Contentful Paint from 4+ seconds down to under 1.1 seconds.',
      'Clean semantic markup, accessible typography, and disciplined edge caching drive higher organic discoverability and conversion lift together.',
    ],
    sections: [
      {
        heading: 'Why heavy frontends quietly drain mobile conversion',
        paragraphs: [
          'Too many modern websites look impressive on an office monitor over fiber Wi-Fi while forcing mobile shoppers to wait four seconds for megabytes of JavaScript to parse before a single button becomes clickable. Every extra second of delay between tapping a product link and viewing the cart drawer compounds abandonment.',
          'At Hindara Labs, storefront speed is designed into the architecture from day one rather than patched after launch. Whether building on Next.js App Router, custom React storefronts, or Shopify Plus Storefront APIs, we strip unnecessary runtime weight and deliver complete, structured pages straight from the server.',
        ],
      },
      {
        heading: 'Practical engineering rules we apply to every build',
        paragraphs: [
          'Speed and clarity come from eliminating waste rather than chasing complex tooling tricks. Across client launches and our own production web software, our engineering team audits every asset, bundle chunk, and API waterfall against strict performance budgets.',
        ],
        bullets: [
          'Keep above-the-fold hero layouts focused with crisp typography and properly sized imagery instead of blocking WebGL canvases.',
          'Defer non-critical interactive widgets until after first paint so primary content stays instantly responsive.',
          'Render clean, descriptive page titles, structured product data, and breadcrumb hierarchy for every route.',
          'Use optimistic state updates for slide-out cart drawers and filters so interactions feel instantaneous.',
        ],
      },
      {
        heading: 'Turning architectural discipline into measurable revenue',
        paragraphs: [
          'When we rebuilt a botanical DTC brand onto an edge-cached headless Shopify Plus storefront, mobile Largest Contentful Paint dropped from 4.2 seconds to 0.8 seconds—contributing directly to a 38% lift in repeat bundle orders.',
        ],
      },
    ],
    relatedServicePath: '/services',
    relatedServiceLabel: 'Explore Web & Storefront Engineering Services',
  },
  {
    slug: 'ai-chatbots-for-webflow-wix-and-shopify-stores',
    title: 'How AI Store Chatbots Lift Conversion on Webflow, Wix & Shopify Without Hurting Speed',
    excerpt:
      'Store owners want instant 24/7 product answers—but legacy chat widgets slow down mobile browsing. Here is how lightweight asynchronous AI concierges solve support and guide checkout cleanly.',
    category: 'shopify-commerce',
    categoryLabel: 'Shopify & Commerce',
    publishedAt: '2026-11-12',
    updatedAt: '2026-11-26',
    publishedLabel: 'Nov 2026',
    readTimeMinutes: 6,
    authorName: 'Suleman Khan',
    authorRole: 'Founder & Principal Architect, Hindara Labs',
    coverImagePath: '/src/assets/images/blog_ecommerce_ai_concierge_1795680785242.jpg',
    coverImageAlt:
      'Minimalist ecommerce storefront on laptop and smartphone running a fast embedded AI shopping concierge widget',
    targetKeywords: [
      'Webflow AI chatbot',
      'Wix AI chatbot',
      'Shopify AI support chatbot',
      'TidyAgent Shopify app',
      'ecommerce conversion rate optimization',
    ],
    keyTakeaways: [
      'Traditional live-chat widgets inject 400KB+ of synchronous bundles and heavy frames that sluggishly delay interactive storefront controls.',
      'An asynchronous sub-25KB embed trained automatically on live product catalogs, shipping rules, and policy pages answers sizing and compatibility questions in under two seconds.',
      'Connecting the AI assistant directly to lead capture and human escalation turns high-intent product questions into tracked revenue instead of abandoned carts.',
    ],
    sections: [
      {
        heading: 'The hidden conversion gap on high-intent product pages',
        paragraphs: [
          'Shoppers arriving on a brand website rarely abandon because they dislike the product. They leave because an unanswered pre-purchase question—compatibility across models, international shipping cutoffs, bulk pricing, or warranty terms—creates friction right before clicking Add to Cart.',
          'Static FAQ accordions bury answers three scrolls down. Meanwhile, staffing round-the-clock live support agents for lean DTC and service teams is rarely viable across time zones.',
        ],
      },
      {
        heading: 'Lessons from shipping TidyAgent across Webflow, Wix & the Shopify App Store',
        paragraphs: [
          'When our team engineered TidyAgent (live on the Shopify App Store at apps.shopify.com/tidy-agent and embeddable across Webflow and Wix), our first constraint was storefront speed. Store owners invest heavily in responsive Liquid and Webflow templates; a third-party widget has zero right to slow down mobile browsing.',
          'By deferring launcher hydration until first idle paint, streaming grounded responses from indexed catalog chunks, and isolating tenant rules cleanly on the backend, merchants get instant 24/7 product guidance with virtually zero performance drag.',
        ],
        bullets: [
          'One-line asynchronous installation compatible with Webflow Custom Code, Wix Head embeds, and Shopify Theme App Extensions.',
          'Automatic re-indexing when SKU pricing, return policies, or service pages change.',
          'Built-in guardrails preventing hallucinated discounts or fabricated stock availability.',
          'Seamless email and lead handoff when a buyer requests a custom bulk quote or human follow-up.',
        ],
      },
      {
        heading: 'When to deploy an off-the-shelf tool vs. a custom AI commerce workflow',
        paragraphs: [
          'If your Webflow, Wix, or Shopify storefront needs accurate catalog Q&A and lead capture today, an off-the-shelf widget like TidyAgent launches in five minutes. When brands require authenticated order lookups, ERP inventory checks, or multi-step custom quoting inside checkout, Hindara Labs architects bespoke AI workflows integrated straight into your commerce stack.',
        ],
      },
    ],
    relatedServicePath: '/projects',
    relatedServiceLabel: 'Inspect Our Shopify & AI Commerce Case Studies',
  },
  {
    slug: 'custom-software-and-saas-agency-vs-freelancers',
    title: 'Choosing a Dedicated Full-Service Digital Engineering Agency Over Outsourced Dev Shops',
    excerpt:
      'Why startups and growing brands burn months on agency middlemen—and what changes when one cohesive engineering and product design team ships your backend, frontend, mobile apps, and cloud infrastructure together.',
    category: 'saas-ai-engineering',
    categoryLabel: 'SaaS & AI Engineering',
    publishedAt: '2026-11-05',
    updatedAt: '2026-11-26',
    publishedLabel: 'Nov 2026',
    readTimeMinutes: 6,
    authorName: 'Suleman Khan',
    authorRole: 'Founder & Managing Director, Hindara Labs',
    coverImagePath: '/src/assets/images/blog_saas_product_engineering_1795680785393.jpg',
    coverImageAlt:
      'Agency engineering planning desk with clean software architecture wireframes and production laptop',
    targetKeywords: [
      'digital product agency',
      'custom software development agency',
      'SaaS MVP engineering agency',
      'dedicated software development team',
      'full stack web and mobile agency',
    ],
    keyTakeaways: [
      'Traditional agencies separate sales partners from the junior subcontractors who actually write your code—creating costly translation drift and brittle technical debt.',
      'Working with a dedicated full-service agency keeps system architecture, API security, UI craft, and weekly deployments inside one accountable engineering team.',
      'Evaluating an agency by the production systems it operates—not just pitch decks—reveals whether they understand uptime, billing edge cases, and real user scale.',
    ],
    sections: [
      {
        heading: 'The agency bait-and-switch that stalls 0-to-1 launches',
        paragraphs: [
          'Nearly every founder or VP of Product has lived through the same pattern: a polished sales director pitches a clean 8-week roadmap, contracts are signed, and two weeks later sprint calls are led by an account coordinator relaying messages to an external offshore pool.',
          'Without principal architectural oversight on day one, teams skip multi-tenant database boundaries, hardcode fragile third-party webhooks, and treat responsive accessibility as an afterthought. By month three, half the budget is spent refactoring foundational code.',
        ],
      },
      {
        heading: 'How Hindara Labs structures accountable digital agency delivery',
        paragraphs: [
          'Because Hindara Labs engineers both custom client platforms and commercial software products, our quality bar is grounded in real production consequences: uptime, payment idempotency, App Store compliance, and clean database migrations across web, mobile, and cloud systems.',
        ],
        bullets: [
          'Week 1 technical architecture & relational schema review before full UI buildout.',
          'Weekly working staging deployments you can click through on real devices—never static slide updates.',
          'Direct collaboration with the engineers and designers shipping your web, mobile, cloud, or commerce build.',
          '100% clean GitHub repository ownership, documented environment variables, and automated test coverage from day one.',
        ],
      },
      {
        heading: 'Choosing between fixed-scope sprints and retained product partners',
        paragraphs: [
          'New platforms, headless Shopify rebuilds, and React Native apps thrive on clear 4-to-8 week milestone builds with defined acceptance criteria. Post-launch scaleups and multi-product companies benefit from retained senior architecture capacity to unblock roadmaps, ship complex integrations, and mentor internal teams.',
        ],
      },
    ],
    relatedServicePath: '/services',
    relatedServiceLabel: 'View Agency Engagement Models & Timelines',
  },
  {
    slug: 'shopify-plus-integrations-inventory-webhooks-and-erp-sync',
    title: 'Engineering Resilient Shopify Plus Webhooks, Inventory Sync & QuickBooks Pipelines',
    excerpt:
      'Manual CSV exports and fragile Zapier chains break the moment order volume spikes. Learn how Hindara Labs builds idempotent Shopify GraphQL sync workers and accounting bridges.',
    category: 'shopify-commerce',
    categoryLabel: 'Shopify & Commerce',
    publishedAt: '2026-10-28',
    updatedAt: '2026-11-26',
    publishedLabel: 'Oct 2026',
    readTimeMinutes: 8,
    authorName: 'Suleman Khan',
    authorRole: 'Founder & Principal Architect, Hindara Labs',
    coverImagePath: '/src/assets/images/blog_shopify_erp_pipelines_1795680786289.jpg',
    coverImageAlt:
      'Dual laptop and tablet displaying commerce order telemetry and real-time accounting ledger synchronization',
    targetKeywords: [
      'Shopify Plus agency',
      'Shopify custom app developer',
      'Shopify QuickBooks integration',
      'Shopify GraphQL webhooks',
      'ecommerce inventory automation',
    ],
    keyTakeaways: [
      'Relying solely on raw Shopify webhooks drops updates during flash sales; reliable commerce pipelines combine webhook ingestion with scheduled GraphQL reconciliation.',
      'Idempotency keys keyed by store domain, resource ID, and event version prevent duplicate QuickBooks invoices or double-decremented warehouse stock.',
      'Proactive SKU velocity alerting protects paid acquisition spend by catching rapid sell-through days before bestsellers hit zero.',
    ],
    sections: [
      {
        heading: 'Why naive commerce integrations silently drop orders at scale',
        paragraphs: [
          'When a high-velocity merchant runs a seasonal drop or influencer campaign, webhook bursts arrive out of order while external accounting or warehouse APIs rate-limit incoming requests. Low-code automation connectors often fail silently or create duplicate line items when retries collide.',
          'Across our published Shopify App Store apps (TidySync and TidyAgent) and bespoke Shopify Plus client architectures, every commerce bridge follows strict distributed-queue principles.',
        ],
      },
      {
        heading: 'Core patterns we enforce in production Shopify architectures',
        paragraphs: [
          'Instead of processing heavy ERP or QuickBooks transformations inline inside a webhook HTTP handler—where Shopify enforces strict 5-second timeout windows—our services verify HMAC signatures immediately, enqueue durable jobs, and return 200 OK in under 40 milliseconds.',
        ],
        bullets: [
          'GraphQL Admin API bulk queries paired with HMAC-verified webhook delta consumers.',
          'Exponential backoff retry queues with dead-letter visibility for finance and ops teams.',
          'Two-way QuickBooks Online invoice, tax, and payout mapping with clean audit logs.',
          'Post-purchase customer warranty, returns, and fulfillment registration portals tied directly to order IDs.',
        ],
      },
      {
        heading: 'Turning operational back-office drag into measurable margin',
        paragraphs: [
          'Automated inventory surveillance and accounting reconciliation routinely recover 10 to 15 hours of manual finance work per week while eliminating stock-out ad waste. If your brand has outgrown spreadsheets and fragile connectors, our engineering team can design and ship your custom commerce infrastructure cleanly.',
        ],
      },
    ],
    relatedServicePath: '/about',
    relatedServiceLabel: 'Read About Our Engineering Standards',
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const clean = slug.trim().toLowerCase().replace(/\/+$/, '');
  return BLOG_POSTS.find((post) => post.slug === clean);
}

export function filterBlogPosts(
  posts: BlogPost[],
  category: BlogCategory,
  searchQuery = ''
): BlogPost[] {
  const q = searchQuery.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesCategory = category === 'all' || post.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      post.title,
      post.excerpt,
      post.categoryLabel,
      ...post.targetKeywords,
      ...post.keyTakeaways,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
