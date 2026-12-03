import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Copy,
  Globe,
  Layers,
  Loader2,
  Mail,
  MessageSquareText,
  Palette,
  PlugZap,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  ENGAGEMENT_TRACKS,
  FOUNDER_PROFILE,
  SERVICE_CAPABILITIES,
  type EngagementTrack,
  type ServiceCapability,
  type ServiceCategory,
  type ServiceIconKey,
} from '../data/portfolio';
import {
  filterServiceCapabilities,
  recommendEngagementScope,
  validateHireBrief,
  type BuildSurface,
  type HireBriefInput,
  type HireScopeSummary,
  type ProjectStage,
} from '../utils/portfolioLogic';

interface InquirySubmissionState {
  summary: HireScopeSummary;
  emailed: boolean;
  deliveryMethod: 'resend' | 'smtp' | 'saved';
  recipientEmail: string;
}

export interface ExternalBriefDraft {
  nonce: number;
  data: Partial<HireBriefInput>;
  surfaces?: BuildSurface[];
  stage?: ProjectStage;
}

interface HireMeSectionProps {
  externalBriefDraft?: ExternalBriefDraft | null;
  onNavigate?: (path: string, hash?: string) => void;
  onSelectService?: (service: ServiceCapability) => void;
}

const INITIAL_INPUT: HireBriefInput = {
  clientName: '',
  clientEmail: '',
  companyOrProject: '',
  trackId: 'mvp-build',
  timeline: 'next-month',
  budgetRange: '5k-15k',
  projectGoals: '',
};

const SERVICE_FILTER_TABS: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: `All Services (${SERVICE_CAPABILITIES.length})` },
  { id: 'ai-automation', label: 'AI & Automation' },
  { id: 'apps-saas', label: 'Mobile, Web & SaaS' },
  { id: 'design-systems', label: 'Software, UI/UX & APIs' },
];

const SURFACE_OPTIONS: { id: BuildSurface; label: string }[] = [
  { id: 'web-saas', label: 'Web App / SaaS Platform' },
  { id: 'mobile-app', label: 'iOS & Android Mobile App' },
  { id: 'shopify-app', label: 'API Integration / Shopify' },
  { id: 'ai-agent', label: 'AI Agent / Chatbot' },
];

const STAGE_OPTIONS: { id: ProjectStage; label: string }[] = [
  { id: 'idea-mvp', label: '0 → 1 New Launch' },
  { id: 'integrations', label: 'Integrations & Workflows' },
  { id: 'scale-existing', label: 'Scale Existing Product' },
];

