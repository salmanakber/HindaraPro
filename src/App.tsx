import { useEffect, useState } from 'react';
import {
  SAAS_VENTURES,
  type ClientCaseStudy,
  type ConceptShowcase,
  type SaaSVenture,
  type ServiceCapability,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FounderSection } from './components/FounderSection';
import {
  CapabilitiesSection,
  HireBriefSection,
  type ExternalBriefDraft,
} from './components/HireMeSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AgencyTrustSection } from './components/AgencyTrustSection';
import { ClientOutcomesSection } from './components/ClientOutcomesSection';
import { MethodologySection } from './components/MethodologySection';
import {
  BlogArchivePage,
  BlogPostReaderPage,
  InsightsPreviewSection,
} from './components/BlogSectionAndPages';
import { FaqSection, SiteFooter } from './components/FaqAndFooter';
import { ConceptModal, VentureModal } from './components/VentureModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PrivacyPolicyPage, TermsOfServicePage } from './components/LegalPages';
import {
  AboutStudioPage,
  ProjectsArchivePage,
  ServicesHirePage,
} from './components/StudioPages';
import {
  buildBlogIndexJsonLd,
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildProjectsItemListJsonLd,
  buildServicesCatalogJsonLd,
  isKnownStudioRoute,
  normalizeRoute,
  resolveRouteSeo,
  type StudioRoute,
} from './data/seoRoutes';
import { StudioChatbot } from './components/StudioChatbot';
import { ScrollBodyEffects, ScrollReveal } from './components/ScrollReveal';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import {
  readStoredConsent,
  writeStoredConsent,
  type StoredCookieConsent,
} from './utils/cookieConsent';
import type { BuildSurface, HireBriefInput, ProjectStage } from './utils/portfolioLogic';

