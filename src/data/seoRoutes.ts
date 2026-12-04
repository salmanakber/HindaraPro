import { BLOG_POSTS, getBlogPostBySlug } from './blog.ts';
import {
  CLIENT_PROJECTS,
  SAAS_VENTURES,
  SERVICE_CAPABILITIES,
} from './portfolio.ts';

export type StaticStudioRoute =
  | '/'
  | '/projects'
  | '/about'
  | '/services'
  | '/blog'
  | '/privacy'
  | '/terms';

export type StudioRoute = StaticStudioRoute | `/blog/${string}`;

export interface RouteSeoMetadata {
  route: StudioRoute;
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  breadcrumbName: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  articleSlug?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleSection?: string;
}

const BASE_DOMAIN = 'https://hindaralabs.com';
const DEFAULT_HERO_IMAGE = `${BASE_DOMAIN}/src/assets/images/hero_agency_showcase_1796209724731.jpg`;
const DEFAULT_HERO_IMAGE_ALT =
  'Hindara Labs international AI, SaaS, mobile, and custom software agency showcase';

const STATIC_ROUTES: ReadonlySet<StaticStudioRoute> = new Set([
  '/',
  '/projects',
  '/about',
  '/services',
  '/blog',
  '/privacy',
  '/terms',
]);

const ROUTE_ALIAS_MAP: Record<string, StaticStudioRoute> = {
  '/index.html': '/',
  '/index.htm': '/',
  '/case-studies': '/projects',
  '/portfolio': '/projects',
  '/work': '/projects',
  '/hire': '/services',
  '/insights': '/blog',
  '/journal': '/blog',
  '/privacy-policy': '/privacy',
  '/terms-of-service': '/terms',
};

function stripQueryAndHash(pathname: string): string {
  return pathname.split('?')[0].split('#')[0] || '/';
}

export function isKnownStudioRoute(pathname: string): boolean {
  const clean = stripQueryAndHash(pathname);
  if (clean === '/') return true;
  if (clean.endsWith('/') || clean !== clean.toLowerCase()) {
    return false;
  }
  if (STATIC_ROUTES.has(clean as StaticStudioRoute)) {
    return true;
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    const matched = getBlogPostBySlug(slug);
    return Boolean(matched && matched.slug === slug);
  }
  return false;
}

export function getCanonicalPathRedirect(pathname: string): StudioRoute | null {
  const raw = stripQueryAndHash(pathname);
  if (raw === '' || raw === '/') {
    return null;
  }

  const lower = raw.toLowerCase();
  if (lower === '/index.html' || lower === '/index.htm') {
    return '/';
  }

  const trimmedLower = lower.replace(/\/+$/, '') || '/';
  if (trimmedLower in ROUTE_ALIAS_MAP) {
    return ROUTE_ALIAS_MAP[trimmedLower];
  }

  if (STATIC_ROUTES.has(trimmedLower as StaticStudioRoute)) {
    return raw === trimmedLower ? null : (trimmedLower as StaticStudioRoute);
  }

  if (trimmedLower.startsWith('/blog/')) {
    const slug = trimmedLower.slice('/blog/'.length);
    const matched = getBlogPostBySlug(slug);
    if (matched) {
      const target: StudioRoute = `/blog/${matched.slug}`;
      return raw === target ? null : target;
    }
  }

  return null;
}

export function getAllCanonicalUrls(): string[] {
  return [
    `${BASE_DOMAIN}/`,
    `${BASE_DOMAIN}/projects`,
    `${BASE_DOMAIN}/services`,
    `${BASE_DOMAIN}/blog`,
    ...BLOG_POSTS.map((post) => `${BASE_DOMAIN}/blog/${post.slug}`),
    `${BASE_DOMAIN}/about`,
    `${BASE_DOMAIN}/privacy`,
    `${BASE_DOMAIN}/terms`,
  ];
}

