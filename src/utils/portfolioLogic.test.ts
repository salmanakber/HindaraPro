import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  AGENCY_TRUST_STANDARDS,
  CLIENT_PROJECTS,
  CLIENT_REVIEWS,
  CONCEPT_SHOWCASES,
  FAQ_ITEMS,
  FOUNDER_PROFILE,
  METHODOLOGY_PHASES,
  PARTNER_PLATFORMS,
  SAAS_VENTURES,
  SERVICE_CAPABILITIES,
  STUDIO_RATING_SUMMARY,
} from '../data/portfolio.ts';
import { BLOG_POSTS, filterBlogPosts, getBlogPostBySlug } from '../data/blog.ts';
import {
  applyRouteSeoToHtml,
  getAllCanonicalUrls,
  getCanonicalPathRedirect,
  isKnownStudioRoute,
  normalizeRoute,
  resolveRouteSeo,
  ROUTE_SEO,
} from '../data/seoRoutes.ts';
import {
  ASSISTANT_LANGUAGES,
  buildClientCaseFocusAction,
  buildHireBriefDraftAction,
  buildHireScopeSummary,
  buildScopeRecommendationAction,
  buildUnifiedShowcaseItems,
  buildVentureSpotlightAction,
  filterClientProjects,
  filterServiceCapabilities,
  filterShowcaseItems,
  filterTrustStandards,
  filterVentures,
  getAdjacentMethodologyPhaseId,
  getLocalizedStarterPrompts,
  getMethodologyPhase,
  getTrustStandard,
  isRtlText,
  recommendEngagementScope,
  resolveAssistantLanguage,
  sanitizeSpeechText,
  stepCarouselIndex,
  validateHireBrief,
  type HireBriefInput,
} from './portfolioLogic.ts';
import {
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_CONSENT_VERSION,
  createConsentRecord,
  parseStoredConsent,
  readStoredConsent,
  summarizeConsentStatus,
  writeStoredConsent,
  type StorageLike,
} from './cookieConsent.ts';

test('filterVentures returns all 6 SaaS products with accurate TidyAgent Webflow/Wix/Shopify copy', () => {
  const result = filterVentures(SAAS_VENTURES, 'all', '');
  assert.equal(result.length, 6);
  assert.deepEqual(
    result.map((v) => v.url),
    [
      'https://tidyflowapp.com/',
      'https://agent.tidyflowapp.com/',
      'https://sync.tidyflowapp.com/',
      'https://stocksentry.tidyflowapp.com/',
      'https://aftersale.tidyflowapp.com/',
      'https://slotwise.hindaralabs.com/',
    ]
  );

  const tidyAgent = result.find((v) => v.id === 'tidyagent');
  assert.ok(tidyAgent);
  assert.ok(tidyAgent.tagline.includes('Webflow'));
  assert.ok(tidyAgent.tagline.includes('Wix'));
  assert.ok(tidyAgent.tagline.includes('Shopify'));
  assert.equal(tidyAgent.secondaryUrl?.href, 'https://apps.shopify.com/tidy-agent');
});

test('filterVentures filters accurately by category and search keyword', () => {
  const ecom = filterVentures(SAAS_VENTURES, 'ecommerce-shopify', '');
  assert.equal(ecom.length, 3);
  assert.deepEqual(
    ecom.map((v) => v.id),
    ['tidysync', 'stocksentry', 'aftersale']
  );

  const webflowSearch = filterVentures(SAAS_VENTURES, 'all', 'Webflow');
  assert.ok(webflowSearch.some((v) => v.id === 'tidyagent'));

  const quickbooksSearch = filterVentures(SAAS_VENTURES, 'all', 'QuickBooks');
  assert.equal(quickbooksSearch.length, 1);
  assert.equal(quickbooksSearch[0].id, 'tidyflow');

  const stockSearchAlt = filterVentures(SAAS_VENTURES, 'ecommerce-shopify', 'stock-outs');
  assert.equal(stockSearchAlt.length, 1);
  assert.equal(stockSearchAlt[0].id, 'stocksentry');
});