function upsertMeta(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export default function App() {
  const [route, setRoute] = useState<StudioRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [isNotFound, setIsNotFound] = useState<boolean>(
    () => !isKnownStudioRoute(window.location.pathname)
  );
  const [selectedVenture, setSelectedVenture] = useState<SaaSVenture | null>(null);
  const [selectedConcept, setSelectedConcept] = useState<ConceptShowcase | null>(null);
  const [selectedProject, setSelectedProject] = useState<ClientCaseStudy | null>(null);
  const [externalBriefDraft, setExternalBriefDraft] = useState<ExternalBriefDraft | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<StoredCookieConsent | null>(() =>
    readStoredConsent()
  );
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => readStoredConsent() === null
  );
  const [queuedPrompt, setQueuedPrompt] = useState<{
    id: number;
    text: string;
    ventureId?: string;
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setIsNotFound(!isKnownStudioRoute(window.location.pathname));
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isNotFound) {
      document.title = '404 — Page Not Found | Hindara Labs';
      upsertMeta('meta[name="robots"]', 'noindex, nofollow');
      upsertMeta('meta[name="description"]', 'The requested page could not be found on Hindara Labs.');
      document.querySelector('link[rel="canonical"]')?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
      document.getElementById('route-breadcrumb-ld')?.remove();
      document.getElementById('route-article-ld')?.remove();
      return;
    }

    const meta = resolveRouteSeo(route);
    document.title = meta.title;
    upsertMeta(
      'meta[name="robots"]',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMeta('meta[name="description"]', meta.description);
    upsertMeta('meta[name="keywords"]', meta.keywords);
    upsertMeta('meta[property="og:type"]', meta.ogType);
    upsertMeta('meta[property="og:title"]', meta.title);
    upsertMeta('meta[property="og:description"]', meta.description);
    upsertMeta('meta[property="og:image"]', meta.ogImage);
    upsertMeta('meta[property="og:image:alt"]', meta.ogImageAlt);
    upsertMeta('meta[name="twitter:title"]', meta.title);
    upsertMeta('meta[name="twitter:description"]', meta.description);
    upsertMeta('meta[name="twitter:image"]', meta.ogImage);

    let ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (!ogUrlEl) {
      ogUrlEl = document.createElement('meta');
      ogUrlEl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlEl);
    }
    ogUrlEl.setAttribute('content', meta.canonicalUrl);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', meta.canonicalUrl);

    for (const hreflang of ['en-US', 'en-GB', 'en', 'x-default']) {
      let altEl = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!altEl) {
        altEl = document.createElement('link');
        altEl.setAttribute('rel', 'alternate');
        altEl.setAttribute('hreflang', hreflang);
        document.head.appendChild(altEl);
      }
      altEl.setAttribute('href', meta.canonicalUrl);
    }

    let breadcrumbScript = document.getElementById('route-breadcrumb-ld');
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'route-breadcrumb-ld';
      breadcrumbScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(breadcrumbScript);
    }
    breadcrumbScript.textContent = buildBreadcrumbJsonLd(route);

    const routeJsonLd =
      route === '/blog'
        ? buildBlogIndexJsonLd()
        : route.startsWith('/blog/')
          ? buildBlogPostingJsonLd(route)
          : route === '/services'
            ? buildServicesCatalogJsonLd()
            : route === '/projects'
              ? buildProjectsItemListJsonLd()
              : null;
    let routeScript = document.getElementById('route-article-ld');
    if (routeJsonLd) {
      if (!routeScript) {
        routeScript = document.createElement('script');
        routeScript.id = 'route-article-ld';
        routeScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(routeScript);
      }
      routeScript.textContent = routeJsonLd;
    } else if (routeScript) {
      routeScript.remove();
    }
  }, [route, isNotFound]);

  const navigate = (path: string, hash?: string) => {
    const targetRoute = normalizeRoute(path);
    const nextUrl = hash ? `${targetRoute}${hash}` : targetRoute;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setIsNotFound(false);
    setRoute(targetRoute);
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInspectById = (ventureId: string) => {
    const match = SAAS_VENTURES.find((v) => v.id === ventureId) ?? null;
    if (match) {
      setSelectedVenture(match);
    }
  };

  const handleOpenChat = (initialPrompt?: string, ventureId?: string) => {
    setChatOpen(true);
    if (initialPrompt && initialPrompt.trim()) {
      setQueuedPrompt({
        id: Date.now(),
        text: initialPrompt.trim(),
        ventureId,
      });
    }
  };

  const handleJumpToHire = () => {
    if (route !== '/') {
      navigate('/', '#hire-me');
    } else {
      document.querySelector('#hire-me')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyBriefDraft = (payload: {
    draft: Partial<HireBriefInput>;
    surfaces?: BuildSurface[];
    stage?: ProjectStage;
  }) => {
    setExternalBriefDraft({
      nonce: Date.now(),
      data: payload.draft,
      surfaces: payload.surfaces,
      stage: payload.stage,
    });
    handleJumpToHire();
  };

  const handleSelectService = (service: ServiceCapability) => {
    const trackId =
      service.recommendedSurface === 'mobile-app' || service.recommendedSurface === 'shopify-app'
        ? 'mobile-shopify'
        : 'mvp-build';
    handleApplyBriefDraft({
      surfaces: [service.recommendedSurface],
      stage: 'idea-mvp',
      draft: {
        trackId,
        projectGoals: `Looking to partner with Hindara Labs on ${service.title} (${service.stack}).`,
      },
    });
  };

  const handleScopeConcept = (concept: ConceptShowcase) => {
    setSelectedConcept(null);
    const trackId =
      concept.recommendedSurface === 'mobile-app' ? 'mobile-shopify' : 'mvp-build';
    handleApplyBriefDraft({
      surfaces: [concept.recommendedSurface],
      stage: 'idea-mvp',
      draft: {
        trackId,
        projectGoals: `Interested in building an architecture inspired by the ${concept.name} concept (${concept.tagline}).`,
      },
    });
  };

  const handleRequestSimilarProject = (project: ClientCaseStudy) => {
    setSelectedProject(null);
    handleApplyBriefDraft({
      draft: {
        trackId: project.category === 'healthtech-mobile' ? 'mobile-shopify' : 'mvp-build',
        projectGoals: `Interested in building a custom system similar to ${project.clientName} (${project.title}). Target stack & capabilities: ${project.stack.slice(0, 3).join(', ')}.`,
      },
    });
  };

  const activeArticleSlug = route.startsWith('/blog/')
    ? route.slice('/blog/'.length)
    : null;

  return (
    <div className="min-h-screen bg-white text-[#16122B]">
      <ScrollBodyEffects />
      <Navbar currentPath={route} onNavigate={navigate} />
      <main>
        {isNotFound ? (
          <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-6 py-24">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#6E46F4] uppercase">
              Error 404
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#16122B] sm:text-5xl">
              Page not found
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5B5572]">
              The URL you requested is not an active Hindara Labs page. Explore our client work, agency services, or technical insights below.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="inline-flex items-center rounded-full bg-[#6E46F4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5832DC]"
              >
                Return to Homepage
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex items-center rounded-full border border-[#DFDAEE] bg-white px-5 py-3 text-sm font-semibold text-[#16122B] transition hover:border-[#6E46F4]"
              >
                View Client Work
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services');
                }}
                className="inline-flex items-center rounded-full border border-[#DFDAEE] bg-white px-5 py-3 text-sm font-semibold text-[#16122B] transition hover:border-[#6E46F4]"
              >
                Explore Services
              </a>
            </div>
          </section>
        ) : route === '/projects' ? (
          <ProjectsArchivePage
            onNavigate={navigate}
            onSelectVenture={setSelectedVenture}
            onSelectConcept={setSelectedConcept}
            onInspectProject={setSelectedProject}
          />
        ) : route === '/about' ? (
          <AboutStudioPage onNavigate={navigate} />
        ) : route === '/services' ? (
          <ServicesHirePage onNavigate={navigate} />
        ) : route === '/blog' ? (
          <BlogArchivePage onNavigate={navigate} />
        ) : activeArticleSlug ? (
          <BlogPostReaderPage slug={activeArticleSlug} onNavigate={navigate} />
        ) : route === '/privacy' ? (
          <PrivacyPolicyPage
            onNavigate={navigate}
            onOpenCookieSettings={() => setCookieBannerOpen(true)}
          />
        ) : route === '/terms' ? (
          <TermsOfServicePage onNavigate={navigate} />
        ) : (
          <>
            <Hero onNavigate={navigate} />
            <ScrollReveal>
              <FounderSection onNavigate={navigate} />
            </ScrollReveal>
            <ScrollReveal>
              <CapabilitiesSection
                onNavigate={navigate}
                onSelectService={handleSelectService}
              />
            </ScrollReveal>
            <ScrollReveal>
              <PortfolioSection
                onSelectVenture={setSelectedVenture}
                onSelectConcept={setSelectedConcept}
                onNavigate={navigate}
              />
            </ScrollReveal>
            <ScrollReveal>
              <AgencyTrustSection onStartBriefWithTrust={handleJumpToHire} />
            </ScrollReveal>
            <ScrollReveal>
              <ClientOutcomesSection
                onInspectProject={setSelectedProject}
                onNavigate={navigate}
              />
            </ScrollReveal>
            <ScrollReveal>
              <MethodologySection
                onStartDiscovery={() =>
                  handleApplyBriefDraft({
                    draft: {
                      trackId: 'mvp-build',
                      timeline: 'immediate',
                    },
                    surfaces: ['web-saas'],
                    stage: 'idea-mvp',
                  })
                }
              />
            </ScrollReveal>
            <ScrollReveal>
              <InsightsPreviewSection onNavigate={navigate} />
            </ScrollReveal>
            <ScrollReveal>
              <HireBriefSection externalBriefDraft={externalBriefDraft} />
            </ScrollReveal>
            <ScrollReveal>
              <FaqSection />
            </ScrollReveal>
          </>
        )}
      </main>
      <SiteFooter
        currentPath={route}
        onNavigate={navigate}
        onOpenCookieSettings={() => setCookieBannerOpen(true)}
      />
      <VentureModal
        venture={selectedVenture}
        onClose={() => setSelectedVenture(null)}
        onAskAi={(venture) => {
          setSelectedVenture(null);
          handleOpenChat(
            `Tell me more about ${venture.name} (${venture.url}) and how Hindara Labs architected it.`,
            venture.id
          );
        }}
      />
      <ConceptModal
        concept={selectedConcept}
        onClose={() => setSelectedConcept(null)}
        onScopeConcept={handleScopeConcept}
      />
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilarProject}
      />
      <StudioChatbot
        isOpen={chatOpen}
        onOpenChange={setChatOpen}
        queuedPrompt={queuedPrompt}
        onJumpToHire={handleJumpToHire}
        onApplyBriefDraft={handleApplyBriefDraft}
        onInspectVenture={handleInspectById}
        onInspectClientProject={setSelectedProject}
      />
      <CookieConsentBanner
        consent={cookieConsent}
        isOpen={cookieBannerOpen}
        onSaveConsent={(record) => {
          writeStoredConsent(record);
          setCookieConsent(record);
          setCookieBannerOpen(false);
        }}
        onDismissWithoutSaving={() => setCookieBannerOpen(false)}
        onNavigatePrivacy={() => navigate('/privacy')}
      />
    </div>
  );
}