export function normalizeRoute(pathname: string): StudioRoute {
  const clean = stripQueryAndHash(pathname).toLowerCase().replace(/\/+$/, '') || '/';
  if (clean in ROUTE_ALIAS_MAP) {
    return ROUTE_ALIAS_MAP[clean];
  }
  if (clean === '/projects') return '/projects';
  if (clean === '/about') return '/about';
  if (clean === '/services') return '/services';
  if (clean === '/blog') return '/blog';
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    const matched = getBlogPostBySlug(slug);
    return matched ? `/blog/${matched.slug}` : '/blog';
  }
  if (clean === '/privacy') return '/privacy';
  if (clean === '/terms') return '/terms';
  return '/';
}

export const ROUTE_SEO: Record<StaticStudioRoute, RouteSeoMetadata> = {
  '/': {
    route: '/',
    title: 'Hindara Labs | AI, SaaS, Mobile & Custom Software Engineering Agency',
    description:
      'Hindara Labs is a senior-led custom AI software development agency, B2B SaaS product engineering partner, mobile app studio, and enterprise API integration firm serving teams across the US, UK, and Europe.',
    keywords:
      'custom AI software development agency, enterprise generative AI development services, agentic AI development agency, RAG application development company, B2B SaaS product development agency, custom multi-tenant SaaS architecture services, legacy system modernization consulting, iOS and Android app development agency, React Native mobile app development company, custom API integration services company, CRM and ERP integration development, AI chatbot development agency, UI UX design agency, Hindara Labs, Suleman Khan, Salman Akber, TidyFlow, SlotWise, TidyAgent, Webflow AI chatbot',
    canonicalUrl: `${BASE_DOMAIN}/`,
    breadcrumbName: 'Home',
    ogType: 'website',
    ogImage: DEFAULT_HERO_IMAGE,
    ogImageAlt: DEFAULT_HERO_IMAGE_ALT,
  },
  '/projects': {
    route: '/projects',
    title: 'Products, Client Builds & AI Concepts | Hindara Labs Agency',
    description:
      'Inspect live commercial SaaS products founded by Hindara Labs (TidyFlow, SlotWise, TidyAgent, TidySync), quantified client case studies, and interactive agentic AI & mobile architecture concepts.',
    keywords:
      'Hindara Labs portfolio, TidyFlow cleaning SaaS, SlotWise booking platform, Webflow AI chatbot, agentic AI concept showcase, mobile fintech UI UX concept, headless Shopify Plus agency US UK Europe, custom B2B SaaS case studies, ERP QuickBooks integration portfolio, Suleman Khan, Salman Akber',
    canonicalUrl: `${BASE_DOMAIN}/projects`,
    breadcrumbName: 'Products & Portfolio',
    ogType: 'website',
    ogImage: `${BASE_DOMAIN}/src/assets/images/project_velora_commerce_1795070942706.jpg`,
    ogImageAlt: 'Custom headless Shopify Plus storefront and digital platforms engineered by Hindara Labs',
  },
  '/services': {
    route: '/services',
    title: 'AI, SaaS, Mobile & Custom Software Services | Hindara Labs',
    description:
      'Partner with Hindara Labs for enterprise generative AI, agentic AI workflows, conversational chatbots, iOS & Android apps, B2B SaaS engineering, legacy modernization, UI/UX design, and custom CRM/ERP API integrations.',
    keywords:
      'enterprise generative AI development services, custom AI agents development agency, RAG application development company, B2B SaaS product development agency, legacy system modernization consulting, iOS Android mobile app development agency, custom API integration services company, enterprise API development and management, UI UX design agency, dedicated software engineering team, Suleman Khan, Salman Akber',
    canonicalUrl: `${BASE_DOMAIN}/services`,
    breadcrumbName: 'Services & Retainers',
    ogType: 'website',
    ogImage: DEFAULT_HERO_IMAGE,
    ogImageAlt: DEFAULT_HERO_IMAGE_ALT,
  },
  '/about': {
    route: '/about',
    title: 'About Hindara Labs | International AI & Software Engineering Agency',
    description:
      'Meet Hindara Labs, an architecture-first AI, B2B SaaS, mobile, and custom software engineering agency founded by Suleman Khan (Salman Akber / Salman Khan)—delivering senior-led software with 100% IP ownership across the US, UK & Europe.',
    keywords:
      'About Hindara Labs, Suleman Khan, Salman Akber, Salman Khan, international AI software agency, senior-led engineering US UK Europe, 100% code ownership agency, enterprise software consulting firm',
    canonicalUrl: `${BASE_DOMAIN}/about`,
    breadcrumbName: 'About Agency',
    ogType: 'website',
    ogImage: `${BASE_DOMAIN}/src/assets/images/about_studio_team_warm_1796281725688.jpg`,
    ogImageAlt: 'Hindara Labs senior engineers and product designers',
  },
  '/blog': {
    route: '/blog',
    title: 'Agency Journal & AI Engineering Insights | Hindara Labs',
    description:
      'Twelve in-depth engineering playbooks from Hindara Labs covering agentic AI guardrails, RAG systems, legacy software modernization, multi-tenant SaaS, Shopify Plus apps, and enterprise CRM/ERP API bridges.',
    keywords:
      'Hindara Labs insights, agentic AI development blueprint, RAG application engineering, legacy system modernization guide, multi-tenant SaaS architecture, enterprise CRM ERP API integrations, headless Shopify Plus engineering, Webflow Wix Shopify AI chatbot',
    canonicalUrl: `${BASE_DOMAIN}/blog`,
    breadcrumbName: 'Agency Insights',
    ogType: 'website',
    ogImage: `${BASE_DOMAIN}/src/assets/images/blog_architecture_whiteboard_1796281725116.jpg`,
    ogImageAlt: 'Hindara Labs AI & Software Engineering Journal',
  },
  '/privacy': {
    route: '/privacy',
    title: 'Privacy Policy | Hindara Labs Digital Agency',
    description:
      'Privacy Policy explaining how Hindara Labs (hindaralabs.com) handles client project briefs, inquiry emails, and GDPR-aligned agency communications.',
    keywords: 'Hindara Labs privacy policy, agency client confidentiality, GDPR data policy',
    canonicalUrl: `${BASE_DOMAIN}/privacy`,
    breadcrumbName: 'Privacy Policy',
    ogType: 'website',
    ogImage: DEFAULT_HERO_IMAGE,
    ogImageAlt: DEFAULT_HERO_IMAGE_ALT,
  },
  '/terms': {
    route: '/terms',
    title: 'Terms of Service | Hindara Labs Digital Agency',
    description:
      'Terms of Service governing hindaralabs.com, agency client engagements, concept capability showcases, and commercial software products.',
    keywords: 'Hindara Labs terms of service, digital agency terms',
    canonicalUrl: `${BASE_DOMAIN}/terms`,
    breadcrumbName: 'Terms of Service',
    ogType: 'website',
    ogImage: DEFAULT_HERO_IMAGE,
    ogImageAlt: DEFAULT_HERO_IMAGE_ALT,
  },
};

