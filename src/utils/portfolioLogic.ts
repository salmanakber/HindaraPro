import {
  CLIENT_PROJECTS,
  CONCEPT_SHOWCASES,
  ENGAGEMENT_TRACKS,
  FOUNDER_PROFILE,
  SAAS_VENTURES,
  type AgencyTrustCategory,
  type AgencyTrustStandard,
  type ClientCaseStudy,
  type ClientProjectCategory,
  type ConceptShowcase,
  type EngagementTrack,
  type MethodologyPhase,
  type SaaSVenture,
  type ServiceCapability,
  type ServiceCategory,
  type VentureCategory,
} from '../data/portfolio.ts';

export interface HireBriefInput {
  clientName: string;
  clientEmail: string;
  companyOrProject: string;
  trackId: EngagementTrack['id'];
  timeline: 'immediate' | 'next-month' | 'flexible';
  budgetRange: 'under-5k' | '5k-15k' | '15k-plus' | 'retainer';
  projectGoals: string;
}

export interface HireBriefValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof HireBriefInput, string>>;
}

export interface HireScopeSummary {
  briefId: string;
  submittedAt: string;
  clientName: string;
  clientEmail: string;
  companyOrProject: string;
  trackTitle: string;
  cadence: string;
  timelineLabel: string;
  budgetLabel: string;
  deliverables: string[];
  formattedBriefText: string;
  mailtoHref: string;
}

export type PortfolioShowcaseFilter = 'all' | 'live-products' | 'concepts';

export interface UnifiedShowcaseItem {
  id: string;
  kind: 'live-product' | 'concept' | 'client-case';
  isConcept: boolean;
  index: string;
  title: string;
  subtitle: string;
  badgeText: string;
  summary: string;
  platforms: string;
  imagePath: string;
  imageAlt: string;
  logoPath?: string;
  logoAlt?: string;
  legalInfo?: SaaSVenture['legalInfo'];
  liveUrl?: string;
  secondaryUrl?: { label: string; href: string };
  ventureRef?: SaaSVenture;
  conceptRef?: ConceptShowcase;
  caseRef?: ClientCaseStudy;
}

const TIMELINE_LABELS: Record<HireBriefInput['timeline'], string> = {
  immediate: 'Immediate Kickoff (This Week)',
  'next-month': 'Within 2–4 Weeks',
  flexible: 'Flexible / Exploratory Planning',
};

const BUDGET_LABELS: Record<HireBriefInput['budgetRange'], string> = {
  'under-5k': '$2,500 – $5,000 (Focused Sprint / Audit)',
  '5k-15k': '$5,000 – $15,000 (MVP / Shopify / Mobile Build)',
  '15k-plus': '$15,000+ (Full-Scale Multi-Tenant SaaS)',
  retainer: 'Monthly Dedicated Engineering Retainer',
};

