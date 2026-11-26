import {
  CLIENT_PROJECTS,
  ENGAGEMENT_TRACKS,
  FOUNDER_PROFILE,
  SAAS_VENTURES,
  type AgencyTrustCategory,
  type AgencyTrustStandard,
  type ClientCaseStudy,
  type ClientProjectCategory,
  type EngagementTrack,
  type MethodologyPhase,
  type SaaSVenture,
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

const TIMELINE_LABELS: Record<HireBriefInput['timeline'], string> = {
  immediate: 'Immediate Kickoff (This Week)',
  'next-month': 'Within 2–4 Weeks',
  flexible: 'Flexible / Exploratory Planning',
};

const BUDGET_LABELS: Record<HireBriefInput['budgetRange'], string> = {
  'under-5k': '$2,500 – $5,000 (Focused Sprint / Audit)',
  '5k-15k': '$5,000 – $15,000 (MVP / Shopify / Mobile Build)',
  '15k-plus': '$15,000+ (Full-Scale Multi-Tenant SaaS)',
  retainer: 'Monthly Fractional CTO Retainer',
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
  'web-saas': 'Custom Web App / SaaS',
  'mobile-app': 'iOS & Android Mobile App',
  'shopify-app': 'Shopify / E-Commerce System',
  'ai-agent': 'AI Chatbot & Workflow Automation',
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
      architectureFocus: `Dedicated full-stack engineering, performance refactoring, and delivery acceleration for ${surfaceText}.`,
      prefillGoalsText: `Looking for a dedicated Hindara Labs engineering squad on an existing ${surfaceText} product. Key priorities: stabilizing architecture, shipping core roadmap milestones, and improving reliability.`,
    };
  }

  const isPureMobileOrShopify =
    !activeSurfaces.includes('web-saas') &&
    (activeSurfaces.includes('mobile-app') || activeSurfaces.includes('shopify-app'));

  if (isPureMobileOrShopify && activeSurfaces.length <= 2) {
    return {
      trackId: 'mobile-shopify',
      trackTitle: 'Mobile, E-Commerce & AI Build',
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
    trackTitle: '0 → 1 SaaS Product Build',
    estimatedWeeks: multiSurface ? '6–8 Weeks Multi-Surface' : '4–6 Weeks Core Launch',
    suggestedTimeline: 'next-month',
    suggestedBudgetRange: multiSurface ? '15k-plus' : '5k-15k',
    architectureFocus: `Full-lifecycle schema, multi-tenant auth, billing, and production launch covering ${surfaceText}.`,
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
      : `Live Hindara Labs software owned by ${FOUNDER_PROFILE.primaryName}.`;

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
    welcomeMessage: `Welcome to Hindara Labs. Ask our team in any language about custom web, mobile, e-commerce, cloud, or AI software development, inspect featured client case studies, or draft a project brief.`,
    inputPlaceholder: 'Ask in any language (English, Español, Français, Deutsch...)',
  },
  {
    code: 'en',
    nativeLabel: 'English',
    englishName: 'English',
    isRtl: false,
    welcomeMessage: `Welcome to Hindara Labs. Ask about custom web & SaaS engineering, mobile apps (iOS, Android, React Native, Flutter), Shopify Plus & e-commerce builds, AI systems, or draft a project brief for our team.`,
    inputPlaceholder: 'Ask about web, mobile, Shopify, AI services, or hiring our team...',
  },
  {
    code: 'ur',
    nativeLabel: 'اردو (Urdu)',
    englishName: 'Urdu',
    isRtl: true,
    welcomeMessage: `ہندارا لیبز (Hindara Labs) میں خوش آمدید۔ آپ ہماری ٹیم سے ویب، موبائل ایپس، Shopify Plus، کلاؤڈ اور AI سافٹ ویئر ڈویلپمنٹ، کلائنٹ کیس اسٹڈیز، یا نیا پروجیکٹ بریف تیار کرنے کے بارے میں اردو میں بات کر سکتے ہیں۔`,
    inputPlaceholder: 'اردو میں اپنا سوال یا پروجیکٹ کی تفصیل لکھیں...',
  },
  {
    code: 'ar',
    nativeLabel: 'العربية (Arabic)',
    englishName: 'Arabic',
    isRtl: true,
    welcomeMessage: `مرحبًا بكم في Hindara Labs. اسأل فريقنا باللغة العربية عن تطوير مواقع الويب وتطبيقات الجوال ومتاجر Shopify والذكاء الاصطناعي، أو قم بإعداد ملخص مشروعك الآن.`,
    inputPlaceholder: 'اكتب سؤالك أو تفاصيل مشروعك بالعربية...',
  },
  {
    code: 'es',
    nativeLabel: 'Español',
    englishName: 'Spanish',
    isRtl: false,
    welcomeMessage: `Bienvenido a Hindara Labs. Pregunta a nuestro equipo en español sobre desarrollo web, apps móviles, tiendas Shopify y Webflow, soluciones de IA o prepara un brief para tu proyecto.`,
    inputPlaceholder: 'Escribe tu consulta en español...',
  },
  {
    code: 'fr',
    nativeLabel: 'Français',
    englishName: 'French',
    isRtl: false,
    welcomeMessage: `Bienvenue chez Hindara Labs. Posez vos questions en français à notre équipe sur le développement web, mobile, Shopify Plus, l'IA ou préparez un cahier des charges pour votre produit.`,
    inputPlaceholder: 'Posez votre question en français...',
  },
  {
    code: 'de',
    nativeLabel: 'Deutsch',
    englishName: 'German',
    isRtl: false,
    welcomeMessage: `Willkommen bei Hindara Labs. Fragen Sie unser Team auf Deutsch nach individueller Web-, Mobile-, Shopify- und KI-Entwicklung oder erstellen Sie direkt ein Projekt-Briefing.`,
    inputPlaceholder: 'Stellen Sie Ihre Frage auf Deutsch...',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी (Hindi)',
    englishName: 'Hindi',
    isRtl: false,
    welcomeMessage: `Hindara Labs में आपका स्वागत है। हमारी टीम से कस्टम वेब, मोबाइल ऐप्स, Shopify ई-कॉमर्स, क्लाउड और AI सॉफ्टवेयर डेवलपमेंट या नए प्रोजेक्ट ब्रीफ के बारे में हिन्दी में पूछें।`,
    inputPlaceholder: 'हिन्दी में अपना प्रश्न या प्रोजेक्ट विवरण लिखें...',
  },
  {
    code: 'zh',
    nativeLabel: '中文 (Chinese)',
    englishName: 'Chinese',
    isRtl: false,
    welcomeMessage: `欢迎来到 Hindara Labs。您可以用中文向我们的团队咨询定制 Web 与 SaaS 开发、移动端应用、Shopify Plus 电商方案、AI 系统集成或项目合作需求。`,
    inputPlaceholder: '请用中文输入您的项目需求或问题...',
  },
];