export function resolveRouteSeo(pathname: string): RouteSeoMetadata {
  const route = normalizeRoute(pathname);
  if (route.startsWith('/blog/')) {
    const slug = route.slice('/blog/'.length);
    const post = getBlogPostBySlug(slug);
    if (post) {
      return {
        route,
        title: `${post.title} | Hindara Labs Insights`,
        description: post.excerpt,
        keywords: `${post.targetKeywords.join(', ')}, Hindara Labs, Suleman Khan`,
        canonicalUrl: `${BASE_DOMAIN}/blog/${post.slug}`,
        breadcrumbName: post.title,
        ogType: 'article',
        ogImage: `${BASE_DOMAIN}${post.coverImagePath}`,
        ogImageAlt: post.coverImageAlt,
        articleSlug: post.slug,
        articlePublishedTime: post.publishedAt,
        articleModifiedTime: post.updatedAt,
        articleSection: post.categoryLabel,
      };
    }
  }
  return ROUTE_SEO[(route in ROUTE_SEO ? route : '/') as StaticStudioRoute];
}

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function buildBreadcrumbJsonLd(pathnameOrRoute: string): string {
  const meta = resolveRouteSeo(pathnameOrRoute);
  const itemListElement: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Hindara Labs',
      item: `${BASE_DOMAIN}/`,
    },
  ];

  if (meta.route.startsWith('/blog/')) {
    itemListElement.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Insights',
        item: `${BASE_DOMAIN}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: meta.breadcrumbName,
        item: meta.canonicalUrl,
      }
    );
  } else if (meta.route !== '/') {
    itemListElement.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbName,
      item: meta.canonicalUrl,
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  });
}

export function buildBlogPostingJsonLd(pathnameOrRoute: string): string | null {
  const route = normalizeRoute(pathnameOrRoute);
  if (!route.startsWith('/blog/')) return null;
  const post = getBlogPostBySlug(route.slice('/blog/'.length));
  if (!post) return null;

  const wordCount = post.sections.reduce(
    (sum, sec) =>
      sum +
      sec.heading.split(/\s+/).length +
      sec.paragraphs.join(' ').split(/\s+/).length +
      (sec.bullets?.join(' ').split(/\s+/).length ?? 0),
    post.title.split(/\s+/).length + post.excerpt.split(/\s+/).length
  );

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${BASE_DOMAIN}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [`${BASE_DOMAIN}${post.coverImagePath}`],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.categoryLabel,
    keywords: post.targetKeywords.join(', '),
    wordCount,
    inLanguage: 'en-US',
    author: {
      '@type': 'Person',
      '@id': `${BASE_DOMAIN}/#person`,
      name: post.authorName,
      url: `${BASE_DOMAIN}/about`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${BASE_DOMAIN}/#organization`,
      name: 'Hindara Labs',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_DOMAIN}/images/hindara-labs-icon-512.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_DOMAIN}/blog/${post.slug}`,
    },
  });
}

export function buildBlogIndexJsonLd(): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BASE_DOMAIN}/blog#blog`,
    name: 'Hindara Labs Agency Journal & Engineering Insights',
    description:
      'Engineering field notes on enterprise AI agents, web & storefront architecture, mobile engineering, and dedicated full-service custom software delivery.',
    url: `${BASE_DOMAIN}/blog`,
    publisher: {
      '@id': `${BASE_DOMAIN}/#organization`,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${BASE_DOMAIN}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        '@id': `${BASE_DOMAIN}/#person`,
      },
    })),
  });
}

