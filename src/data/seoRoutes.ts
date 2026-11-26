import { BLOG_POSTS, getBlogPostBySlug } from './blog.ts';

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
const DEFAULT_HERO_IMAGE = `${BASE_DOMAIN}/src/assets/images/hero_digital_agency_studio_1795680784450.jpg`;
const DEFAULT_HERO_IMAGE_ALT =
  'Hindara Labs full-service software, web, mobile, and e-commerce agency workspace';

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
    title: 'Hindara Labs | Custom Software, Web, Mobile & E-Commerce Agency',
    description:
      'Hindara Labs is a full-service digital development agency founded by Suleman Khan (Salman Akber / Salman Khan). Our engineering and design team builds custom web platforms, iOS & Android mobile apps, Shopify Plus stores, cloud infrastructure, and AI automation. Rated 4.9/5.',
    keywords:
      'Hindara Labs, digital product agency, custom software development agency, full stack development team, Shopify Plus agency, mobile app development agency, Webflow agency, Python Node.js React Next.js agency, Suleman Khan, Salman Akber, Salman Khan, TidyFlow, TidyAgent, Webflow AI chatbot, Wix AI chatbot, Shopify AI chatbot',
    canonicalUrl: `${BASE_DOMAIN}/`,
    breadcrumbName: 'Home',
    ogType: 'website',
    ogImage: DEFAULT_HERO_IMAGE,
    ogImageAlt: DEFAULT_HERO_IMAGE_ALT,
  },
  '/projects': {
    route: '/projects',
    title: 'Client Case Studies & Digital Builds | Hindara Labs Agency',
    description:
      'Explore Hindara Labs client case studies across custom web & SaaS platforms, headless Shopify Plus storefronts, iOS & Android mobile apps, enterprise integrations, and in-house software products.',
    keywords:
      'Hindara Labs case studies, digital agency portfolio, Shopify Plus developer, mobile app development agency, custom B2B software agency, enterprise API integrations, Suleman Khan Hindara Labs, Salman Akber portfolio',
    canonicalUrl: `${BASE_DOMAIN}/projects`,
    breadcrumbName: 'Client Work & Case Studies',
    ogType: 'website',
    ogImage: `${BASE_DOMAIN}/src/assets/images/project_velora_commerce_1795070942706.jpg`,
    ogImageAlt: 'Custom headless Shopify Plus storefront engineered by Hindara Labs',
  },
  '/services': {
    route: '/services',
    title: 'Agency Services & Engagement Models | Hindara Labs',
    description:
      'Partner with the Hindara Labs engineering and design team for custom web applications, mobile apps, Shopify Plus & WooCommerce stores, cloud DevOps, UI/UX design, and AI automation.',
    keywords:
      'digital agency services, hire software development team, Shopify Plus development services, custom web and mobile development, Python Node.js React Flutter Kotlin Swift agency, Webflow AI chatbot integration, dedicated engineering squad, Suleman Khan, Salman Akber',
    canonicalUrl: `${BASE_DOMAIN}/services`,
    breadcrumbName: 'Services & Retainers',
    ogType: 'website',
    ogImage: DEFAULT_HERO_IMAGE,
    ogImageAlt: DEFAULT_HERO_IMAGE_ALT,
  },
  '/about': {
    route: '/about',
    title: 'About Hindara Labs & Engineering Team | Digital Development Agency',
    description:
      'Meet Hindara Labs, a full-service software engineering and digital product agency founded by Suleman Khan (Salman Akber / Salman Khan)—building websites, mobile apps, e-commerce systems, and AI software for ambitious brands.',
    keywords:
      'About Hindara Labs, Suleman Khan, Salman Akber, Salman Khan, full stack software development agency, custom web and mobile engineering team, digital product consultancy',
    canonicalUrl: `${BASE_DOMAIN}/about`,
    breadcrumbName: 'About Agency',
    ogType: 'website',
    ogImage: `${BASE_DOMAIN}/images/suleman-khan-portrait.png`,
    ogImageAlt: 'Suleman Khan, Founder and Managing Director at Hindara Labs',
  },
  '/blog': {
    route: '/blog',
    title: 'Agency Journal & Engineering Insights | Hindara Labs',
    description:
      'Engineering field notes and digital product playbooks from Hindara Labs covering React & Next.js storefronts, Shopify Plus integrations, lightweight Webflow/Wix AI chatbots, and scalable SaaS architecture.',
    keywords:
      'Hindara Labs blog, digital agency insights, React Next.js storefront engineering, Shopify Plus webhooks, Webflow Wix Shopify AI chatbot, custom SaaS architecture',
    canonicalUrl: `${BASE_DOMAIN}/blog`,
    breadcrumbName: 'Agency Insights',
    ogType: 'website',
    ogImage: `${BASE_DOMAIN}/src/assets/images/blog_technical_seo_architecture_1795680784524.jpg`,
    ogImageAlt: 'Hindara Labs Engineering Journal and Digital Product Insights',
  },
  '/privacy': {
    route: '/privacy',
    title: 'Privacy Policy | Hindara Labs Digital Agency',
    description:
      'Privacy Policy explaining how Hindara Labs (hindaralabs.com) handles client project briefs, inquiry emails, and agency communications.',
    keywords: 'Hindara Labs privacy policy, agency client confidentiality',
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
      'Terms of Service governing hindaralabs.com, agency client engagements, and software portfolio previews.',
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
      'Engineering field notes on web & storefront architecture, scalable mobile engineering, AI store concierges, and dedicated full-service custom software delivery.',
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

  const articleLd =
    meta.route === '/blog'
      ? buildBlogIndexJsonLd()
      : buildBlogPostingJsonLd(meta.route);

  if (articleLd) {
    const articleScript = `<script id="route-article-ld" type="application/ld+json">${articleLd}</script>`;
    if (/<script id="route-article-ld"[\s\S]*?<\/script>/i.test(updated)) {
      updated = updated.replace(
        /<script id="route-article-ld"[\s\S]*?<\/script>/i,
        articleScript
      );
    } else {
      updated = updated.replace('</head>', `    ${articleScript}\n  </head>`);
    }
  } else {
    updated = updated.replace(/\s*<script id="route-article-ld"[\s\S]*?<\/script>/i, '');
  }

  return updated;
}