test('CLIENT_PROJECTS and filterClientProjects maintain unique slugs, images, and category filters', () => {
  assert.equal(CLIENT_PROJECTS.length, 4);
  const allProjects = filterClientProjects(CLIENT_PROJECTS, 'all');
  assert.equal(allProjects.length, 4);

  const shopifyProjects = filterClientProjects(CLIENT_PROJECTS, 'shopify-commerce');
  assert.equal(shopifyProjects.length, 1);
  assert.equal(shopifyProjects[0].id, 'velora-botanicals');

  const b2bProjects = filterClientProjects(CLIENT_PROJECTS, 'b2b-saas');
  assert.equal(b2bProjects.length, 2);

  for (const proj of CLIENT_PROJECTS) {
    assert.ok(proj.imagePath.startsWith('/src/assets/images/'));
    assert.ok(proj.previewUrl.startsWith('/projects#'));
    assert.ok(!proj.summary.includes('Salman'));
  }
});

test('CONCEPT_SHOWCASES and unified showcase helpers separate live products from explicit concept demos', () => {
  assert.equal(CONCEPT_SHOWCASES.length, 3);
  const forbiddenVisiblePattern =
    /\b(seo|rich results|schema\.org|cwv|ssr meta|lighthouse|supercharge|empower|unlock|elevate)\b/i;

  for (const concept of CONCEPT_SHOWCASES) {
    assert.equal(concept.isConcept, true);
    assert.equal(concept.statusLabel, 'Concept Showcase · Capability Demo');
    assert.ok(concept.imagePath.startsWith('/src/assets/images/'));
    const text = `${concept.name} ${concept.tagline} ${concept.summary} ${concept.capabilities.join(' ')}`;
    assert.equal(forbiddenVisiblePattern.test(text), false);
    assert.equal(/salman/i.test(text), false);
  }

  const unified = buildUnifiedShowcaseItems(SAAS_VENTURES, CONCEPT_SHOWCASES);
  assert.equal(unified.length, SAAS_VENTURES.length + CONCEPT_SHOWCASES.length);
  assert.equal(unified[0].id, 'tidyflow');
  assert.equal(unified[1].id, 'slotwise');
  assert.equal(unified[0].isConcept, false);
  assert.equal(unified[1].isConcept, false);

  const liveOnly = filterShowcaseItems(unified, 'live-products');
  assert.equal(liveOnly.length, SAAS_VENTURES.length);
  assert.ok(liveOnly.every((item) => !item.isConcept));

  const conceptsOnly = filterShowcaseItems(unified, 'concepts');
  assert.equal(conceptsOnly.length, CONCEPT_SHOWCASES.length);
  assert.ok(conceptsOnly.every((item) => item.isConcept && item.badgeText.includes('Concept Showcase')));

  assert.equal(stepCarouselIndex(0, 5, 'prev'), 4);
  assert.equal(stepCarouselIndex(4, 5, 'next'), 0);
  assert.equal(stepCarouselIndex(0, 0, 'next'), 0);
});

test('SERVICE_CAPABILITIES covers all 9 requested agency services and category filters', () => {
  assert.equal(SERVICE_CAPABILITIES.length, 9);
  assert.equal(filterServiceCapabilities(SERVICE_CAPABILITIES, 'all').length, 9);
  assert.equal(filterServiceCapabilities(SERVICE_CAPABILITIES, 'ai-automation').length, 3);
  assert.equal(filterServiceCapabilities(SERVICE_CAPABILITIES, 'apps-saas').length, 3);
  assert.equal(filterServiceCapabilities(SERVICE_CAPABILITIES, 'design-systems').length, 3);

  const titles = SERVICE_CAPABILITIES.map((c) => c.title);
  assert.ok(titles.includes('AI Development & AI-Powered Solutions'));
  assert.ok(titles.includes('AI Agents & Intelligent Automation'));
  assert.ok(titles.includes('AI Chatbots & Conversational AI'));
  assert.ok(titles.includes('Mobile App Development (iOS & Android)'));
  assert.ok(titles.includes('Website Design & Development'));
  assert.ok(titles.includes('SaaS Product Development'));
  assert.ok(titles.includes('Custom Software Development'));
  assert.ok(titles.includes('UI/UX Design'));
  assert.ok(titles.includes('API Development & System Integrations'));
});