export function buildServicesCatalogJsonLd(): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_DOMAIN}/services#catalog`,
    serviceType: 'Digital Technology, AI & Custom Software Engineering',
    provider: {
      '@id': `${BASE_DOMAIN}/#organization`,
    },
    areaServed: ['United States', 'United Kingdom', 'Europe', 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Hindara Labs 9 Core Digital Engineering Capabilities',
      itemListElement: SERVICE_CAPABILITIES.map((cap, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Service',
          name: cap.title,
          description: cap.description,
        },
      })),
    },
  });
}

export function buildProjectsItemListJsonLd(): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${BASE_DOMAIN}/projects#portfolio-list`,
    name: 'Hindara Labs Live Products & Client Engineering Case Studies',
    numberOfItems: SAAS_VENTURES.length + CLIENT_PROJECTS.length,
    itemListElement: [
      ...SAAS_VENTURES.map((v, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${v.name} — ${v.tagline}`,
        url: v.url,
        ...(v.logoPath ? { image: `${BASE_DOMAIN}${v.logoPath}` } : {}),
        ...(v.legalInfo?.privacyUrl ? { sameAs: [v.legalInfo.privacyUrl, ...(v.legalInfo.termsUrl ? [v.legalInfo.termsUrl] : [])] } : {}),
      })),
      ...CLIENT_PROJECTS.map((c, idx) => ({
        '@type': 'ListItem',
        position: SAAS_VENTURES.length + idx + 1,
        name: `${c.clientName} — ${c.title}`,
        url: `${BASE_DOMAIN}/projects#${c.slug}`,
      })),
    ],
  });
}