function ServiceIconBadge({ iconKey }: { iconKey: ServiceIconKey }) {
  const iconClass = 'h-6 w-6 text-[#6E46F4]';
  switch (iconKey) {
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'bot':
      return <Bot className={iconClass} aria-hidden="true" />;
    case 'message':
      return <MessageSquareText className={iconClass} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'plug':
      return <PlugZap className={iconClass} aria-hidden="true" />;
    default:
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export function CapabilitiesSection({
  onNavigate,
  onSelectService,
}: {
  onNavigate?: (path: string, hash?: string) => void;
  onSelectService?: (service: ServiceCapability) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [featuredId, setFeaturedId] = useState<string>(SERVICE_CAPABILITIES[1].id);

  const visibleCapabilities = useMemo(
    () => filterServiceCapabilities(SERVICE_CAPABILITIES, activeCategory),
    [activeCategory]
  );

  const handleCardAction = (cap: ServiceCapability) => {
    setFeaturedId(cap.id);
    if (onSelectService) {
      onSelectService(cap);
      return;
    }
    if (onNavigate) {
      onNavigate('/', '#hire-me');
    } else {
      document.querySelector('#hire-me')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="capabilities"
      className="relative scroll-mt-20 overflow-hidden bg-[#F7F5FC] py-16 sm:py-24"
    >
      {/* Subtle Drifting Architectural Dot Pattern */}
      <div
        aria-hidden="true"
        className="body-pattern-dots scroll-parallax-layer pointer-events-none absolute -inset-8 opacity-35"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, black 25%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Editorial Header + Segmented Category Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#6E46F4] uppercase">
              02 · Engineering Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
              End-to-End AI, Mobile, SaaS &amp; Custom Software Delivery
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5B5572]">
              Dedicated senior squads delivering production AI systems, mobile applications, custom
              web platforms, UI/UX systems, and enterprise API integrations.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter engineering capabilities"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E5E0F3] bg-white p-1.5 shadow-xs"
          >
            {SERVICE_FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-[#6E46F4] text-white shadow-xs'
                      : 'text-[#5B5572] hover:bg-[#F7F5FC] hover:text-[#16122B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Architectural Hairline-Divided Capability Matrix */}
        <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E2DCF3] bg-[#E8E3F5] shadow-[0_24px_60px_-26px_rgba(22,18,43,0.14)] grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-3">
          {visibleCapabilities.map((cap) => {
            const isHighlighted = cap.id === featuredId;
            return (
              <article
                key={cap.id}
                onMouseEnter={() => setFeaturedId(cap.id)}
                className={`group flex flex-col justify-between p-7 transition-colors duration-200 sm:p-8 ${
                  isHighlighted ? 'bg-[#FAF8FE]' : 'bg-white hover:bg-[#FAF8FE]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#6E46F4] tabular-nums">
                      {cap.index}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isHighlighted
                          ? 'bg-[#EAE3FD] text-[#6E46F4]'
                          : 'bg-[#F5F2FC] text-[#6E46F4] group-hover:bg-[#EAE3FD]'
                      }`}
                    >
                      <ServiceIconBadge iconKey={cap.iconKey} />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-[19px] font-bold leading-snug tracking-tight text-[#16122B]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B5572]">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F0ECF8] pt-4">
                  <span className="text-xs font-medium text-[#7D7698]">{cap.categoryLabel}</span>
                  <button
                    type="button"
                    onClick={() => handleCardAction(cap)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E46F4] whitespace-nowrap shrink-0 transition-colors hover:text-[#4828AD]"
                  >
                    Scope Build
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {onNavigate && (
          <div className="mt-9 text-center">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="btn-agency-outline inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Explore Full Services &amp; Engagement Tracks
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function HireBriefSection({ externalBriefDraft }: HireMeSectionProps) {
  const [formInput, setFormInput] = useState<HireBriefInput>(INITIAL_INPUT);
  const [selectedSurfaces, setSelectedSurfaces] = useState<BuildSurface[]>(['web-saas']);
  const [projectStage, setProjectStage] = useState<ProjectStage>('idea-mvp');
  const [scopeAppliedToast, setScopeAppliedToast] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof HireBriefInput, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submittedState, setSubmittedState] = useState<InquirySubmissionState | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!externalBriefDraft) return;
    if (externalBriefDraft.surfaces && externalBriefDraft.surfaces.length > 0) {
      setSelectedSurfaces(externalBriefDraft.surfaces);
    }
    if (externalBriefDraft.stage) {
      setProjectStage(externalBriefDraft.stage);
    }
    setSubmittedState(null);
    setErrors({});
    setSubmitError(null);
    setFormInput((prev) => ({
      ...prev,
      ...externalBriefDraft.data,
    }));
    setScopeAppliedToast(true);
    const timer = window.setTimeout(() => setScopeAppliedToast(false), 3200);
    return () => window.clearTimeout(timer);
  }, [externalBriefDraft]);

  const scopeRecommendation = useMemo(
    () => recommendEngagementScope(selectedSurfaces, projectStage),
    [selectedSurfaces, projectStage]
  );

  const toggleSurface = (surface: BuildSurface) => {
    setScopeAppliedToast(false);
    setSelectedSurfaces((prev) => {
      if (prev.includes(surface)) {
        return prev.length > 1 ? prev.filter((item) => item !== surface) : prev;
      }
      return [...prev, surface];
    });
  };

  const applyRecommendedScope = () => {
    setSubmittedState(null);
    setErrors({});
    setFormInput((prev) => ({
      ...prev,
      trackId: scopeRecommendation.trackId,
      timeline: scopeRecommendation.suggestedTimeline,
      budgetRange: scopeRecommendation.suggestedBudgetRange,
      projectGoals:
        prev.projectGoals.trim().length > 0
          ? prev.projectGoals
          : scopeRecommendation.prefillGoalsText,
    }));
    setScopeAppliedToast(true);
    window.setTimeout(() => setScopeAppliedToast(false), 2600);
  };

  const handleTrackSelect = (trackId: EngagementTrack['id']) => {
    setFormInput((prev) => ({ ...prev, trackId }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateHireBrief(formInput);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSending(true);

    try {
      const response = await fetch('/api/hire-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formInput),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        } else {
          setSubmitError('Unable to process inquiry right now. Please try again or email directly.');
        }
        return;
      }

      setSubmittedState({
        summary: payload.summary,
        emailed: Boolean(payload.emailed),
        deliveryMethod: payload.deliveryMethod ?? 'saved',
        recipientEmail: payload.recipientEmail ?? FOUNDER_PROFILE.email,
      });
      setCopiedBrief(false);
    } catch {
      setSubmitError(
        `Network error reaching the inquiry endpoint. Please email ${FOUNDER_PROFILE.email} directly.`
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submittedState) return;
    try {
      await navigator.clipboard.writeText(submittedState.summary.formattedBriefText);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleReset = () => {
    setSubmittedState(null);
    setFormInput(INITIAL_INPUT);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section
      id="hire-me"
      className="cosmic-banner-bg relative scroll-mt-20 overflow-hidden py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-mesh-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#C4B5FD] uppercase">
            Start a Project · Hindara Labs
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            Turn Your Product Vision Into Production Software.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D8D0F4]">
            Configure your project scope or submit a brief directly to the Hindara Labs engineering
            team at{' '}
            <a
              href={`mailto:${FOUNDER_PROFILE.email}`}
              className="font-semibold text-white underline decoration-[#9A7BFF] underline-offset-4 hover:text-[#E2D9FF]"
            >
              {FOUNDER_PROFILE.email}
            </a>
            .
          </p>
        </div>

        {/* Interactive Project Scope Configurator */}
        <div
          data-testid="scope-configurator"
          className="mt-10 rounded-[24px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                  Interactive Scope Estimator
                </p>
                <p className="mt-1 text-sm text-[#DDD6F6]">
                  Select your target capabilities and build stage to calculate an optimal track.
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-white/90">1. Target Capabilities</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SURFACE_OPTIONS.map((opt) => {
                    const active = selectedSurfaces.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleSurface(opt.id)}
                        aria-pressed={active}
                        className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                          active
                            ? 'border-[#9A7BFF] bg-[#6E46F4] text-white shadow-sm'
                            : 'border-white/20 bg-white/[0.05] text-[#DDD6F6] hover:border-white/40'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-white/90">2. Project Stage</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STAGE_OPTIONS.map((opt) => {
                    const active = projectStage === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setProjectStage(opt.id);
                          setScopeAppliedToast(false);
                        }}
                        aria-pressed={active}
                        className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                          active
                            ? 'border-white bg-white text-[#16122B]'
                            : 'border-white/20 bg-white/[0.05] text-[#DDD6F6] hover:border-white/40'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#120A2B]/85 p-5 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-[#C4B5FD] tabular-nums">
                  Recommended · {scopeRecommendation.estimatedWeeks}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                  {scopeRecommendation.trackTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D8D0F4]">
                  {scopeRecommendation.architectureFocus}
                </p>
              </div>
              <button
                type="button"
                onClick={applyRecommendedScope}
                className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#16122B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEBFD]"
              >
                {scopeAppliedToast ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#6E46F4]" aria-hidden="true" />
                    Applied to Brief Below
                  </>
                ) : (
                  <>
                    Apply Scope to Hire Brief
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Engagement Track Selector */}
        <div
          role="group"
          aria-label="Choose an engagement track"
          className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          {ENGAGEMENT_TRACKS.map((track) => {
            const selected = formInput.trackId === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleTrackSelect(track.id)}
                aria-pressed={selected}
                className={`flex flex-col justify-between rounded-[22px] border p-6 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7BFF] ${
                  selected
                    ? 'border-[#9A7BFF] bg-[#241459] shadow-[0_14px_36px_-12px_rgba(140,107,248,0.5)]'
                    : 'border-white/15 bg-white/[0.05] hover:border-white/30'
                }`}
              >
                <div>
                  <p className="font-mono text-xs text-[#C4B5FD]">
                    <span>{track.index}</span>
                    <span aria-hidden="true" className="mx-2 text-white/30">
                      ·
                    </span>
                    <span>{track.cadence}</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8D0F4]">
                    {track.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs font-medium text-[#C4B5FD]">
                  Ideal for: <span className="text-white">{track.idealFor}</span>
                </p>
              </button>
            );
          })}
        </div>

        {/* Crisp White Hire Brief Form / Submitted Confirmation Card */}
        <div className="mt-8 rounded-[24px] border border-[#E8E4F3] bg-white p-6 text-[#16122B] shadow-2xl sm:p-8">
          {submittedState ? (
            <div data-testid="hire-brief-confirmation">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECE8F6] pb-5">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#6E46F4] tabular-nums">
                    {submittedState.emailed
                      ? `Email Sent · Reference ${submittedState.summary.briefId}`
                      : `Inquiry Recorded · Reference ${submittedState.summary.briefId}`}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#16122B]">
                    {submittedState.emailed
                      ? 'Your project brief has been delivered to Hindara Labs.'
                      : 'Your Hindara Labs project brief is ready.'}
                  </h3>
                  <p className="mt-1 text-sm text-[#5B5572]">
                    {submittedState.emailed
                      ? `Delivered directly to ${submittedState.recipientEmail} with Reply-To set to ${submittedState.summary.clientEmail}.`
                      : `Saved with reference ${submittedState.summary.briefId}. Click below to send directly via your email client or copy the brief text for ${submittedState.recipientEmail}.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[40px] rounded-full border border-[#DFDAEE] bg-white px-4 py-2 text-xs font-semibold text-[#16122B] hover:bg-[#F7F5FC]"
                >
                  Start Another Brief
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2.5 text-sm">
                  <p>
                    <span className="font-semibold text-[#16122B]">Client: </span>
                    {submittedState.summary.clientName} ({submittedState.summary.clientEmail})
                  </p>
                  <p>
                    <span className="font-semibold text-[#16122B]">Venture: </span>
                    {submittedState.summary.companyOrProject}
                  </p>
                  <p>
                    <span className="font-semibold text-[#16122B]">Track: </span>
                    {submittedState.summary.trackTitle} ({submittedState.summary.cadence})
                  </p>
                  <p>
                    <span className="font-semibold text-[#16122B]">Timeline: </span>
                    {submittedState.summary.timelineLabel}
                  </p>
                  <p>
                    <span className="font-semibold text-[#16122B]">Budget: </span>
                    {submittedState.summary.budgetLabel}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#ECE8F6] bg-[#F7F5FC] p-4">
                  <h4 className="font-display text-sm font-bold text-[#16122B]">
                    Included Track Deliverables
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#5B5572]">
                    {submittedState.summary.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#ECE8F6] pt-5">
                <a
                  href={submittedState.summary.mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6E46F4] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#5832DC]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {submittedState.emailed ? 'Open Copy in Email App' : 'Send Brief via Email App'}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DFDAEE] bg-white px-5 py-2.5 text-sm font-semibold text-[#16122B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7F5FC]"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {copiedBrief ? 'Copied Brief' : 'Copy Project Brief'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="flex flex-col gap-1 border-b border-[#ECE8F6] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-xl font-bold text-[#16122B]">
                  Send a Project Brief
                </h3>
                <p className="text-xs font-medium text-[#5B5572]">
                  Selected track:{' '}
                  <span className="font-semibold text-[#6E46F4]">
                    {ENGAGEMENT_TRACKS.find((t) => t.id === formInput.trackId)?.title}
                  </span>
                </p>
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {submitError}
                </p>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="hire-name"
                    className="block text-sm font-semibold text-[#16122B]"
                  >
                    Your Name
                  </label>
                  <input
                    id="hire-name"
                    type="text"
                    required
                    value={formInput.clientName}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        clientName: e.target.value,
                      }))
                    }
                    placeholder="Alex Rivera"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFDAEE] bg-[#FAF9FE] px-3.5 text-sm text-[#16122B] focus:border-[#6E46F4] focus:bg-white focus:outline-none"
                  />
                  {errors.clientName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hire-email"
                    className="block text-sm font-semibold text-[#16122B]"
                  >
                    Work Email
                  </label>
                  <input
                    id="hire-email"
                    type="email"
                    required
                    value={formInput.clientEmail}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        clientEmail: e.target.value,
                      }))
                    }
                    placeholder="alex@company.com"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFDAEE] bg-[#FAF9FE] px-3.5 text-sm text-[#16122B] focus:border-[#6E46F4] focus:bg-white focus:outline-none"
                  />
                  {errors.clientEmail && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {errors.clientEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hire-company"
                    className="block text-sm font-semibold text-[#16122B]"
                  >
                    Company or Venture Name
                  </label>
                  <input
                    id="hire-company"
                    type="text"
                    value={formInput.companyOrProject}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        companyOrProject: e.target.value,
                      }))
                    }
                    placeholder="Optional"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFDAEE] bg-[#FAF9FE] px-3.5 text-sm text-[#16122B] focus:border-[#6E46F4] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hire-timeline"
                    className="block text-sm font-semibold text-[#16122B]"
                  >
                    Target Timeline
                  </label>
                  <select
                    id="hire-timeline"
                    value={formInput.timeline}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        timeline: e.target.value as HireBriefInput['timeline'],
                      }))
                    }
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFDAEE] bg-[#FAF9FE] px-3.5 text-sm text-[#16122B] focus:border-[#6E46F4] focus:bg-white focus:outline-none"
                  >
                    <option value="immediate">Immediate Kickoff (This Week)</option>
                    <option value="next-month">Within 2–4 Weeks</option>
                    <option value="flexible">Flexible / Exploratory Planning</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hire-budget"
                    className="block text-sm font-semibold text-[#16122B]"
                  >
                    Project Budget / Retainer
                  </label>
                  <select
                    id="hire-budget"
                    value={formInput.budgetRange}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        budgetRange: e.target.value as HireBriefInput['budgetRange'],
                      }))
                    }
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFDAEE] bg-[#FAF9FE] px-3.5 text-sm text-[#16122B] focus:border-[#6E46F4] focus:bg-white focus:outline-none"
                  >
                    <option value="under-5k">$2,500 – $5,000 (Focused Sprint)</option>
                    <option value="5k-15k">$5,000 – $15,000 (MVP / Mobile / AI)</option>
                    <option value="15k-plus">$15,000+ (Full SaaS / AI Platform)</option>
                    <option value="retainer">Monthly Dedicated Engineering Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="hire-goals"
                  className="block text-sm font-semibold text-[#16122B]"
                >
                  What are you building?
                </label>
                <textarea
                  id="hire-goals"
                  rows={3}
                  required
                  value={formInput.projectGoals}
                  onChange={(e) =>
                    setFormInput((prev) => ({
                      ...prev,
                      projectGoals: e.target.value,
                    }))
                  }
                  placeholder="Share your goals across AI agents, chatbots, mobile apps, custom web platforms, SaaS, UI/UX design, or API integrations..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFDAEE] bg-[#FAF9FE] p-3.5 text-sm text-[#16122B] focus:border-[#6E46F4] focus:bg-white focus:outline-none"
                />
                {errors.projectGoals && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.projectGoals}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSending}
                  className="btn-agency-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
                >
                  {isSending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {isSending ? 'Sending Project Brief...' : 'Send Project Brief'}
                  {!isSending && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                </button>
                <p className="text-xs text-[#5B5572]">
                  Direct email:{' '}
                  <a
                    href={`mailto:${FOUNDER_PROFILE.email}`}
                    className="font-semibold text-[#16122B] hover:text-[#6E46F4] hover:underline"
                  >
                    {FOUNDER_PROFILE.email}
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function HireMeSection({
  externalBriefDraft,
  onNavigate,
  onSelectService,
}: HireMeSectionProps) {
  return (
    <>
      <CapabilitiesSection onNavigate={onNavigate} onSelectService={onSelectService} />
      <HireBriefSection externalBriefDraft={externalBriefDraft} />
    </>
  );
}