test('CLIENT_REVIEWS and STUDIO_RATING_SUMMARY contain valid 5-star review parity with zero alias leaks', () => {
  assert.equal(CLIENT_REVIEWS.length, 4);
  assert.equal(STUDIO_RATING_SUMMARY.ratingValue, '4.9');
  assert.equal(STUDIO_RATING_SUMMARY.bestRating, '5');
  assert.ok(STUDIO_RATING_SUMMARY.reviewCount >= 40);

  for (const rev of CLIENT_REVIEWS) {
    assert.equal(rev.rating, 5);
    assert.ok(!rev.quote.includes('Salman'));
    assert.ok(!rev.authorName.includes('Salman'));
  }
});

test('validateHireBrief rejects empty or invalid inputs and accepts complete briefs', () => {
  const invalidInput: HireBriefInput = {
    clientName: 'A',
    clientEmail: 'not-an-email',
    companyOrProject: '',
    trackId: 'mvp-build',
    timeline: 'immediate',
    budgetRange: '5k-15k',
    projectGoals: 'Too short',
  };

  const invalidResult = validateHireBrief(invalidInput);
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.clientName);
  assert.ok(invalidResult.errors.clientEmail);
  assert.ok(invalidResult.errors.projectGoals);

  const validInput: HireBriefInput = {
    ...invalidInput,
    clientName: 'Alex Rivera',
    clientEmail: 'alex@acme-ops.io',
    companyOrProject: 'Acme Ops',
    projectGoals: 'Build a multi-tenant field logistics dashboard with React Native mobile sync.',
  };

  const validResult = validateHireBrief(validInput);
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildHireScopeSummary generates structured brief details and mailto URI', () => {
  const input: HireBriefInput = {
    clientName: 'Maya Lin',
    clientEmail: 'maya@brandforge.co',
    companyOrProject: 'BrandForge Retail',
    trackId: 'mobile-shopify',
    timeline: 'next-month',
    budgetRange: '5k-15k',
    projectGoals: 'Launch an embedded Shopify warranty & returns app with automated email updates.',
  };

  const summary = buildHireScopeSummary(input);
  assert.ok(summary.briefId.startsWith('HL-'));
  assert.equal(summary.trackTitle, 'Mobile, Chatbot & API Integration Build');
  assert.equal(summary.deliverables.length, 3);
  assert.ok(summary.mailtoHref.startsWith('mailto:hindarapro@gmail.com?subject='));
  assert.ok(summary.formattedBriefText.includes('Suleman Khan'));
  assert.ok(!summary.formattedBriefText.includes('Salman'));
  assert.ok(summary.formattedBriefText.includes('BrandForge Retail'));
});

test('BLOG_POSTS and filterBlogPosts maintain editorial agency articles without alias or public SEO jargon leaks', () => {
  assert.equal(BLOG_POSTS.length, 12);
  assert.equal(SERVICE_CAPABILITIES.length, 9);
  assert.equal(/\b(us|uk|europe)\b/i.test(BLOG_POSTS[0].title), false);
  assert.equal(/\b(us|uk|europe)\b/i.test(ROUTE_SEO['/'].title), false);
  assert.equal(/\b(us|uk|europe)\b/i.test(ROUTE_SEO['/services'].title), false);
  assert.equal(FOUNDER_PROFILE.founderNote.name, 'Suleman Khan');

  const archPosts = filterBlogPosts(BLOG_POSTS, 'web-architecture', '');
  assert.equal(archPosts.length, 4);
  assert.ok(archPosts.some((p) => p.slug === 'sub-second-web-architecture-for-nextjs-and-shopify-plus'));

  const webflowPosts = filterBlogPosts(BLOG_POSTS, 'all', 'Webflow');
  assert.ok(webflowPosts.some((p) => p.slug === 'ai-chatbots-for-webflow-wix-and-shopify-stores'));

  const forbiddenVisiblePattern =
    /\b(seo|rich results|schema\.org|cwv|ssr meta|lighthouse|supercharge|empower|unlock|elevate)\b/i;
  const slugs = new Set<string>();
  for (const post of BLOG_POSTS) {
    assert.ok(!slugs.has(post.slug));
    slugs.add(post.slug);
    assert.ok(post.coverImagePath.startsWith('/src/assets/images/'));
    assert.ok(post.keyTakeaways.length >= 3);
    assert.ok(post.sections.length >= 3);
    assert.ok(!post.title.includes('Salman'));
    assert.ok(!post.excerpt.includes('Salman'));
    assert.equal(forbiddenVisiblePattern.test(post.title), false);
    assert.equal(forbiddenVisiblePattern.test(post.excerpt), false);
    assert.equal(
      forbiddenVisiblePattern.test(post.sections.map((s) => `${s.heading} ${s.paragraphs.join(' ')}`).join(' ')),
      false
    );
    assert.ok(getBlogPostBySlug(post.slug));
  }

  for (const cap of SERVICE_CAPABILITIES) {
    assert.equal(forbiddenVisiblePattern.test(`${cap.title} ${cap.stack} ${cap.description}`), false);
  }
});

