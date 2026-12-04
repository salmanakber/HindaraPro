import express from 'express';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import {
  FunctionCallingConfigMode,
  type FunctionDeclaration,
  GoogleGenAI,
  ThinkingLevel,
  Type,
} from '@google/genai';
import {
  CLIENT_PROJECTS,
  CONCEPT_SHOWCASES,
  ENGAGEMENT_TRACKS,
  FOUNDER_PROFILE,
  SAAS_VENTURES,
  SERVICE_CAPABILITIES,
} from './src/data/portfolio.ts';
import { BLOG_POSTS } from './src/data/blog.ts';
import {
  applyRouteSeoToHtml,
  getCanonicalPathRedirect,
  isKnownStudioRoute,
} from './src/data/seoRoutes.ts';
import {
  type AssistantLanguageCode,
  type AssistantMode,
  type AssistantToolAction,
  buildClientCaseFocusAction,
  buildHireBriefDraftAction,
  buildHireScopeSummary,
  buildScopeRecommendationAction,
  buildVentureSpotlightAction,
  resolveAssistantLanguage,
  sanitizeSpeechText,
  validateHireBrief,
  type HireBriefInput,
} from './src/utils/portfolioLogic.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const RECIPIENT_EMAIL = process.env.HIRE_TO_EMAIL || 'hindarapro@gmail.com';
const DATA_DIR = path.resolve(process.cwd(), '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'hire-inquiries.json');

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildHtmlEmail(
  summary: ReturnType<typeof buildHireScopeSummary>,
  goals: string
): string {
  const deliverablesList = summary.deliverables
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #15102b; max-width: 640px; margin: 0 auto; padding: 24px;">
      <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #5b21b6; font-weight: 700;">
        Hindara Labs · New Hire Inquiry (${escapeHtml(summary.briefId)})
      </p>
      <h1 style="font-size: 22px; margin: 8px 0 16px;">${escapeHtml(summary.trackTitle)}</h1>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
        <tr><td style="padding: 6px 0; color: #5e567a;">Client</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(summary.clientName)} (${escapeHtml(summary.clientEmail)})</td></tr>
        <tr><td style="padding: 6px 0; color: #5e567a;">Company / Venture</td><td style="padding: 6px 0;">${escapeHtml(summary.companyOrProject)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5e567a;">Cadence</td><td style="padding: 6px 0;">${escapeHtml(summary.cadence)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5e567a;">Timeline</td><td style="padding: 6px 0;">${escapeHtml(summary.timelineLabel)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5e567a;">Budget</td><td style="padding: 6px 0;">${escapeHtml(summary.budgetLabel)}</td></tr>
      </table>
      <div style="background: #f6f3ff; border: 1px solid #e3dcf5; border-radius: 12px; padding: 16px; margin-bottom: 18px;">
        <p style="margin: 0 0 8px; font-weight: 700; font-size: 13px;">Scope &amp; Objectives</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.55;">${escapeHtml(goals)}</p>
      </div>
      <p style="font-size: 13px; font-weight: 700; margin-bottom: 6px;">Included Deliverables:</p>
      <ul style="font-size: 13px; color: #3b3454; padding-left: 18px;">${deliverablesList}</ul>
    </div>
  `;
}

function recordInquiry(record: Record<string, unknown>) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing: unknown[] = fs.existsSync(INQUIRIES_FILE)
      ? JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'))
      : [];
    existing.push(record);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist inquiry locally:', err);
  }
}

async function sendHireEmail(
  summary: ReturnType<typeof buildHireScopeSummary>,
  goals: string
): Promise<{ emailed: boolean; deliveryMethod: 'resend' | 'smtp' | 'saved'; note?: string }> {
  const subject = `[Hire Inquiry ${summary.briefId}] ${summary.trackTitle} — ${summary.companyOrProject}`;
  const html = buildHtmlEmail(summary, goals);

  // 1. Resend HTTP API if configured
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromAddress =
      process.env.EMAIL_FROM?.trim() || 'Hindara Labs <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: summary.clientEmail,
        subject,
        text: summary.formattedBriefText,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Resend delivery error: ${detail}`);
    }
    return { emailed: true, deliveryMethod: 'resend' };
  }

  // 2. Nodemailer SMTP if credentials configured
  const smtpUser = (process.env.SMTP_USER || process.env.GMAIL_USER)?.trim();
  const smtpPass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD)?.trim();
  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === 'true'
        : smtpPort === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM?.trim() || `"Hindara Labs Brief" <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: summary.clientEmail,
      subject,
      text: summary.formattedBriefText,
      html,
    });
    return { emailed: true, deliveryMethod: 'smtp' };
  }

  return {
    emailed: false,
    deliveryMethod: 'saved',
    note: 'SMTP/Resend credentials are not set in this environment; brief saved with direct email fallback.',
  };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  app.use((req, res, next) => {
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const hostOnly = rawHost.split(':')[0];
    const forwardedProto = (req.get('x-forwarded-proto') || req.protocol || '')
      .split(',')[0]
      .trim()
      .toLowerCase();

    if (
      hostOnly === 'www.hindaralabs.com' ||
      (IS_PROD && hostOnly === 'hindaralabs.com' && forwardedProto === 'http')
    ) {
      res.redirect(301, `https://hindaralabs.com${req.originalUrl}`);
      return;
    }

    if (req.path.startsWith('/api/')) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      if (
        !req.path.startsWith('/api/') &&
        !req.path.startsWith('/@') &&
        !req.path.startsWith('/src/')
      ) {
        const canonicalTarget = getCanonicalPathRedirect(req.path);
        if (canonicalTarget) {
          const queryIdx = req.originalUrl.indexOf('?');
          const querySuffix = queryIdx >= 0 ? req.originalUrl.slice(queryIdx) : '';
          res.redirect(301, `${canonicalTarget}${querySuffix}`);
          return;
        }
      }
    }

    next();
  });

  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.resolve(process.cwd(), 'public', 'robots.txt');
    if (!fs.existsSync(robotsPath)) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    res
      .status(200)
      .set({
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      })
      .send(fs.readFileSync(robotsPath, 'utf-8'));
  });

  app.get('/sitemap.xml', (_req, res) => {
    const sitemapPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
    if (!fs.existsSync(sitemapPath)) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    res
      .status(200)
      .set({
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      })
      .send(fs.readFileSync(sitemapPath, 'utf-8'));
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/hire-inquiry', async (req, res) => {
    const input = req.body as HireBriefInput;
    const validation = validateHireBrief(input);
    if (!validation.valid) {
      res.status(400).json({ ok: false, errors: validation.errors });
      return;
    }

    const summary = buildHireScopeSummary(input);
    const cleanGoals = input.projectGoals.trim();

    let delivery: { emailed: boolean; deliveryMethod: 'resend' | 'smtp' | 'saved'; note?: string };
    try {
      delivery = await sendHireEmail(summary, cleanGoals);
    } catch (err) {
      console.error('Email dispatch failed:', err);
      delivery = {
        emailed: false,
        deliveryMethod: 'saved',
        note: 'Direct mail relay failed; inquiry recorded locally.',
      };
    }

    recordInquiry({
      briefId: summary.briefId,
      createdAt: new Date().toISOString(),
      emailed: delivery.emailed,
      deliveryMethod: delivery.deliveryMethod,
      clientName: summary.clientName,
      clientEmail: summary.clientEmail,
      companyOrProject: summary.companyOrProject,
      trackTitle: summary.trackTitle,
      timelineLabel: summary.timelineLabel,
      budgetLabel: summary.budgetLabel,
      projectGoals: cleanGoals,
    });

    res.status(201).json({
      ok: true,
      emailed: delivery.emailed,
      deliveryMethod: delivery.deliveryMethod,
      recipientEmail: RECIPIENT_EMAIL,
      note: delivery.note,
      summary,
    });
  });

  const STUDIO_TOOLS: FunctionDeclaration[] = [
    {
      name: 'recommendArchitectureScope',
      description:
        'Generate an interactive project architecture & engagement scope card with recommended track, timeline, budget range, and technical summary when the user asks to scope, estimate, build, or price a new SaaS, mobile, Shopify, or AI project.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          surfaces: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description:
              'Required surfaces from: web-saas, mobile-app, shopify-app, ai-agent.',
          },
          stage: {
            type: Type.STRING,
            description:
              'Project stage from: idea-mvp, integrations, scale-existing.',
          },
          companyOrProject: {
            type: Type.STRING,
            description: 'Optional company or product name mentioned by the visitor.',
          },
          customSummary: {
            type: Type.STRING,
            description:
              'Concise 1-2 sentence tailored scope summary ready to prefill into the Hire Brief form.',
          },
        },
        required: ['surfaces', 'stage'],
      },
    },
    {
      name: 'spotlightSaasVentures',
      description:
        'Display interactive showcase cards for specific Hindara Labs owned SaaS products (tidyflow, tidyagent, tidysync, stocksentry, aftersale, slotwise) when comparing products or recommending a fit.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          ventureIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description:
              'Product IDs from: tidyflow, tidyagent, tidysync, stocksentry, aftersale, slotwise.',
          },
          comparisonSummary: {
            type: Type.STRING,
            description: 'Concise 1-sentence reason why these Hindara Labs products fit.',
          },
        },
        required: ['ventureIds', 'comparisonSummary'],
      },
    },
    {
      name: 'prepareHireBrief',
      description:
        'Prepare an interactive Hire Brief card that lets the visitor prefill the Hire Me form or submit directly to Suleman Khan at hindarapro@gmail.com when the visitor wants to start a project inquiry or provides project details/email.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          clientName: { type: Type.STRING },
          clientEmail: { type: Type.STRING },
          companyOrProject: { type: Type.STRING },
          trackId: {
            type: Type.STRING,
            description: 'One of: mvp-build, fractional-cto, mobile-shopify.',
          },
          timeline: {
            type: Type.STRING,
            description: 'One of: immediate, next-month, flexible.',
          },
          budgetRange: {
            type: Type.STRING,
            description: 'One of: under-5k, 5k-15k, 15k-plus, retainer.',
          },
          projectGoals: {
            type: Type.STRING,
            description: 'Clear summary of what the visitor wants built (at least 25 characters).',
          },
        },
        required: ['trackId', 'projectGoals'],
      },
    },
    {
      name: 'spotlightClientCaseStudy',
      description:
        'Display an interactive card highlighting one of Hindara Labs featured client case studies (velora-botanicals, healwell-telehealth, freightgrid-dispatch, treasuryflow-billing) with metrics and a button to inspect the architecture.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          projectId: {
            type: Type.STRING,
            description:
              'One of: velora-botanicals, healwell-telehealth, freightgrid-dispatch, treasuryflow-billing.',
          },
        },
        required: ['projectId'],
      },
    },
  ];

  function executeStudioTool(
    name: string,
    args: Record<string, unknown> = {}
  ): AssistantToolAction | null {
    switch (name) {
      case 'recommendArchitectureScope':
        return buildScopeRecommendationAction(args);
      case 'spotlightSaasVentures':
        return buildVentureSpotlightAction(args.ventureIds, args.comparisonSummary);
      case 'prepareHireBrief':
        return buildHireBriefDraftAction(args);
      case 'spotlightClientCaseStudy':
        return buildClientCaseFocusAction(args.projectId);
      default:
        return null;
    }
  }

  app.post('/api/chat', async (req, res) => {
    const body = req.body as {
      messages?: Array<{ role?: string; content?: string }>;
      contextVentureId?: string;
      mode?: AssistantMode;
      language?: AssistantLanguageCode;
    };

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const validMessages = rawMessages
      .filter(
        (m): m is { role: 'user' | 'assistant'; content: string } =>
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-12);

    if (validMessages.length === 0) {
      res.status(400).json({ ok: false, error: 'Please enter a message to ask the assistant.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        ok: false,
        error:
          'Studio AI Assistant requires GEMINI_API_KEY to be configured in Settings > Secrets. Meanwhile, you can use the Hire Brief form or email hindarapro@gmail.com directly.',
      });
      return;
    }

    const mode: AssistantMode =
      body?.mode === 'architect' || body?.mode === 'brief-builder' ? body.mode : 'advisor';
    const selectedLang = resolveAssistantLanguage(body?.language);

    const ventureContext = SAAS_VENTURES.map(
      (v) =>
        `- [id=${v.id}] ${v.name} (${v.url}${v.secondaryUrl ? `, ${v.secondaryUrl.label}: ${v.secondaryUrl.href}` : ''}): ${v.tagline}. Platforms: ${v.platforms}. Audience: ${v.audience}. Key capabilities: ${v.capabilities.slice(0, 4).join('; ')}.`
    ).join('\n');

    const trackContext = ENGAGEMENT_TRACKS.map(
      (t) => `- [trackId=${t.id}] ${t.title} (${t.cadence}, ideal for ${t.idealFor}): ${t.description}`
    ).join('\n');

    const capabilityContext = SERVICE_CAPABILITIES.map(
      (c) => `- ${c.title} [${c.stack}]: ${c.description}`
    ).join('\n');

    const caseStudyContext = CLIENT_PROJECTS.map(
      (proj) =>
        `- [projectId=${proj.id}] ${proj.clientName} (${proj.industry}): ${proj.title}. Outcome: ${proj.outcomeMetric} (${proj.outcomeDetail})`
    ).join('\n');

    const conceptContext = CONCEPT_SHOWCASES.map(
      (c) =>
        `- [CONCEPT DEMO ONLY: ${c.id}] ${c.name}: ${c.tagline} (${c.platforms}). ${c.summary}`
    ).join('\n');

    const focusedVenture = body?.contextVentureId
      ? SAAS_VENTURES.find((v) => v.id === body.contextVentureId)
      : undefined;

    const blogContext = BLOG_POSTS.map(
      (b) => `- https://hindaralabs.com/blog/${b.slug} — ${b.title} (${b.categoryLabel})`
    ).join('\n');

    const modeGuidance =
      mode === 'architect'
        ? 'Active Mode: ARCHITECT — Focus on choosing the right architecture across full-stack web apps (React, Next.js, Vue, Node.js, Python, PHP/Laravel, Go, PostgreSQL), mobile apps (Swift, Kotlin, React Native, Flutter), Shopify Plus/WooCommerce/Webflow/Wix storefronts, cloud DevOps, and AI workflows. Proactively call recommendArchitectureScope or spotlightSaasVentures when the visitor describes a build.'
        : mode === 'brief-builder'
          ? 'Active Mode: BRIEF BUILDER — Help convert the visitor request into a clean Project Brief for the Hindara Labs team. Proactively call prepareHireBrief (or recommendArchitectureScope) with structured track, timeline, budgetRange, and projectGoals so they can apply or submit immediately.'
          : 'Active Mode: ADVISOR — Give concise executive answers about Hindara Labs as a full-service digital development agency team (custom web apps, mobile apps, e-commerce, cloud & AI engineering), our featured client case studies, engineering journal articles, and commercial products founded by our studio (such as TidyAgent for Webflow, Wix & Shopify when relevant). Use tools whenever interactive cards (scope estimates, case studies, product spotlights, or brief drafts) add clear value.';

    const languageRule =
      selectedLang.code === 'auto'
        ? 'Language Rule (Auto-Detect): Detect the exact language of the visitor\'s latest message (for example English, Urdu, Arabic, Spanish, French, German, Hindi, Chinese, Portuguese, Turkish, etc.) and write your entire conversational response—and any descriptive tool summary arguments—fluently in that same language. Always keep proper product and brand names (Hindara Labs, Suleman Khan, TidyFlow, TidyAgent, TidySync, StockSentry, AfterSale OS, SlotWise) and exact URLs/email intact.'
        : `Language Rule (Explicit): Write your entire conversational response—and any descriptive summary parameters passed to tools—strictly and fluently in ${selectedLang.englishName} (${selectedLang.nativeLabel}). Always keep proper brand/product names (Hindara Labs, Suleman Khan, TidyFlow, TidyAgent, TidySync, StockSentry, AfterSale OS, SlotWise) and exact URLs/email intact.`;

    const systemInstruction = `You are the Hindara Labs Agency Concierge AI, representing ${FOUNDER_PROFILE.studioName} (a full-service digital software, web, mobile, e-commerce, cloud & AI development agency team) founded by ${FOUNDER_PROFILE.primaryName}.
Rules:
1. Always refer to the founder solely as "${FOUNDER_PROFILE.primaryName}" (even when responding in another language) and speak for the Hindara Labs engineering and design team ("our team", "our engineers"). Never use any other name or alias for the founder.
2. Be concise, crisp, authoritative, and helpful (2–4 sentences or short bullet points). Do NOT use markdown [label](url) link brackets or inline backticks — write clean plain URLs (e.g. https://hindaralabs.com/blog) or hindarapro@gmail.com directly.
3. ${languageRule}
4. ${modeGuidance}
5. Only cite exact URLs listed below (such as https://hindaralabs.com/, https://hindaralabs.com/blog, blog article URLs, or our live product URLs) and the exact email ${FOUNDER_PROFILE.email}. Never invent or guess other domain names or construct https://hindarapro@gmail.com.
6. Invite serious project inquiries to apply the Project Brief on the page (#hire-me) or email ${FOUNDER_PROFILE.email}.
7. Never invent unverified metrics outside the portfolio or case studies below.

Founder: ${FOUNDER_PROFILE.primaryName} (${FOUNDER_PROFILE.role})
Agency: ${FOUNDER_PROFILE.studioName} (${FOUNDER_PROFILE.domain})
Direct Email: ${FOUNDER_PROFILE.email}
LinkedIn: ${FOUNDER_PROFILE.linkedinUrl}
Client Rating: 4.9 out of 5.0 stars across 42 verified client & merchant reviews.

Agency Engineering Capabilities:
${capabilityContext}

Featured Client Case Studies:
${caseStudyContext}

Architectural Concept Showcases (Explicit Capability Demos — NOT Completed Client Work):
${conceptContext}

Agency Journal & Engineering Insights (https://hindaralabs.com/blog):
${blogContext}

In-House Commercial SaaS Products:
${ventureContext}

Hiring & Engagement Tracks:
${trackContext}${
      focusedVenture
        ? `\n\nThe visitor is currently inspecting: ${focusedVenture.name} (${focusedVenture.url}). Prioritize helpful context about ${focusedVenture.name} if relevant.`
        : ''
    }`;

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();
    res.write(': connected\n\n');

    let clientClosed = false;
    const clientAbortController = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) {
        clientClosed = true;
        clientAbortController.abort();
      }
    });

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
          timeout: 22000,
        },
      });

      const contents = validMessages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content.trim().slice(0, 2000) }],
      }));

      const candidateAttempts: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
        { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
        { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
      ];

      let emittedAny = false;
      let lastErr: unknown = null;
      const keepaliveTimer = setInterval(() => {
        if (!clientClosed && !res.writableEnded) {
          res.write(': keepalive\n\n');
        }
      }, 3500);

      try {
        for (const candidate of candidateAttempts) {
          if (clientClosed) break;
          const attemptSignal = AbortSignal.any([
            clientAbortController.signal,
            AbortSignal.timeout(18000),
          ]);

          try {
            const stream = await ai.models.generateContentStream({
              model: candidate.model,
              contents,
              config: {
                systemInstruction,
                tools: [{ functionDeclarations: STUDIO_TOOLS }],
                thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
                abortSignal: attemptSignal,
              },
            });

            let turn1TextEmitted = false;
            const collectedCalls: Array<{
              id?: string;
              name: string;
              args?: Record<string, unknown>;
            }> = [];
            const turn1ModelParts: Array<Record<string, unknown>> = [];

            for await (const chunk of stream) {
              if (clientClosed) break;

              const rawParts = chunk.candidates?.[0]?.content?.parts;
              if (Array.isArray(rawParts)) {
                for (const p of rawParts) {
                  turn1ModelParts.push(p as Record<string, unknown>);
                }
              }

              if (Array.isArray(chunk.functionCalls)) {
                for (const fc of chunk.functionCalls) {
                  if (fc?.name) {
                    collectedCalls.push({
                      id: fc.id,
                      name: fc.name,
                      args: (fc.args as Record<string, unknown> | undefined) ?? {},
                    });
                  }
                }
              }

              const delta = chunk.text;
              if (delta) {
                emittedAny = true;
                turn1TextEmitted = true;
                res.write(`data: ${JSON.stringify({ delta })}\n\n`);
              }
            }

            if (!clientClosed && collectedCalls.length > 0) {
              const toolActions: AssistantToolAction[] = [];
              const functionResponseParts: Array<Record<string, unknown>> = [];

              for (const fc of collectedCalls) {
                const action = executeStudioTool(fc.name, fc.args ?? {});
                if (action) {
                  toolActions.push(action);
                }
                functionResponseParts.push({
                  functionResponse: {
                    ...(fc.id ? { id: fc.id } : {}),
                    name: fc.name,
                    response: { ok: Boolean(action), result: action ?? { note: 'No match' } },
                  },
                });
              }

              if (toolActions.length > 0) {
                emittedAny = true;
                res.write(`data: ${JSON.stringify({ toolActions })}\n\n`);
              }

              if (!turn1TextEmitted && !clientClosed) {
                const filteredModelParts = turn1ModelParts.filter(
                  (p) => Boolean((p as { functionCall?: unknown }).functionCall)
                );
                const safeModelParts =
                  filteredModelParts.length > 0
                    ? filteredModelParts
                    : collectedCalls.map((fc) => ({
                        functionCall: {
                          ...(fc.id ? { id: fc.id } : {}),
                          name: fc.name,
                          args: fc.args ?? {},
                        },
                      }));

                let followUpTextEmitted = false;
                try {
                  const followUpSignal = AbortSignal.any([
                    clientAbortController.signal,
                    AbortSignal.timeout(12000),
                  ]);

                  const followUpStream = await ai.models.generateContentStream({
                    model: candidate.model,
                    contents: [
                      ...contents,
                      { role: 'model', parts: safeModelParts },
                      { role: 'user', parts: functionResponseParts },
                    ],
                    config: {
                      systemInstruction,
                      tools: [{ functionDeclarations: STUDIO_TOOLS }],
                      toolConfig: {
                        functionCallingConfig: {
                          mode: FunctionCallingConfigMode.NONE,
                        },
                      },
                      thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
                      abortSignal: followUpSignal,
                    },
                  });

                  for await (const followChunk of followUpStream) {
                    if (clientClosed) break;
                    const followDelta = followChunk.text;
                    if (followDelta) {
                      emittedAny = true;
                      followUpTextEmitted = true;
                      res.write(`data: ${JSON.stringify({ delta: followDelta })}\n\n`);
                    }
                  }
                } catch (followErr) {
                  console.error(
                    `Studio chat Turn 2 (${candidate.model}) fallback:`,
                    followErr instanceof Error ? followErr.message : String(followErr)
                  );
                }

                if (!followUpTextEmitted && !clientClosed && toolActions.length > 0) {
                  const firstAction = toolActions[0];
                  const fallbackSummary =
                    firstAction.type === 'scope_recommendation'
                      ? `Recommended track: **${firstAction.recommendation.trackTitle}** (${firstAction.recommendation.estimatedWeeks}). You can apply this scope straight into the Hire Brief form below or email ${FOUNDER_PROFILE.email}.`
                      : firstAction.type === 'venture_spotlight'
                        ? firstAction.comparisonSummary
                        : firstAction.type === 'hire_brief_draft'
                          ? firstAction.summaryNote
                          : `Featured case study: **${firstAction.project.clientName}** (${firstAction.project.outcomeMetric}).`;
                  res.write(`data: ${JSON.stringify({ delta: fallbackSummary })}\n\n`);
                }
              }
            }

            if (emittedAny) {
              break;
            }
          } catch (attemptErr) {
            lastErr = attemptErr;
            const errText = attemptErr instanceof Error ? attemptErr.message : String(attemptErr);
            console.error(`Studio chat attempt (${candidate.model}) error:`, errText);
            const isAuthError = /PERMISSION_DENIED|API_KEY_INVALID|403/i.test(errText);
            if (isAuthError || emittedAny || clientClosed) {
              throw attemptErr;
            }
          }
        }
      } finally {
        clearInterval(keepaliveTimer);
      }

      if (clientClosed) {
        res.end();
        return;
      }

      if (!emittedAny) {
        if (lastErr) {
          throw lastErr;
        }
        res.write(
          `data: ${JSON.stringify({ error: 'No response was returned from the assistant. Please try again.' })}\n\n`
        );
      } else {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      }
      res.end();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Studio chat error:', message);
      if (clientClosed) {
        res.end();
        return;
      }
      const isAuth = /PERMISSION_DENIED|API_KEY_INVALID|403/i.test(message);
      const isQuota = /RESOURCE_EXHAUSTED|429/i.test(message);
      const friendlyError = isAuth
        ? 'Gemini API key is invalid or unauthorized. Please verify GEMINI_API_KEY in Settings > Secrets.'
        : isQuota
          ? 'Studio assistant rate limit reached briefly. Please wait a moment or email hindarapro@gmail.com.'
          : `Studio assistant encountered an upstream error (${message.slice(0, 120)}). Please try again or email hindarapro@gmail.com.`;
      res.write(`data: ${JSON.stringify({ error: friendlyError })}\n\n`);
      res.end();
    }
  });

  app.post('/api/chat/tts', async (req, res) => {
    const body = req.body as { text?: string };
    const spokenText =
      typeof body?.text === 'string' ? sanitizeSpeechText(body.text, 650) : '';

    if (spokenText.length < 2) {
      res.status(400).json({ ok: false, error: 'Please provide text for voice synthesis.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        ok: false,
        error: 'Voice playback requires GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
          timeout: 18000,
        },
      });

      const ttsResponse = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [{ text: spokenText }],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Charon' },
            },
          },
          abortSignal: AbortSignal.timeout(15000),
        },
      });

      const audioPart = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const audioBase64 = audioPart?.data;
      if (!audioBase64) {
        res.status(502).json({
          ok: false,
          error: 'Voice audio was not returned for this reply. Please try again.',
        });
        return;
      }

      res.json({
        ok: true,
        audioBase64,
        mimeType: audioPart.mimeType || 'audio/wav',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Studio TTS error:', message);
      const isQuota = /RESOURCE_EXHAUSTED|429/i.test(message);
      res.status(isQuota ? 429 : 500).json({
        ok: false,
        error: isQuota
          ? 'Voice synthesis rate limit reached briefly. Please try again shortly.'
          : 'Unable to synthesize voice audio right now.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      const cleanPath = req.path;
      const hasStaticExt = /\.[a-z0-9]{2,12}$/i.test(cleanPath);
      if (
        req.originalUrl.startsWith('/api/') ||
        req.originalUrl.startsWith('/@') ||
        req.originalUrl.startsWith('/src/') ||
        hasStaticExt
      ) {
        next();
        return;
      }
      try {
        const rawHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        const knownRoute = isKnownStudioRoute(cleanPath);
        const seoHtml = applyRouteSeoToHtml(rawHtml, cleanPath, { notFound: !knownRoute });
        const transformed = await vite.transformIndexHtml(req.originalUrl, seoHtml);
        if (!knownRoute) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.setHeader('Cache-Control', 'no-store');
        }
        res
          .status(knownRoute ? 200 : 404)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .end(transformed);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const prodTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const knownRoute = isKnownStudioRoute(req.path);
      const seoHtml = applyRouteSeoToHtml(prodTemplate, req.path, { notFound: !knownRoute });
      if (!knownRoute) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.setHeader('Cache-Control', 'no-store');
      }
      res
        .status(knownRoute ? 200 : 404)
        .set({ 'Content-Type': 'text/html; charset=utf-8' })
        .end(seoHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hindara Labs server running at http://localhost:${PORT}`);
  });
}

createServer();