const STARTER_PROMPTS_BY_LANG_AND_MODE: Partial<
  Record<AssistantLanguageCode, Record<AssistantMode, string[]>>
> = {
  ur: {
    advisor: [
      'Hindara Labs کی ٹیم کن ٹیکنالوجیز میں ویب اور موبائل ایپس بناتی ہے؟',
      'Webflow، Wix یا Shopify اسٹور پر TidyAgent کیسے کام کرتا ہے؟',
      'نئے سافٹ ویئر یا ای کامرس پروجیکٹ کے لیے Hindara Labs کی ٹیم کو کیسے ہائر کریں؟',
    ],
    architect: [
      'اگلے ماہ لانچ کے لیے Shopify وارنٹی ایپ اور موبائل ایپ کا اسکوپ بتائیں',
      'کستم B2B ویب پلیٹ فارم اور Python/Node.js بیک اینڈ کا تخمینہ لگائیں',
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
      'ما هي التقنيات التي يستخدمها فريق Hindara Labs في تطوير الويب والجوال؟',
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
      '¿Qué tecnologías web, móviles y backend domina el equipo de Hindara Labs?',
      '¿Cómo funciona TidyAgent en tiendas Webflow, Wix y Shopify?',
      '¿Cómo puedo contratar al equipo de Hindara Labs para un nuevo producto?',
    ],
    architect: [
      'Calcula el alcance de un portal Shopify con app móvil iOS y Android',
      'Compara la arquitectura de StockSentry frente a AfterSale OS',
      'Estima una plataforma web con Python, Node.js y automatización IA',
    ],
    'brief-builder': [
      'Prepara un Hire Brief para lanzar un producto digital el próximo mes',
      'Redacta un brief para plataforma e-commerce y app móvil ($5k–$15k)',
      'Configura una consulta para un equipo de ingeniería dedicado',
    ],
  },
  fr: {
    advisor: [
      'Quelles technologies web, mobiles et cloud maîtrise Hindara Labs ?',
      'Comment TidyAgent fonctionne sur Webflow, Wix et Shopify ?',
      'Comment collaborer avec l’équipe Hindara Labs pour un projet digital ?',
    ],
    architect: [
      'Estimez une plateforme Shopify avec application mobile iOS & Android',
      'Comparez StockSentry et AfterSale OS',
    ],
    'brief-builder': [
      'Préparez un brief pour lancer notre produit web ou mobile le mois prochain',
      'Rédigez un brief pour une équipe d’ingénierie dédiée',
    ],
  },
  de: {
    advisor: [
      'Welche Web-, Mobile- und Backend-Stacks entwickelt das Hindara Labs Team?',
      'Wie funktioniert TidyAgent für Webflow-, Wix- & Shopify-Stores?',
      'Wie kann ich das Hindara Labs Team für ein Softwareprojekt beauftragen?',
    ],
    architect: [
      'Umfang für eine Shopify-Plattform mit iOS/Android-App schätzen',
      'Vergleiche StockSentry und AfterSale OS',
    ],
    'brief-builder': [
      'Erstelle ein Projekt-Briefing für einen Produkt-Launch nächsten Monat',
      'Anfrage für ein dediziertes Entwicklerteam vorbereiten',
    ],
  },
  hi: {
    advisor: [
      'Hindara Labs की टीम वेब, मोबाइल और क्लाउड डेवलपमेंट में किन टेक स्टैक पर काम करती है?',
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
      'Hindara Labs 团队支持哪些 Web、移动端与后端开发技术栈？',
      'TidyAgent 如何嵌入 Webflow、Wix 和 Shopify 商店网站？',
      '如何聘请 Hindara Labs 团队开发定制软件或电商平台？',
    ],
    architect: [
      '评估一个 Shopify 售后门户与 iOS/Android 移动端的开发范围',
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
    'What web, mobile, e-commerce, and backend stacks does Hindara Labs build with?',
    'How does TidyAgent AI chatbot work on Webflow, Wix & Shopify?',
    'Show featured client portfolio case studies & results',
    'How can we hire the Hindara Labs team for a new software product?',
  ],
  architect: [
    'Scope a custom Shopify Plus portal paired with an iOS & Android mobile app',
    'Recommend an architecture for a Python / Node.js web platform with AI automation',
    'Estimate a 0→1 multi-tenant SaaS or marketplace product launch',
    'Compare StockSentry vs AfterSale OS architecture',
  ],
  'brief-builder': [
    'Prepare a Project Brief for a 0→1 web or mobile product launching next month',
    'Draft a mobile app & Shopify Plus integration brief ($5k–$15k)',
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
