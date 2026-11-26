import { useEffect, useState } from 'react';
import {
  SAAS_VENTURES,
  type ClientCaseStudy,
  type SaaSVenture,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { StudioCraftSection } from './components/StudioCraftSection';
import { ClientShowcaseSection } from './components/ClientShowcaseSection';
import { FounderSection } from './components/FounderSection';
import { ReviewsSection } from './components/ReviewsSection';
import {
  CapabilitiesSection,
  HireBriefSection,
  type ExternalBriefDraft,
} from './components/HireMeSection';
import { MethodologySection } from './components/MethodologySection';
import { AgencyTrustSection } from './components/AgencyTrustSection';
import {
  BlogArchivePage,
  BlogPostReaderPage,
  InsightsPreviewSection,
} from './components/BlogSectionAndPages';
import { FaqSection, SiteFooter } from './components/FaqAndFooter';
import { VentureModal } from './components/VentureModal';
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
  isKnownStudioRoute,
  normalizeRoute,
  resolveRouteSeo,
  type StudioRoute,
} from './data/seoRoutes';
import { StudioChatbot } from './components/StudioChatbot';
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
  const [selectedProject, setSelectedProject] = useState<ClientCaseStudy | null>(null);
  const [externalBriefDraft, setExternalBriefDraft] = useState<ExternalBriefDraft | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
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

    let breadcrumbScript = document.getElementById('route-breadcrumb-ld');
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'route-breadcrumb-ld';
      breadcrumbScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(breadcrumbScript);
    }
    breadcrumbScript.textContent = buildBreadcrumbJsonLd(route);

    const articleJsonLd =
      route === '/blog' ? buildBlogIndexJsonLd() : buildBlogPostingJsonLd(route);
    let articleScript = document.getElementById('route-article-ld');
    if (articleJsonLd) {
      if (!articleScript) {
        articleScript = document.createElement('script');
        articleScript.id = 'route-article-ld';
        articleScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(articleScript);
      }
      articleScript.textContent = articleJsonLd;
    } else if (articleScript) {
      articleScript.remove();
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
    <div className="min-h-screen bg-[#faf9f6] text-[#111015]">
      <Navbar currentPath={route} onNavigate={navigate} />
      <main>
        {isNotFound ? (
          <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-6 py-24">
            <p className="font-mono text-xs font-semibold tracking-widest text-violet-700 uppercase">
              Error 404
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111015] sm:text-5xl">
              Page not found
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#524c66]">
              The URL you requested is not an active Hindara Labs page. Explore our client work, agency services, or engineering journal below.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="inline-flex items-center rounded-xl bg-[#111015] px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-800"
              >
                Return to Homepage
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex items-center rounded-xl border border-[#e2ddf0] bg-white px-5 py-3 text-sm font-semibold text-[#111015] transition hover:border-violet-400"
              >
                View Client Work
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services');
                }}
                className="inline-flex items-center rounded-xl border border-[#e2ddf0] bg-white px-5 py-3 text-sm font-semibold text-[#111015] transition hover:border-violet-400"
              >
                Explore Services
              </a>
            </div>
          </section>
        ) : route === '/projects' ? (
          <ProjectsArchivePage
            onNavigate={navigate}
            onSelectVenture={setSelectedVenture}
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
          <PrivacyPolicyPage onNavigate={navigate} />
        ) : route === '/terms' ? (
          <TermsOfServicePage onNavigate={navigate} />
        ) : (
          <>
            <Hero onNavigate={navigate} />
            <ClientShowcaseSection
              onInspectProject={setSelectedProject}
              onNavigate={navigate}
            />
            <CapabilitiesSection onNavigate={navigate} />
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
            <StudioCraftSection onNavigate={navigate} />
            <InsightsPreviewSection onNavigate={navigate} />
            <PortfolioSection onSelectVenture={setSelectedVenture} />
            <FounderSection onNavigate={navigate} />
            <ReviewsSection />
            <AgencyTrustSection onStartBriefWithTrust={handleJumpToHire} />
            <HireBriefSection externalBriefDraft={externalBriefDraft} />
            <FaqSection />
          </>
        )}
      </main>
      <SiteFooter currentPath={route} onNavigate={navigate} />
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
    </div>
  );
}