export function filterVentures(
  ventures: SaaSVenture[],
  category: VentureCategory,
  searchQuery = ''
): SaaSVenture[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return ventures.filter((venture) => {
    const matchesCategory = category === 'all' || venture.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchableText = [
      venture.name,
      venture.tagline,
      venture.summary,
      venture.audience,
      venture.platforms,
      venture.categoryLabel,
      ...venture.capabilities,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function filterClientProjects(
  projects: ClientCaseStudy[],
  category: ClientProjectCategory
): ClientCaseStudy[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

export function filterServiceCapabilities(
  capabilities: ServiceCapability[],
  category: ServiceCategory
): ServiceCapability[] {
  if (category === 'all') return capabilities;
  return capabilities.filter((cap) => cap.category === category);
}

export function buildUnifiedShowcaseItems(
  ventures: SaaSVenture[] = SAAS_VENTURES,
  concepts: ConceptShowcase[] = CONCEPT_SHOWCASES
): UnifiedShowcaseItem[] {
  const orderedVentures = [...ventures].sort((a, b) => {
    if (a.id === 'tidyflow') return -1;
    if (b.id === 'tidyflow') return 1;
    if (a.id === 'slotwise') return -1;
    if (b.id === 'slotwise') return 1;
    return 0;
  });

  const liveItems: UnifiedShowcaseItem[] = orderedVentures.map((v) => ({
    id: v.id,
    kind: 'live-product',
    isConcept: false,
    index: v.index,
    title: v.name,
    subtitle: v.tagline,
    badgeText: v.categoryLabel,
    summary: v.summary,
    platforms: v.platforms,
    imagePath: v.imagePath,
    imageAlt: v.imageAlt,
    logoPath: v.logoPath,
    logoAlt: v.logoAlt,
    legalInfo: v.legalInfo,
    liveUrl: v.url,
    secondaryUrl: v.secondaryUrl,
    ventureRef: v,
  }));

  const conceptItems: UnifiedShowcaseItem[] = concepts.map((c) => ({
    id: c.id,
    kind: 'concept',
    isConcept: true,
    index: c.index,
    title: c.name,
    subtitle: c.tagline,
    badgeText: c.statusLabel,
    summary: c.summary,
    platforms: c.platforms,
    imagePath: c.imagePath,
    imageAlt: c.imageAlt,
    conceptRef: c,
  }));

  // Interleave flagship live products (TidyFlow, SlotWise) with concept capability showcases in default "All" view
  const mixed: UnifiedShowcaseItem[] = [];
  if (liveItems[0]) mixed.push(liveItems[0]);
  if (liveItems[1]) mixed.push(liveItems[1]);
  if (conceptItems[0]) mixed.push(conceptItems[0]);
  if (conceptItems[1]) mixed.push(conceptItems[1]);
  if (liveItems[2]) mixed.push(liveItems[2]);
  if (conceptItems[2]) mixed.push(conceptItems[2]);
  for (const rem of liveItems.slice(3)) {
    mixed.push(rem);
  }
  return mixed;
}

export function filterShowcaseItems(
  items: UnifiedShowcaseItem[],
  filter: PortfolioShowcaseFilter
): UnifiedShowcaseItem[] {
  if (filter === 'live-products') {
    return items.filter((item) => !item.isConcept);
  }
  if (filter === 'concepts') {
    return items.filter((item) => item.isConcept);
  }
  return items;
}

export function stepCarouselIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next'
): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

export function getMethodologyPhase(
  phases: MethodologyPhase[],
  phaseId: string
): MethodologyPhase {
  return phases.find((phase) => phase.id === phaseId) ?? phases[0];
}

export function getAdjacentMethodologyPhaseId(
  phases: MethodologyPhase[],
  currentPhaseId: string,
  direction: 'prev' | 'next'
): string | null {
  const index = phases.findIndex((phase) => phase.id === currentPhaseId);
  if (index === -1) return phases[0]?.id ?? null;
  const targetIndex = direction === 'prev' ? index - 1 : index + 1;
  return phases[targetIndex]?.id ?? null;
}

export function filterTrustStandards(
  standards: AgencyTrustStandard[],
  category: AgencyTrustCategory
): AgencyTrustStandard[] {
  if (category === 'all') return standards;
  return standards.filter((item) => item.category === category);
}

export function getTrustStandard(
  standards: AgencyTrustStandard[],
  standardId: string
): AgencyTrustStandard {
  return standards.find((item) => item.id === standardId) ?? standards[0];
}

export function validateHireBrief(input: HireBriefInput): HireBriefValidationResult {
  const errors: Partial<Record<keyof HireBriefInput, string>> = {};

  if (!input.clientName || input.clientName.trim().length < 2) {
    errors.clientName = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.clientEmail || !emailPattern.test(input.clientEmail.trim())) {
    errors.clientEmail = 'Please enter a valid work or personal email address.';
  }

  if (!input.projectGoals || input.projectGoals.trim().length < 20) {
    errors.projectGoals = 'Please describe your product goals or scope in at least 20 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildHireScopeSummary(input: HireBriefInput): HireScopeSummary {
  const track =
    ENGAGEMENT_TRACKS.find((t) => t.id === input.trackId) ?? ENGAGEMENT_TRACKS[0];

  const cleanName = input.clientName.trim();
  const cleanEmail = input.clientEmail.trim();
  const cleanCompany = input.companyOrProject.trim() || 'Independent Venture';
  const cleanGoals = input.projectGoals.trim();
  const timelineLabel = TIMELINE_LABELS[input.timeline];
  const budgetLabel = BUDGET_LABELS[input.budgetRange];
  const briefId = `HL-${Math.abs(hashString(`${cleanEmail}-${track.id}-${cleanGoals.slice(0, 12)}`))
    .toString(36)
    .toUpperCase()
    .slice(0, 6)}`;

  const formattedBriefText = [
    `Project Brief for Hindara Labs — ${FOUNDER_PROFILE.primaryName}`,
    `Reference: ${briefId}`,
    `Client: ${cleanName} (${cleanEmail})`,
    `Company / Venture: ${cleanCompany}`,
    `Engagement Track: ${track.title} (${track.cadence})`,
    `Target Timeline: ${timelineLabel}`,
    `Estimated Budget: ${budgetLabel}`,
    ``,
    `Scope & Objectives:`,
    cleanGoals,
  ].join('\n');

  const subject = encodeURIComponent(
    `[Hire Inquiry ${briefId}] ${track.title} — ${cleanCompany}`
  );
  const body = encodeURIComponent(formattedBriefText);
  const mailtoHref = `mailto:${FOUNDER_PROFILE.email}?subject=${subject}&body=${body}`;

  return {
    briefId,
    submittedAt: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    clientName: cleanName,
    clientEmail: cleanEmail,
    companyOrProject: cleanCompany,
    trackTitle: track.title,
    cadence: track.cadence,
    timelineLabel,
    budgetLabel,
    deliverables: track.deliverables,
    formattedBriefText,
    mailtoHref,
  };
}

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

export type BuildSurface = 'web-saas' | 'mobile-app' | 'shopify-app' | 'ai-agent';
export type ProjectStage = 'idea-mvp' | 'scale-existing' | 'integrations';

export interface ScopeRecommendation {
  trackId: EngagementTrack['id'];
  trackTitle: string;
  estimatedWeeks: string;
  suggestedTimeline: HireBriefInput['timeline'];
  suggestedBudgetRange: HireBriefInput['budgetRange'];
  architectureFocus: string;
  prefillGoalsText: string;
}

const SURFACE_LABELS: Record<BuildSurface, string> = {
  'web-saas': 'Custom Web App / SaaS Platform',
  'mobile-app': 'iOS & Android Mobile App',
  'shopify-app': 'API Integrations / Shopify Commerce',
  'ai-agent': 'AI Agent, RAG & Chatbot Solution',
};

export function recommendEngagementScope(
  surfaces: BuildSurface[],
  stage: ProjectStage
): ScopeRecommendation {
  const activeSurfaces: BuildSurface[] = surfaces.length > 0 ? surfaces : ['web-saas'];
  const surfaceText = activeSurfaces.map((s) => SURFACE_LABELS[s]).join(' + ');

  if (stage === 'scale-existing') {
    return {
      trackId: 'fractional-cto',
      trackTitle: 'Dedicated Engineering Squad & Retainer',
      estimatedWeeks: 'Ongoing Weekly Sprints',
      suggestedTimeline: 'immediate',
      suggestedBudgetRange: 'retainer',
      architectureFocus: `Dedicated full-stack engineering, AI modernization, and delivery acceleration for ${surfaceText}.`,
      prefillGoalsText: `Looking for a dedicated Hindara Labs engineering squad on an existing ${surfaceText} product. Key priorities: stabilizing architecture, shipping core roadmap milestones, and improving reliability.`,
    };
  }

  const isPureMobileOrShopify =
    !activeSurfaces.includes('web-saas') &&
    (activeSurfaces.includes('mobile-app') || activeSurfaces.includes('shopify-app'));

  if (isPureMobileOrShopify && activeSurfaces.length <= 2) {
    return {
      trackId: 'mobile-shopify',
      trackTitle: 'Mobile, Chatbot & API Integration Build',
      estimatedWeeks: '3–6 Weeks Fixed Scope',
      suggestedTimeline: 'next-month',
      suggestedBudgetRange: '5k-15k',
      architectureFocus: `Focused delivery pipeline tailored for ${surfaceText} with store/app review readiness and clean API webhooks.`,
      prefillGoalsText: `Building a dedicated ${surfaceText} solution (${stage === 'integrations' ? 'connecting external ERP/accounting APIs' : 'from initial scope to App Store / Shopify launch'}).`,
    };
  }

  const multiSurface = activeSurfaces.length >= 2;
  return {
    trackId: 'mvp-build',
    trackTitle: '0 → 1 SaaS & AI Product Build',
    estimatedWeeks: multiSurface ? '6–8 Weeks Multi-Surface' : '4–6 Weeks Core Launch',
    suggestedTimeline: 'next-month',
    suggestedBudgetRange: multiSurface ? '15k-plus' : '5k-15k',
    architectureFocus: `Full-lifecycle schema, multi-tenant auth, billing, UI/UX system, and production launch covering ${surfaceText}.`,
    prefillGoalsText: `Launching a ${surfaceText} product (${stage === 'integrations' ? 'with third-party accounting/CRM/webhook integrations' : 'from blueprint to live paying customers'}). Looking for end-to-end architecture and production delivery.`,
  };
}

export type AssistantMode = 'advisor' | 'architect' | 'brief-builder';

export type AssistantToolAction =
  | {
      type: 'scope_recommendation';
      title: string;
      surfaces: BuildSurface[];
      stage: ProjectStage;
      recommendation: ScopeRecommendation;
      companyOrProject?: string;
    }
  | {
      type: 'venture_spotlight';
      comparisonSummary: string;
      ventures: Array<{
        id: string;
        name: string;
        tagline: string;
        url: string;
        categoryLabel: string;
        platforms: string;
        imagePath: string;
      }>;
    }
  | {
      type: 'hire_brief_draft';
      draft: Partial<HireBriefInput>;
      readyToSend: boolean;
      summaryNote: string;
    }
  | {
      type: 'client_case_focus';
      project: ClientCaseStudy;
    };

const VALID_SURFACES = new Set<BuildSurface>([
  'web-saas',
  'mobile-app',
  'shopify-app',
  'ai-agent',
]);

const VALID_STAGES = new Set<ProjectStage>([
  'idea-mvp',
  'scale-existing',
  'integrations',
]);

const VALID_TRACK_IDS = new Set<EngagementTrack['id']>([
  'mvp-build',
  'fractional-cto',
  'mobile-shopify',
]);

const VALID_TIMELINES = new Set<HireBriefInput['timeline']>([
  'immediate',
  'next-month',
  'flexible',
]);

const VALID_BUDGETS = new Set<HireBriefInput['budgetRange']>([
  'under-5k',
  '5k-15k',
  '15k-plus',
  'retainer',
]);

export function sanitizeFounderAliasText(value: string): string {
  return value
    .replace(/\bSalman\s+Akbe?r\b/gi, FOUNDER_PROFILE.primaryName)
    .replace(/\bSalman\s+Akba?r\b/gi, FOUNDER_PROFILE.primaryName)
    .replace(/\bSalman\s+Khan\b/gi, FOUNDER_PROFILE.primaryName);
}

export function buildScopeRecommendationAction(args: {
  surfaces?: unknown;
  stage?: unknown;
  companyOrProject?: unknown;
  customSummary?: unknown;
}): Extract<AssistantToolAction, { type: 'scope_recommendation' }> {
  const rawSurfaces = Array.isArray(args.surfaces) ? args.surfaces : [];
  const surfaces = rawSurfaces
    .map((s) => String(s).trim().toLowerCase() as BuildSurface)
    .filter((s): s is BuildSurface => VALID_SURFACES.has(s));

  const normalizedSurfaces: BuildSurface[] =
    surfaces.length > 0 ? Array.from(new Set(surfaces)) : ['web-saas'];

  const rawStage = typeof args.stage === 'string' ? args.stage.trim().toLowerCase() : '';
  const stage: ProjectStage = VALID_STAGES.has(rawStage as ProjectStage)
    ? (rawStage as ProjectStage)
    : 'idea-mvp';

  const baseRec = recommendEngagementScope(normalizedSurfaces, stage);
  const customSummary =
    typeof args.customSummary === 'string' && args.customSummary.trim().length >= 20
      ? sanitizeFounderAliasText(args.customSummary.trim().slice(0, 800))
      : baseRec.prefillGoalsText;

  const companyOrProject =
    typeof args.companyOrProject === 'string' && args.companyOrProject.trim().length > 0
      ? sanitizeFounderAliasText(args.companyOrProject.trim().slice(0, 100))
      : undefined;

  return {
    type: 'scope_recommendation',
    title: `${baseRec.trackTitle} Scope`,
    surfaces: normalizedSurfaces,
    stage,
    companyOrProject,
    recommendation: {
      ...baseRec,
      prefillGoalsText: customSummary,
    },
  };
}

export function buildVentureSpotlightAction(
  ventureIds: unknown,
  comparisonSummary?: unknown
): Extract<AssistantToolAction, { type: 'venture_spotlight' }> | null {
  const rawIds = Array.isArray(ventureIds) ? ventureIds : [];
  const matched: SaaSVenture[] = [];
  const seen = new Set<string>();

  for (const rawId of rawIds) {
    const normalized = String(rawId).trim().toLowerCase();
    const found = SAAS_VENTURES.find(
      (v) => v.id === normalized || v.name.toLowerCase() === normalized
    );
    if (found && !seen.has(found.id)) {
      seen.add(found.id);
      matched.push(found);
    }
    if (matched.length >= 4) break;
  }

  if (matched.length === 0) {
    return null;
  }

  const summary =
    typeof comparisonSummary === 'string' && comparisonSummary.trim().length > 0
      ? sanitizeFounderAliasText(comparisonSummary.trim().slice(0, 320))
      : `Live Hindara Labs software engineered by our team.`;

  return {
    type: 'venture_spotlight',
    comparisonSummary: summary,
    ventures: matched.map((v) => ({
      id: v.id,
      name: v.name,
      tagline: v.tagline,
      url: v.url,
      categoryLabel: v.categoryLabel,
      platforms: v.platforms,
      imagePath: v.imagePath,
    })),
  };
}

export function buildHireBriefDraftAction(args: {
  clientName?: unknown;
  clientEmail?: unknown;
  companyOrProject?: unknown;
  trackId?: unknown;
  timeline?: unknown;
  budgetRange?: unknown;
  projectGoals?: unknown;
}): Extract<AssistantToolAction, { type: 'hire_brief_draft' }> {
  const clientName =
    typeof args.clientName === 'string' ? args.clientName.trim().slice(0, 100) : '';
  const clientEmail =
    typeof args.clientEmail === 'string' ? args.clientEmail.trim().slice(0, 120) : '';
  const companyOrProject =
    typeof args.companyOrProject === 'string'
      ? sanitizeFounderAliasText(args.companyOrProject.trim().slice(0, 120))
      : '';

  const rawTrack = typeof args.trackId === 'string' ? args.trackId.trim() : '';
  const trackId: EngagementTrack['id'] = VALID_TRACK_IDS.has(rawTrack as EngagementTrack['id'])
    ? (rawTrack as EngagementTrack['id'])
    : 'mvp-build';

  const rawTimeline = typeof args.timeline === 'string' ? args.timeline.trim() : '';
  const timeline: HireBriefInput['timeline'] = VALID_TIMELINES.has(
    rawTimeline as HireBriefInput['timeline']
  )
    ? (rawTimeline as HireBriefInput['timeline'])
    : 'next-month';

  const rawBudget = typeof args.budgetRange === 'string' ? args.budgetRange.trim() : '';
  const budgetRange: HireBriefInput['budgetRange'] = VALID_BUDGETS.has(
    rawBudget as HireBriefInput['budgetRange']
  )
    ? (rawBudget as HireBriefInput['budgetRange'])
    : '5k-15k';

  const projectGoals =
    typeof args.projectGoals === 'string'
      ? sanitizeFounderAliasText(args.projectGoals.trim().slice(0, 1200))
      : '';

  const candidate: HireBriefInput = {
    clientName,
    clientEmail,
    companyOrProject,
    trackId,
    timeline,
    budgetRange,
    projectGoals,
  };

  const validation = validateHireBrief(candidate);
  const track = ENGAGEMENT_TRACKS.find((t) => t.id === trackId) ?? ENGAGEMENT_TRACKS[0];

  const draft: Partial<HireBriefInput> = {
    trackId,
    timeline,
    budgetRange,
    ...(clientName ? { clientName } : {}),
    ...(clientEmail ? { clientEmail } : {}),
    ...(companyOrProject ? { companyOrProject } : {}),
    ...(projectGoals ? { projectGoals } : {}),
  };

  return {
    type: 'hire_brief_draft',
    draft,
    readyToSend: validation.valid,
    summaryNote: validation.valid
      ? `Complete ${track.title} brief ready to submit straight to ${FOUNDER_PROFILE.email}.`
      : `Prepared ${track.title} draft — apply to the Hire Brief form to add your remaining contact details.`,
  };
}

export function buildClientCaseFocusAction(
  projectId: unknown
): Extract<AssistantToolAction, { type: 'client_case_focus' }> {
  const normalized = typeof projectId === 'string' ? projectId.trim().toLowerCase() : '';
  const matched =
    CLIENT_PROJECTS.find(
      (p) => p.id === normalized || p.slug === normalized || p.clientName.toLowerCase().includes(normalized)
    ) ?? CLIENT_PROJECTS[0];

  return {
    type: 'client_case_focus',
    project: matched,
  };
}

export function sanitizeSpeechText(rawText: string, maxChars = 650): string {
  const clean = sanitizeFounderAliasText(rawText)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^\s*[*-]\s+/gm, '')
    .replace(/https?:\/\/(?:www\.)?([^/\s)]+)[^\s)]*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars);
  const lastPeriod = Math.max(
    slice.lastIndexOf('.'),
    slice.lastIndexOf('۔'),
    slice.lastIndexOf('।'),
    slice.lastIndexOf('。')
  );
  if (lastPeriod > maxChars * 0.55) {
    return slice.slice(0, lastPeriod + 1);
  }
  return `${slice.trim()}...`;
}

export type AssistantLanguageCode =
  | 'auto'
  | 'en'
  | 'ur'
  | 'ar'
  | 'es'
  | 'fr'
  | 'de'
  | 'hi'
  | 'zh';

export interface AssistantLanguageOption {
  code: AssistantLanguageCode;
  nativeLabel: string;
  englishName: string;
  isRtl: boolean;
  welcomeMessage: string;
  inputPlaceholder: string;
}

export const ASSISTANT_LANGUAGES: AssistantLanguageOption[] = [
  {
    code: 'auto',
    nativeLabel: 'Auto-Detect (Any Language)',
    englishName: 'Auto-Detect',
    isRtl: false,
    welcomeMessage: `Welcome to Hindara Labs. Ask our team about custom AI agents, conversational chatbots, SaaS platforms, iOS & Android apps, UI/UX design, API integrations, or draft a project brief.`,
    inputPlaceholder: 'Ask in any language (English, Español, Français, Deutsch...)',
  },
  {
    code: 'en',
    nativeLabel: 'English',
    englishName: 'English',
    isRtl: false,
    welcomeMessage: `Welcome to Hindara Labs. Ask about AI agents, chatbots, custom web & SaaS engineering, mobile apps (iOS & Android), UI/UX design, or draft a project brief for our team.`,
    inputPlaceholder: 'Ask about AI agents, mobile apps, SaaS, APIs, or hiring our team...',
  },
  {
    code: 'ur',
    nativeLabel: 'اردو (Urdu)',
    englishName: 'Urdu',
    isRtl: true,
    welcomeMessage: `ہندارا لیبز (Hindara Labs) میں خوش آمدید۔ آپ ہماری ٹیم سے AI ایجنٹس، چیٹ بوٹس، موبائل ایپس، کسٹم سافٹ ویئر، یا نیا پروجیکٹ بریف تیار کرنے کے بارے میں اردو میں بات کر سکتے ہیں۔`,
    inputPlaceholder: 'اردو میں اپنا سوال یا پروجیکٹ کی تفصیل لکھیں...',
  },
  {
    code: 'ar',
    nativeLabel: 'العربية (Arabic)',
    englishName: 'Arabic',
    isRtl: true,
    welcomeMessage: `مرحبًا بكم في Hindara Labs. اسأل فريقنا باللغة العربية عن وكلاء الذكاء الاصطناعي وتطبيقات الجوال ومنصات SaaS، أو قم بإعداد ملخص مشروعك الآن.`,
    inputPlaceholder: 'اكتب سؤالك أو تفاصيل مشروعك بالعربية...',
  },
  {
    code: 'es',
    nativeLabel: 'Español',
    englishName: 'Spanish',
    isRtl: false,
    welcomeMessage: `Bienvenido a Hindara Labs. Pregunta a nuestro equipo en español sobre agentes de IA, chatbots, desarrollo web y SaaS, apps móviles iOS y Android o prepara un brief para tu proyecto.`,
    inputPlaceholder: 'Escribe tu consulta en español...',
  },
  {
    code: 'fr',
    nativeLabel: 'Français',
    englishName: 'French',
    isRtl: false,
    welcomeMessage: `Bienvenue chez Hindara Labs. Posez vos questions en français à notre équipe sur l'IA, les agents autonomes, les applications mobiles, le SaaS ou préparez un cahier des charges.`,
    inputPlaceholder: 'Posez votre question en français...',
  },
  {
    code: 'de',
    nativeLabel: 'Deutsch',
    englishName: 'German',
    isRtl: false,
    welcomeMessage: `Willkommen bei Hindara Labs. Fragen Sie unser Team auf Deutsch nach KI-Agenten, Chatbots, individueller Web-, Mobile- und SaaS-Entwicklung oder erstellen Sie direkt ein Projekt-Briefing.`,
    inputPlaceholder: 'Stellen Sie Ihre Frage auf Deutsch...',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी (Hindi)',
    englishName: 'Hindi',
    isRtl: false,
    welcomeMessage: `Hindara Labs में आपका स्वागत है। हमारी टीम से AI एजेंट्स, कस्टम वेब, मोबाइल ऐप्स, SaaS और API इंटीग्रेशन या नए प्रोजेक्ट ब्रीफ के बारे में हिन्दी में पूछें।`,
    inputPlaceholder: 'हिन्दी में अपना प्रश्न या प्रोजेक्ट विवरण लिखें...',
  },
  {
    code: 'zh',
    nativeLabel: '中文 (Chinese)',
    englishName: 'Chinese',
    isRtl: false,
    welcomeMessage: `欢迎来到 Hindara Labs。您可以用中文向我们的团队咨询企业 AI 智能体、SaaS 平台研发、iOS/Android 移动应用或系统 API 集成合作需求。`,
    inputPlaceholder: '请用中文输入您的项目需求或问题...',
  },
];

const STARTER_PROMPTS_BY_LANG_AND_MODE: Partial<
  Record<AssistantLanguageCode, Record<AssistantMode, string[]>>
> = {
  ur: {
    advisor: [
      'Hindara Labs کی ٹیم AI ایجنٹس، ویب اور موبائل ایپس کن ٹیکنالوجیز میں بناتی ہے؟',
      'Webflow، Wix یا Shopify اسٹور پر TidyAgent کیسے کام کرتا ہے؟',
      'نئے سافٹ ویئر یا AI پروجیکٹ کے لیے Hindara Labs کی ٹیم کو کیسے ہائر کریں؟',
    ],
    architect: [
      'اگلے ماہ لانچ کے لیے AI ایجنٹ اور موبائل ایپ کا اسکوپ بتائیں',
      'کسٹم B2B SaaS پلیٹ فارم اور Python/Node.js بیک اینڈ کا تخمینہ لگائیں',
      'StockSentry اور AfterSale OS کا موازنہ کریں',
    ],
    'brief-builder': [
      'نئے ویب یا موبائل پروجیکٹ کے لیے ہائرنگ بریف تیار کریں',
      'کسٹم Shopify اور موبائل انٹیگریشن کے لیے بریف بنائیں',
      'ڈیڈیکیٹڈ انجینئرنگ ٹیم کے لیے پروجیکٹ بریف تیار کریں',
    ],
  },
  ar: {
    advisor: [
      'ما هي التقنيات التي يستخدمها فريق Hindara Labs في تطوير الذكاء الاصطناعي والويب والجوال؟',
      'كيف يعمل TidyAgent على مواقع Webflow و Wix و Shopify؟',
      'كيف يمكنني التعاقد مع فريق Hindara Labs لتطوير منصة رقمية؟',
    ],
    architect: [
      'قدّر نطاق بناء بوابة ضمان Shopify مع تطبيق جوال متكامل',
      'قارن بين بنية StockSentry و AfterSale OS',
      'صمم خطة تقنية لمنصة SaaS متعددة المستخدمين مع أتمتة الذكاء الاصطناعي',
    ],
    'brief-builder': [
      'جهز ملخص مشروع لإطلاق منصة ويب أو تطبيق جوال خلال شهر',
      'أعد مسودة مشروع لتكامل Shopify وتطبيق جوال',
      'جهز طلب التعاقد مع فريق تطوير متكامل لمشروعنا',
    ],
  },
  es: {
    advisor: [
      '¿Qué servicios de IA, apps móviles iOS/Android y desarrollo SaaS ofrece Hindara Labs?',
      '¿Cómo funciona TidyAgent en tiendas Webflow, Wix y Shopify?',
      '¿Cómo puedo contratar al equipo de Hindara Labs para un nuevo producto?',
    ],
    architect: [
      'Calcula el alcance de un portal SaaS con app móvil iOS y Android',
      'Compara la arquitectura de StockSentry frente a AfterSale OS',
      'Estima una plataforma web con agentes de IA y automatización',
    ],
    'brief-builder': [
      'Prepara un Hire Brief para lanzar un producto digital el próximo mes',
      'Redacta un brief para plataforma e-commerce y app móvil ($5k–$15k)',
      'Configura una consulta para un equipo de ingeniería dedicado',
    ],
  },
  fr: {
    advisor: [
      'Quelles technologies IA, web, mobiles et API maîtrise Hindara Labs ?',
      'Comment TidyAgent fonctionne sur Webflow, Wix et Shopify ?',
      'Comment collaborer avec l’équipe Hindara Labs pour un projet digital ?',
    ],
    architect: [
      'Estimez une plateforme SaaS avec application mobile iOS & Android',
      'Comparez StockSentry et AfterSale OS',
    ],
    'brief-builder': [
      'Préparez un brief pour lancer notre produit web ou mobile le mois prochain',
      'Rédigez un brief pour une équipe d’ingénierie dédiée',
    ],
  },
  de: {
    advisor: [
      'Welche KI-, Web-, Mobile- und SaaS-Stacks entwickelt das Hindara Labs Team?',
      'Wie funktioniert TidyAgent für Webflow-, Wix- & Shopify-Stores?',
      'Wie kann ich das Hindara Labs Team für ein Softwareprojekt beauftragen?',
    ],
    architect: [
      'Umfang für eine SaaS-Plattform mit iOS/Android-App schätzen',
      'Vergleiche StockSentry und AfterSale OS',
    ],
    'brief-builder': [
      'Erstelle ein Projekt-Briefing für einen Produkt-Launch nächsten Monat',
      'Anfrage für ein dediziertes Entwicklerteam vorbereiten',
    ],
  },
  hi: {
    advisor: [
      'Hindara Labs की टीम AI एजेंट्स, वेब, मोबाइल और SaaS डेवलपमेंट में किन टेक स्टैक पर काम करती है?',
      'Webflow, Wix और Shopify स्टोर के लिए TidyAgent चैटबॉट कैसे काम करता है?',
      'नए सॉफ्टवेयर प्रोजेक्ट के लिए Hindara Labs टीम को कैसे हायर करें?',
    ],
    architect: [
      'Shopify वारंटी पोर्टल और मोबाइल ऐप का स्कोप अनुमान बताएं',
      'StockSentry और AfterSale OS की तुलना करें',
    ],
    'brief-builder': [
      'अगले महीने लॉन्च के लिए नए डिजिटल प्रोडक्ट का Hire Brief तैयार करें',
      'कस्टम वेब और ई-कॉमर्स प्रोजेक्ट के लिए ब्रीफ बनाएं',
    ],
  },
  zh: {
    advisor: [
      'Hindara Labs 团队支持哪些 AI 智能体、Web、移动端与 SaaS 技术栈？',
      'TidyAgent 如何嵌入 Webflow、Wix 和 Shopify 商店网站？',
      '如何聘请 Hindara Labs 团队开发定制软件或 AI 平台？',
    ],
    architect: [
      '评估一个企业 AI 门户与 iOS/Android 移动端的开发范围',
      '对比 StockSentry 与 AfterSale OS 的架构设计',
    ],
    'brief-builder': [
      '起草一份下个月上线的 0→1 产品开发合作需求书',
      '准备一份专属工程团队的长期合作简报',
    ],
  },
};

const ENGLISH_STARTER_PROMPTS: Record<AssistantMode, string[]> = {
  advisor: [
    'What AI, SaaS, mobile, and API development services does Hindara Labs deliver?',
    'How does TidyAgent AI chatbot work on Webflow, Wix & Shopify?',
    'Show featured client portfolio case studies & live SaaS products',
    'How can we partner with the Hindara Labs team for a new product build?',
  ],
  architect: [
    'Scope an autonomous AI agent platform paired with an iOS & Android mobile app',
    'Recommend an architecture for a custom RAG assistant with CRM & ERP integrations',
    'Estimate a 0→1 multi-tenant SaaS or marketplace product launch',
    'Compare StockSentry vs AfterSale OS architecture',
  ],
  'brief-builder': [
    'Prepare a Project Brief for a 0→1 AI or SaaS product launching next month',
    'Draft a mobile app & API integration brief ($5k–$15k)',
    'Set up an inquiry for a dedicated engineering squad retainer',
    'I want to send a project brief to the Hindara Labs team now',
  ],
};

export function resolveAssistantLanguage(rawCode: unknown): AssistantLanguageOption {
  const normalized = typeof rawCode === 'string' ? rawCode.trim().toLowerCase() : 'auto';
  return (
    ASSISTANT_LANGUAGES.find((lang) => lang.code === normalized) ?? ASSISTANT_LANGUAGES[0]
  );
}

export function isRtlText(text: string): boolean {
  return /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/.test(text);
}

export function getLocalizedStarterPrompts(
  language: AssistantLanguageCode,
  mode: AssistantMode
): string[] {
  if (language === 'auto') {
    return ENGLISH_STARTER_PROMPTS[mode];
  }
  return (
    STARTER_PROMPTS_BY_LANG_AND_MODE[language]?.[mode] ?? ENGLISH_STARTER_PROMPTS[mode]
  );
}