test('recommendEngagementScope selects optimal engagement track and budget from surfaces and stage', () => {
  const cto = recommendEngagementScope(['web-saas', 'ai-agent'], 'scale-existing');
  assert.equal(cto.trackId, 'fractional-cto');
  assert.equal(cto.suggestedBudgetRange, 'retainer');

  const shopify = recommendEngagementScope(['shopify-app'], 'idea-mvp');
  assert.equal(shopify.trackId, 'mobile-shopify');
  assert.equal(shopify.suggestedBudgetRange, '5k-15k');

  const multiMvp = recommendEngagementScope(['web-saas', 'mobile-app'], 'idea-mvp');
  assert.equal(multiMvp.trackId, 'mvp-build');
  assert.equal(multiMvp.suggestedBudgetRange, '15k-plus');
});

test('assistant tool builders sanitize inputs and resolve real studio and case records', () => {
  const scopeAction = buildScopeRecommendationAction({
    surfaces: ['shopify-app', 'mobile-app', 'invalid-surface'],
    stage: 'idea-mvp',
    companyOrProject: 'Kite Commerce',
    customSummary: 'Build a Shopify warranty portal with React Native barcode scanning.',
  });
  assert.equal(scopeAction.type, 'scope_recommendation');
  assert.deepEqual(scopeAction.surfaces, ['shopify-app', 'mobile-app']);
  assert.equal(scopeAction.recommendation.trackId, 'mobile-shopify');
  assert.equal(scopeAction.companyOrProject, 'Kite Commerce');

  const spotlight = buildVentureSpotlightAction(
    ['tidysync', 'tidyagent', 'unknown-app', 'tidysync'],
    'Fits Shopify and Webflow store automation.'
  );
  assert.ok(spotlight);
  assert.equal(spotlight.ventures.length, 2);
  assert.equal(spotlight.ventures[0].url, 'https://sync.tidyflowapp.com/');
  assert.equal(spotlight.ventures[1].url, 'https://agent.tidyflowapp.com/');

  const incompleteBrief = buildHireBriefDraftAction({
    trackId: 'fractional-cto',
    projectGoals: 'Short note',
  });
  assert.equal(incompleteBrief.readyToSend, false);
  assert.equal(incompleteBrief.draft.trackId, 'fractional-cto');

  const readyBrief = buildHireBriefDraftAction({
    clientName: 'Dana Park',
    clientEmail: 'dana@northstar.io',
    companyOrProject: 'Northstar Ops',
    trackId: 'mvp-build',
    timeline: 'immediate',
    budgetRange: '15k-plus',
    projectGoals: 'Build a multi-tenant AI scheduling SaaS with QuickBooks sync and mobile GPS.',
  });
  assert.equal(readyBrief.readyToSend, true);

  const caseAction = buildClientCaseFocusAction('healwell-telehealth');
  assert.equal(caseAction.project.id, 'healwell-telehealth');
  assert.equal(caseAction.project.previewUrl, '/projects#healwell-telehealth');

  const spoken = sanitizeSpeechText(
    '**TidyFlow** (https://tidyflowapp.com/) and Salman Akber lead field ops.'
  );
  assert.ok(!spoken.includes('**'));
  assert.ok(!spoken.includes('https://'));
  assert.ok(spoken.includes('tidyflowapp.com'));
  assert.ok(spoken.includes('Suleman Khan'));
  assert.ok(!spoken.includes('Salman Akber'));
});