export function applyRouteSeoToHtml(
  html: string,
  pathname: string,
  options?: { notFound?: boolean }
): string {
  if (options?.notFound) {
    let notFoundHtml = html;
    notFoundHtml = notFoundHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      '<title>404 — Page Not Found | Hindara Labs</title>'
    );
    notFoundHtml = notFoundHtml.replace(
      /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    notFoundHtml = notFoundHtml.replace(
      /\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
      ''
    );
    notFoundHtml = notFoundHtml.replace(
      /\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
      ''
    );
    notFoundHtml = notFoundHtml.replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
      '<meta name="description" content="The requested page could not be found on Hindara Labs." />'
    );
    notFoundHtml = notFoundHtml.replace(
      /\s*<script id="route-breadcrumb-ld"[\s\S]*?<\/script>/i,
      ''
    );
    notFoundHtml = notFoundHtml.replace(
      /\s*<script id="route-article-ld"[\s\S]*?<\/script>/i,
      ''
    );
    return notFoundHtml;
  }

  const meta = resolveRouteSeo(pathname);
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeKeywords = escapeHtmlAttr(meta.keywords);
  const safeCanonical = escapeHtmlAttr(meta.canonicalUrl);
  const safeOgType = escapeHtmlAttr(meta.ogType);
  const safeOgImage = escapeHtmlAttr(meta.ogImage);
  const safeOgImageAlt = escapeHtmlAttr(meta.ogImageAlt);

  let updated = html;
  updated = updated.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  updated = updated.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />'
  );
  updated = updated.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="keywords" content="${safeKeywords}" />`
  );
  updated = updated.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  updated = updated.replace(
    /\s*<link\s+rel="alternate"\s+hreflang="[\s\S]*?"\s+href="[\s\S]*?"\s*\/?>/gi,
    ''
  );
  updated = updated.replace(
    `<link rel="canonical" href="${safeCanonical}" />`,
    `<link rel="canonical" href="${safeCanonical}" />\n    <link rel="alternate" hreflang="en-US" href="${safeCanonical}" />\n    <link rel="alternate" hreflang="en-GB" href="${safeCanonical}" />\n    <link rel="alternate" hreflang="en" href="${safeCanonical}" />\n    <link rel="alternate" hreflang="x-default" href="${safeCanonical}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:type" content="${safeOgType}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image:alt" content="${safeOgImageAlt}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );

  const breadcrumbScript = `<script id="route-breadcrumb-ld" type="application/ld+json">${buildBreadcrumbJsonLd(meta.route)}</script>`;
  if (/<script id="route-breadcrumb-ld"[\s\S]*?<\/script>/i.test(updated)) {
    updated = updated.replace(
      /<script id="route-breadcrumb-ld"[\s\S]*?<\/script>/i,
      breadcrumbScript
    );
  } else {
    updated = updated.replace('</head>', `    ${breadcrumbScript}\n  </head>`);
  }

  const routeSpecificLd =
    meta.route === '/blog'
      ? buildBlogIndexJsonLd()
      : meta.route.startsWith('/blog/')
        ? buildBlogPostingJsonLd(meta.route)
        : meta.route === '/services'
          ? buildServicesCatalogJsonLd()
          : meta.route === '/projects'
            ? buildProjectsItemListJsonLd()
            : null;

  if (routeSpecificLd) {
    const routeScript = `<script id="route-article-ld" type="application/ld+json">${routeSpecificLd}</script>`;
    if (/<script id="route-article-ld"[\s\S]*?<\/script>/i.test(updated)) {
      updated = updated.replace(
        /<script id="route-article-ld"[\s\S]*?<\/script>/i,
        routeScript
      );
    } else {
      updated = updated.replace('</head>', `    ${routeScript}\n  </head>`);
    }
  } else {
    updated = updated.replace(/\s*<script id="route-article-ld"[\s\S]*?<\/script>/i, '');
  }

  return updated;
}