test('multilingual assistant configuration supports RTL, auto-detect, localized prompts, and Unicode TTS text', () => {
  assert.ok(ASSISTANT_LANGUAGES.length >= 9);
  assert.equal(resolveAssistantLanguage('unknown-code').code, 'auto');

  const urdu = resolveAssistantLanguage('ur');
  assert.equal(urdu.isRtl, true);
  assert.equal(urdu.englishName, 'Urdu');

  const spanish = resolveAssistantLanguage('es');
  assert.equal(spanish.isRtl, false);
  assert.equal(spanish.englishName, 'Spanish');

  assert.equal(isRtlText('السلام علیکم'), true);
  assert.equal(isRtlText('Hola desde Hindara Labs'), false);

  const urduPrompts = getLocalizedStarterPrompts('ur', 'advisor');
  assert.ok(urduPrompts.length >= 3);
  assert.ok(urduPrompts.some((p) => isRtlText(p)));

  const autoPrompts = getLocalizedStarterPrompts('auto', 'advisor');
  assert.ok(autoPrompts.length >= 3);
  const autoLang = resolveAssistantLanguage('auto');
  assert.equal(isRtlText(autoLang.welcomeMessage), false);
  assert.equal(isRtlText(autoLang.inputPlaceholder), false);
  for (const prompt of autoPrompts) {
    assert.equal(isRtlText(prompt), false);
  }

  const urduSpeech = sanitizeSpeechText(
    '**TidyFlow** (https://tidyflowapp.com/) فیلڈ سروس کے لیے بہترین ہے۔'
  );
  assert.ok(urduSpeech.includes('فیلڈ سروس'));
  assert.ok(urduSpeech.includes('tidyflowapp.com'));
  assert.ok(!urduSpeech.includes('**'));
});

test('applyRouteSeoToHtml injects unique canonical, OG/Twitter tags, BreadcrumbList, and Google Rich Results compliance', () => {
  assert.equal(normalizeRoute('/hire'), '/services');
  assert.equal(normalizeRoute('/case-studies/'), '/projects');

  const rawHtml = fs.readFileSync('index.html', 'utf-8');
  const servicesHtml = applyRouteSeoToHtml(rawHtml, '/services');
  assert.ok(
    servicesHtml.includes(
      `<title>${ROUTE_SEO['/services'].title.replaceAll('&', '&amp;')}</title>`
    )
  );
  assert.ok(servicesHtml.includes('<link rel="canonical" href="https://hindaralabs.com/services" />'));
  assert.ok(servicesHtml.includes('<meta property="og:url" content="https://hindaralabs.com/services" />'));
  assert.ok(servicesHtml.includes('id="route-breadcrumb-ld"'));

  const projectsHtml = applyRouteSeoToHtml(rawHtml, '/projects');
  assert.ok(projectsHtml.includes('<link rel="canonical" href="https://hindaralabs.com/projects" />'));
  assert.ok(projectsHtml.includes('Webflow AI chatbot') || rawHtml.includes('Webflow AI chatbot'));

  const ldMatch = rawHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch);
  const parsed = JSON.parse(ldMatch[1]) as { '@graph': Array<Record<string, unknown>> };
  const productNode = parsed['@graph'].find((n) => n['@type'] === 'Product');
  assert.ok(productNode);
  assert.ok(productNode.offers);
  assert.ok(productNode.aggregateRating);
  assert.equal((productNode.review as unknown[]).length, CLIENT_REVIEWS.length);

  const softwareNodes = parsed['@graph'].filter((n) => n['@type'] === 'SoftwareApplication');
  assert.equal(softwareNodes.length, 6);
  for (const sw of softwareNodes) {
    assert.ok(sw.offers, `Missing offers on SoftwareApplication ${String(sw.name)}`);
  }

  const profService = parsed['@graph'].find((n) => n['@type'] === 'ProfessionalService');
  assert.ok(profService);
  assert.equal(profService.aggregateRating, undefined);

  const faqNode = parsed['@graph'].find((n) => n['@type'] === 'FAQPage');
  assert.ok(faqNode);
  assert.equal((faqNode.mainEntity as unknown[]).length, FAQ_ITEMS.length);

  assert.equal(normalizeRoute('/insights'), '/blog');
  const blogSlug = 'sub-second-web-architecture-for-nextjs-and-shopify-plus';
  const blogMeta = resolveRouteSeo(`/blog/${blogSlug}`);
  assert.equal(blogMeta.ogType, 'article');
  assert.equal(blogMeta.canonicalUrl, `https://hindaralabs.com/blog/${blogSlug}`);

  const blogPostHtml = applyRouteSeoToHtml(rawHtml, `/blog/${blogSlug}`);
  assert.ok(blogPostHtml.includes('<meta property="og:type" content="article" />'));
  assert.ok(blogPostHtml.includes(`href="https://hindaralabs.com/blog/${blogSlug}"`));
  assert.ok(blogPostHtml.includes('id="route-article-ld"'));

  const articleMatch = blogPostHtml.match(
    /<script id="route-article-ld" type="application\/ld\+json">([\s\S]*?)<\/script>/
  );
  assert.ok(articleMatch);
  const articleLd = JSON.parse(articleMatch[1]) as Record<string, unknown>;
  assert.equal(articleLd['@type'], 'BlogPosting');
  assert.ok(String(articleLd.headline).includes('Sub-Second Storefronts'));
});

test('METHODOLOGY_PHASES defines complete 0-1 lifecycle from discovery to deployment without jargon leaks', () => {
  assert.equal(METHODOLOGY_PHASES.length, 5);
  assert.equal(METHODOLOGY_PHASES[0].id, 'discovery');
  assert.ok(METHODOLOGY_PHASES[0].title.includes('Discovery'));
  assert.equal(METHODOLOGY_PHASES[4].id, 'deployment-handover');
  assert.ok(METHODOLOGY_PHASES[4].title.includes('Deployment'));

  const forbiddenVisiblePattern =
    /\b(seo|rich results|schema\.org|cwv|ssr meta|lighthouse|supercharge|empower|unlock|elevate)\b/i;
  for (let i = 0; i < METHODOLOGY_PHASES.length; i += 1) {
    const phase = METHODOLOGY_PHASES[i];
    assert.equal(phase.step, `0${i + 1}`);
    assert.ok(phase.activities.length >= 3);
    assert.ok(phase.deliverables.length >= 3);
    assert.ok(phase.exitGate.length > 10);
    const fullCopy = `${phase.title} ${phase.summary} ${phase.focus} ${phase.activities.join(' ')} ${phase.deliverables.join(' ')} ${phase.exitGate}`;
    assert.equal(forbiddenVisiblePattern.test(fullCopy), false);
    assert.equal(/salman/i.test(fullCopy), false);
  }

  assert.equal(getMethodologyPhase(METHODOLOGY_PHASES, 'unknown').id, 'discovery');
  assert.equal(getMethodologyPhase(METHODOLOGY_PHASES, 'core-engineering').step, '03');
  assert.equal(getAdjacentMethodologyPhaseId(METHODOLOGY_PHASES, 'discovery', 'prev'), null);
  assert.equal(getAdjacentMethodologyPhaseId(METHODOLOGY_PHASES, 'discovery', 'next'), 'architecture-design');
  assert.equal(getAdjacentMethodologyPhaseId(METHODOLOGY_PHASES, 'deployment-handover', 'next'), null);
});

test('AGENCY_TRUST_STANDARDS and trust helpers cover ownership, senior engineering, and founder access cleanly', () => {
  assert.equal(AGENCY_TRUST_STANDARDS.length, 6);
  const titles = AGENCY_TRUST_STANDARDS.map((s) => s.title);
  assert.ok(titles.includes('100% Code Ownership'));
  assert.ok(titles.includes('Senior-Led Engineering'));
  assert.ok(titles.includes('Direct-to-Founder Access'));

  assert.equal(filterTrustStandards(AGENCY_TRUST_STANDARDS, 'all').length, 6);
  assert.equal(filterTrustStandards(AGENCY_TRUST_STANDARDS, 'ownership').length, 2);
  assert.equal(filterTrustStandards(AGENCY_TRUST_STANDARDS, 'engineering').length, 2);
  assert.equal(filterTrustStandards(AGENCY_TRUST_STANDARDS, 'collaboration').length, 2);

  assert.equal(getTrustStandard(AGENCY_TRUST_STANDARDS, 'founder-access').index, '03');
  assert.equal(getTrustStandard(AGENCY_TRUST_STANDARDS, 'missing-id').id, 'code-ownership');

  const forbiddenVisiblePattern =
    /\b(seo|rich results|schema\.org|cwv|ssr meta|lighthouse|supercharge|empower|unlock|elevate)\b/i;
  for (let i = 0; i < AGENCY_TRUST_STANDARDS.length; i += 1) {
    const std = AGENCY_TRUST_STANDARDS[i];
    assert.equal(std.index, `0${i + 1}`);
    assert.ok(std.commitments.length >= 3);
    const fullCopy = `${std.title} ${std.summary} ${std.benchmark} ${std.deliveryNote} ${std.commitments.join(' ')}`;
    assert.equal(forbiddenVisiblePattern.test(fullCopy), false);
    assert.equal(/salman/i.test(fullCopy), false);
  }
});

test('canonical redirects, 404 noindex handling, and sitemap URLs prevent alternate-canonical duplicates', () => {
  const canonicalUrls = getAllCanonicalUrls();
  assert.equal(canonicalUrls.length, 7 + BLOG_POSTS.length);
  for (const url of canonicalUrls) {
    const pathOnly = url.replace('https://hindaralabs.com', '') || '/';
    assert.equal(isKnownStudioRoute(pathOnly), true, `Expected known route: ${pathOnly}`);
    assert.equal(getCanonicalPathRedirect(pathOnly), null, `Expected no redirect for ${pathOnly}`);
  }

  assert.equal(getCanonicalPathRedirect('/index.html'), '/');
  assert.equal(getCanonicalPathRedirect('/services/'), '/services');
  assert.equal(getCanonicalPathRedirect('/About'), '/about');
  assert.equal(getCanonicalPathRedirect('/hire'), '/services');
  assert.equal(getCanonicalPathRedirect('/case-studies/'), '/projects');
  assert.equal(getCanonicalPathRedirect('/insights'), '/blog');
  assert.equal(getCanonicalPathRedirect('/privacy-policy'), '/privacy');
  assert.equal(getCanonicalPathRedirect('/terms-of-service'), '/terms');
  assert.equal(isKnownStudioRoute('/services/'), false);
  assert.equal(isKnownStudioRoute('/hire'), false);

  assert.equal(isKnownStudioRoute('/nonexistent-page'), false);
  assert.equal(getCanonicalPathRedirect('/nonexistent-page'), null);
  assert.equal(isKnownStudioRoute('/blog/nonexistent-post'), false);
  assert.equal(getCanonicalPathRedirect('/blog/nonexistent-post'), null);

  const rawHtml = fs.readFileSync('index.html', 'utf-8');
  const notFoundHtml = applyRouteSeoToHtml(rawHtml, '/nonexistent-page', { notFound: true });
  assert.ok(notFoundHtml.includes('<meta name="robots" content="noindex, nofollow" />'));
  assert.equal(/<link\s+rel="canonical"/i.test(notFoundHtml), false);
  assert.equal(/<meta\s+property="og:url"/i.test(notFoundHtml), false);
  assert.ok(notFoundHtml.includes('<title>404 — Page Not Found | Hindara Labs</title>'));

  const sitemapXml = fs.readFileSync('public/sitemap.xml', 'utf-8');
  const sitemapLocs = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
  assert.deepEqual(sitemapLocs, canonicalUrls);

  // Verify enhanced SEO structured schemas & hreflang internationalization
  assert.ok(rawHtml.includes('hreflang="en-US"'));
  assert.ok(rawHtml.includes('hreflang="en-GB"'));
  assert.ok(rawHtml.includes('hreflang="x-default"'));
  assert.ok(rawHtml.includes('"@type": "SearchAction"'));
  assert.ok(rawHtml.includes('"@type": "OfferCatalog"'));
  for (const cap of SERVICE_CAPABILITIES) {
    assert.ok(rawHtml.includes(cap.title), `Expected service ${cap.title} in index.html OfferCatalog`);
  }

  const servicesHtml = applyRouteSeoToHtml(rawHtml, '/services');
  const projectsHtml = applyRouteSeoToHtml(rawHtml, '/projects');
  assert.ok(servicesHtml.includes('hreflang="en-US" href="https://hindaralabs.com/services"'));
  assert.ok(servicesHtml.includes('"@type":"OfferCatalog"'));
  assert.ok(projectsHtml.includes('"@type":"ItemList"'));

  assert.equal(FOUNDER_PROFILE.lightLogoPath, '/assets/aistudio/Glossy_Lavender_Ribbon_Emblem_7b48ceec.png');
  assert.equal(PARTNER_PLATFORMS.length, 8);

  const footerSrc = fs.readFileSync('src/components/FaqAndFooter.tsx', 'utf-8');
  assert.equal(footerSrc.includes('https://tidyflowapp.com/'), false);
  assert.equal(footerSrc.includes('https://slotwise.hindaralabs.com/'), false);
  assert.equal(footerSrc.includes('https://agent.tidyflowapp.com/'), false);
  assert.equal(footerSrc.includes('https://sync.tidyflowapp.com/'), false);
});

test('flagship products (TidyFlow, SlotWise, TidyAgent, TidySync) include verified logos, legal info, and schema links', () => {
  const requiredIds = ['tidyflow', 'slotwise', 'tidyagent', 'tidysync'];
  const rawHtml = fs.readFileSync('index.html', 'utf-8');

  for (const id of requiredIds) {
    const product = SAAS_VENTURES.find((v) => v.id === id);
    assert.ok(product, `Missing product ${id}`);
    const logoPath = product.logoPath;
    assert.ok(logoPath && logoPath.startsWith('/images/products/'), `Missing logoPath for ${id}`);
    assert.equal(
      fs.existsSync(`public${logoPath}`),
      true,
      `Expected logo file on disk at public${logoPath}`
    );
    assert.ok(product.legalInfo?.entity, `Missing legal entity for ${id}`);
    assert.ok(product.legalInfo?.copyright.includes('2026'), `Missing 2026 copyright for ${id}`);
    assert.ok(rawHtml.includes(logoPath), `Expected ${logoPath} in index.html JSON-LD`);
  }

  const slotwise = SAAS_VENTURES.find((v) => v.id === 'slotwise');
  const tidyAgent = SAAS_VENTURES.find((v) => v.id === 'tidyagent');
  const tidySync = SAAS_VENTURES.find((v) => v.id === 'tidysync');
  assert.equal(slotwise?.legalInfo?.privacyUrl, 'https://slotwise.hindaralabs.com/privacy');
  assert.equal(tidyAgent?.legalInfo?.privacyUrl, 'https://agent.tidyflowapp.com/privacy');
  assert.equal(tidySync?.legalInfo?.privacyUrl, 'https://sync.tidyflowapp.com/privacy');
  assert.equal(fs.existsSync(`public${SAAS_VENTURES.find((v) => v.id === 'tidyflow')?.imagePath}`), true);
  assert.equal(fs.existsSync(`public${slotwise?.imagePath}`), true);
});

test('cookieConsent helpers persist, parse, and summarize consent modes cleanly', () => {
  const store = new Map<string, string>();
  const mockStorage: StorageLike = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, val) => {
      store.set(key, val);
    },
    removeItem: (key) => {
      store.delete(key);
    },
  };

  assert.equal(readStoredConsent(mockStorage), null);
  assert.equal(summarizeConsentStatus(null), 'Not configured yet');

  const allConsent = createConsentRecord('all', undefined, '2026-12-04T00:00:00.000Z');
  assert.equal(allConsent.version, COOKIE_CONSENT_VERSION);
  assert.equal(allConsent.preferences.necessary, true);
  assert.equal(allConsent.preferences.analytics, true);
  assert.equal(allConsent.preferences.functional, true);

  assert.equal(writeStoredConsent(allConsent, mockStorage), true);
  const reloaded = readStoredConsent(mockStorage);
  assert.deepEqual(reloaded, allConsent);
  assert.ok(summarizeConsentStatus(reloaded).includes('All cookies enabled'));

  const customConsent = createConsentRecord(
    'custom',
    { analytics: true, functional: false },
    '2026-12-04T00:00:00.000Z'
  );
  assert.equal(customConsent.preferences.necessary, true);
  assert.equal(customConsent.preferences.analytics, true);
  assert.equal(customConsent.preferences.functional, false);
  assert.equal(summarizeConsentStatus(customConsent), 'Custom (Strictly Necessary, Product Analytics)');

  const essentialConsent = createConsentRecord('essential');
  assert.equal(essentialConsent.preferences.analytics, false);
  assert.equal(essentialConsent.preferences.functional, false);
  assert.equal(summarizeConsentStatus(essentialConsent), 'Essential cookies only');

  mockStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, '{bad json');
  assert.equal(readStoredConsent(mockStorage), null);
  assert.equal(parseStoredConsent(JSON.stringify({ version: 'old-version', preferences: {} })), null);
});

