import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, Sparkles, Star } from 'lucide-react';
import {
  AGENCY_COMPARISON,
  CLIENT_PROJECTS,
  CLIENT_REVIEWS,
  CONCEPT_SHOWCASES,
  ENGAGEMENT_TRACKS,
  ENGINEERING_PRINCIPLES,
  FAQ_ITEMS,
  FOUNDER_PROFILE,
  SAAS_VENTURES,
  SERVICE_CAPABILITIES,
  STUDIO_RATING_SUMMARY,
  type ClientCaseStudy,
  type ConceptShowcase,
  type SaaSVenture,
} from '../data/portfolio';

interface StudioPageProps {
  onNavigate: (path: string, hash?: string) => void;
  onSelectVenture?: (venture: SaaSVenture) => void;
  onSelectConcept?: (concept: ConceptShowcase) => void;
  onInspectProject?: (project: ClientCaseStudy) => void;
}

export function ProjectsArchivePage({
  onNavigate,
  onSelectVenture,
  onSelectConcept,
  onInspectProject,
}: StudioPageProps) {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs Home
        </a>

        <div className="mt-6 max-w-3xl border-b border-[#ECE8F6] pb-8">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#6E46F4] uppercase">
            Hindara Labs · Case Studies, Products &amp; Concepts
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-4xl">
            Client Builds, Live Products &amp; Capability Concepts
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B5572]">
            Explore real enterprise platforms, headless Shopify storefronts, mobile apps, and live
            SaaS software engineered by the {FOUNDER_PROFILE.studioName} team—alongside clearly
            labeled architectural concept demos.
          </p>
        </div>

        {/* Full Client Portfolio Builds */}
        <section aria-labelledby="client-archive-heading" className="mt-12">
          <h2
            id="client-archive-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#16122B]"
          >
            Featured Client Case Studies
          </h2>
          <div className="mt-6 space-y-10">
            {CLIENT_PROJECTS.map((project) => (
              <article
                key={project.id}
                id={project.slug}
                className="scroll-mt-24 grid grid-cols-1 gap-8 rounded-[24px] border border-[#E5E0F3] bg-[#F7F5FC] p-6 lg:grid-cols-12 lg:p-8"
              >
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[18px] border-[2px] border-[#9676FA]/35 bg-[#160D35]">
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="mt-4 rounded-2xl border border-[#E5E0F3] bg-white p-4">
                    <p className="font-mono text-xs font-semibold text-[#6E46F4]">
                      Measured Impact · {project.outcomeMetric}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5B5572]">
                      {project.outcomeDetail}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="font-mono text-xs text-[#5B5572]">
                      <span className="font-semibold text-[#6E46F4]">{project.index}</span>
                      <span className="mx-2 text-[#C8C0E0]">·</span>
                      <span>{project.industry}</span>
                      <span className="mx-2 text-[#C8C0E0]">·</span>
                      <span>Delivered in {project.timeline}</span>
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#16122B]">
                      {project.clientName} — {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#433D5B]">
                      {project.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#16122B]">
                          Business Challenge
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5B5572]">
                          {project.challenge}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#16122B]">
                          System Architecture
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5B5572]">
                          {project.architectureSolution}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[#E5E0F3] pt-4">
                      <p className="font-mono text-xs text-[#5B5572]">
                        Stack: <span className="font-semibold text-[#16122B]">{project.stack.join(' · ')}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {onInspectProject && (
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#6E46F4] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5832DC]"
                      >
                        Open Architecture Brief
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <a
                      href="/#hire-me"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/', '#hire-me');
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DFDAEE] bg-white px-5 py-2 text-xs font-semibold text-[#16122B] hover:border-[#6E46F4] hover:text-[#6E46F4]"
                    >
                      Scope a Similar Build
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Owned SaaS Portfolio Deep Links */}
        <section aria-labelledby="owned-archive-heading" className="mt-16 border-t border-[#ECE8F6] pt-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
              Commercial Products Built In-House
            </p>
            <h2
              id="owned-archive-heading"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16122B]"
            >
              Live SaaS Software Owned by Hindara Labs
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SAAS_VENTURES.map((venture) => (
              <article
                key={venture.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E5E0F3] bg-white p-5 shadow-[0_10px_28px_-16px_rgba(22,18,43,0.08)]"
              >
                <div>
                  <div className="overflow-hidden rounded-2xl border border-[#ECE8F6] bg-[#F7F5FC]">
                    <img
                      src={venture.imagePath}
                      alt={venture.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`aspect-[16/10] w-full ${
                        venture.id === 'tidyflow' || venture.id === 'slotwise'
                          ? 'bg-white object-contain p-2.5'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    {venture.logoPath && (
                      <img
                        src={venture.logoPath}
                        alt={venture.logoAlt ?? `${venture.name} logo`}
                        className="h-9 w-9 shrink-0 rounded-xl border border-[#ECE8F6] bg-white object-contain p-1"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] font-semibold text-[#6E46F4]">
                        {venture.categoryLabel}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#16122B]">
                        {venture.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B5572]">
                    {venture.tagline}
                  </p>
                  {venture.legalInfo && (
                    <div className="mt-3 rounded-xl border border-[#ECE8F6] bg-[#FAF9FE] px-3 py-2 text-[11px] text-[#5B5572]">
                      <p className="font-medium text-[#16122B]">{venture.legalInfo.copyright}</p>
                      {(venture.legalInfo.privacyUrl || venture.legalInfo.termsUrl || venture.legalInfo.contactUrl) && (
                        <div className="mt-1 flex flex-wrap gap-3 font-semibold text-[#6E46F4]">
                          {venture.legalInfo.privacyUrl && (
                            <a
                              href={venture.legalInfo.privacyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              Privacy Policy ↗
                            </a>
                          )}
                          {venture.legalInfo.termsUrl && (
                            <a
                              href={venture.legalInfo.termsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              Terms ↗
                            </a>
                          )}
                          {!venture.legalInfo.privacyUrl && venture.legalInfo.contactUrl && (
                            <a
                              href={venture.legalInfo.contactUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              Support &amp; Legal ↗
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE8F6] pt-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#16122B] hover:text-[#6E46F4] hover:underline"
                    >
                      Visit Live App
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {venture.secondaryUrl && (
                      <a
                        href={venture.secondaryUrl.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B5572] hover:text-[#6E46F4] hover:underline"
                      >
                        {venture.secondaryUrl.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {onSelectVenture && (
                    <button
                      type="button"
                      onClick={() => onSelectVenture(venture)}
                      className="text-xs font-semibold text-[#6E46F4] hover:underline"
                    >
                      Inspect Specs →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Explicit Conceptual Capability Demos */}
        <section aria-labelledby="concept-archive-heading" className="mt-16 border-t border-[#ECE8F6] pt-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Demonstrative Architectural Prototypes
            </p>
            <h2
              id="concept-archive-heading"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16122B]"
            >
              Concept Showcases (Capability Demos)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B5572]">
              Conceptual system designs built by Hindara Labs to demonstrate AI orchestration,
              cross-border mobile UI/UX, and enterprise API integration architecture—presented
              transparently as studio prototypes rather than past client work.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONCEPT_SHOWCASES.map((concept) => (
              <article
                key={concept.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-5"
              >
                <div>
                  <img
                    src={concept.imagePath}
                    alt={concept.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full rounded-2xl border border-[#E5E0F3] object-cover"
                  />
                  <p className="mt-4 font-mono text-[11px] font-semibold text-[#6E46F4]">
                    {concept.statusLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#16122B]">
                    {concept.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#5B5572]">{concept.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#433D5B]">{concept.summary}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E5E0F3] pt-3">
                  <span className="font-mono text-[11px] text-[#5B5572]">{concept.platforms}</span>
                  {onSelectConcept && (
                    <button
                      type="button"
                      onClick={() => onSelectConcept(concept)}
                      className="text-xs font-semibold text-[#6E46F4] hover:underline"
                    >
                      Inspect Concept →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function AboutStudioPage({ onNavigate }: StudioPageProps) {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs Home
        </a>

        <div className="mt-6 grid grid-cols-1 gap-10 border-b border-[#ECE8F6] pb-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#6E46F4] uppercase">
              About Hindara Labs
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-4xl">
              An international AI &amp; software engineering agency led by senior architects.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#433D5B]">
              {FOUNDER_PROFILE.bioLead}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#5B5572]">
              {FOUNDER_PROFILE.bioExtended}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/#hire-me"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#hire-me');
                }}
                className="btn-agency-primary inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                Work With Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${FOUNDER_PROFILE.email}`}
                className="btn-agency-outline inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <Mail className="h-4 w-4 text-[#6E46F4]" aria-hidden="true" />
                {FOUNDER_PROFILE.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-[#E5E0F3] bg-[#F7F5FC] shadow-[0_20px_50px_-18px_rgba(22,18,43,0.14)]">
              <img
                src={FOUNDER_PROFILE.aboutTeamImagePath}
                alt={FOUNDER_PROFILE.aboutTeamImageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[4/3.6] w-full object-cover"
              />
              <div className="border-t border-[#E5E0F3] bg-white px-5 py-4">
                <p className="font-display text-sm font-bold text-[#16122B]">
                  {FOUNDER_PROFILE.studioName} Engineering &amp; Design Team
                </p>
                <p className="text-xs text-[#5B5572]">
                  Founded by {FOUNDER_PROFILE.founderNote.name} ·{' '}
                  {FOUNDER_PROFILE.founderNote.title}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team & Founder Leadership Band */}
        <section className="mt-12 rounded-[24px] border border-[#E5E0F3] bg-[#F7F5FC] p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
            Leadership &amp; Engineering Practice
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#16122B]">
            Multidisciplinary Delivery Under Principal Oversight
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#433D5B]">
            {FOUNDER_PROFILE.founderNote.summary} Together with Hindara Labs&apos; engineers and
            designers, we ship production software across AI systems, web platforms, native and
            cross-platform mobile apps, and complex commerce integrations.
          </p>
        </section>

        {/* Studio Workspace Photo */}
        <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E5E0F3] bg-[#F7F5FC]">
          <img
            src={FOUNDER_PROFILE.supportCollabImagePath}
            alt={FOUNDER_PROFILE.supportCollabImageAlt}
            referrerPolicy="no-referrer"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="border-t border-[#E5E0F3] bg-white px-6 py-5">
            <p className="font-display text-base font-bold text-[#16122B]">
              Multidisciplinary Software, AI &amp; Digital Product Delivery
            </p>
            <p className="mt-1 text-sm text-[#5B5572]">
              Our squads work across AI agents &amp; conversational AI, Python &amp; Node.js APIs,
              native iOS/Android, React Native, Flutter, Shopify Plus, Webflow, Next.js, and UI/UX
              design systems—tailoring every technical decision to your commercial objectives.
            </p>
          </div>
        </div>

        {/* Principles */}
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ENGINEERING_PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-6"
            >
              <p className="font-mono text-xs font-semibold text-[#6E46F4]">{item.number}</p>
              <h2 className="mt-2 font-display text-lg font-bold text-[#16122B]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B5572]">{item.detail}</p>
            </div>
          ))}
        </section>

        {/* Studio Comparison */}
        <section className="mt-12 rounded-[24px] border border-[#E5E0F3] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(22,18,43,0.1)] sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#16122B]">
            Why Businesses Partner Directly With Hindara Labs
          </h2>
          <div className="mt-5 divide-y divide-[#ECE8F6]">
            {AGENCY_COMPARISON.map((row) => (
              <div key={row.dimension} className="grid grid-cols-1 gap-3 py-4 md:grid-cols-12">
                <p className="font-mono text-xs font-semibold text-[#6E46F4] md:col-span-3">
                  {row.dimension}
                </p>
                <p className="text-sm font-semibold text-[#16122B] md:col-span-5">
                  {row.hindaraWay}
                </p>
                <p className="text-sm text-[#5B5572] md:col-span-4">{row.typicalAgency}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function ServicesHirePage({ onNavigate }: StudioPageProps) {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs Home
        </a>

        <div className="mt-6 flex flex-col gap-6 border-b border-[#ECE8F6] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#6E46F4] uppercase">
              Agency Services &amp; Engagement Models
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-4xl">
              AI Engineering, SaaS, Mobile Apps &amp; Custom Software Delivery
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5B5572]">
              Collaborate directly with Hindara Labs&apos; senior AI architects, mobile engineers,
              UI/UX product designers, and full-stack developers.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] px-4 py-3">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-1 font-display text-base font-bold text-[#16122B]">
                {STUDIO_RATING_SUMMARY.ratingValue} / 5.0
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-[#5B5572]">
              {STUDIO_RATING_SUMMARY.reviewCount} verified client &amp; merchant reviews
            </p>
          </div>
        </div>

        {/* Engagement Tracks */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ENGAGEMENT_TRACKS.map((track) => (
            <div
              key={track.id}
              className="flex flex-col justify-between rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-6"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#6E46F4]">
                  {track.index} · {track.cadence}
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#16122B]">
                  {track.title}
                </h2>
                <p className="mt-1 font-mono text-xs font-semibold text-[#5B5572]">
                  {track.startingAt} · For {track.idealFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#433D5B]">
                  {track.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#E5E0F3] pt-4 text-sm text-[#433D5B]">
                  {track.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="/#hire-me"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#hire-me');
                }}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#8C6BF8] to-[#6E46F4] px-5 py-2 text-xs font-semibold text-white hover:from-[#9A7BFF] hover:to-[#5832DC]"
              >
                Start {track.title} Brief
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </section>

        {/* All 9 Core Agency Services */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[#16122B]">
            9 Specialized Engineering &amp; Design Capabilities
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E5E0F3] bg-white p-6 shadow-[0_8px_26px_-14px_rgba(22,18,43,0.08)]"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#6E46F4]">
                    {cap.index} · {cap.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#16122B]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B5572]">{cap.description}</p>
                </div>
                <p className="mt-4 border-t border-[#ECE8F6] pt-3 font-mono text-xs text-[#7D7698]">
                  {cap.stack}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Preview + FAQ Summary */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-t border-[#ECE8F6] pt-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              Verified Client Reviews
            </h2>
            <div className="mt-4 space-y-4">
              {CLIENT_REVIEWS.slice(0, 2).map((rev) => (
                <div key={rev.id} className="rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-5">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#433D5B]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#16122B]">
                    {rev.authorName} · {rev.companyName}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              Common Hiring Questions
            </h2>
            <div className="mt-4 space-y-4">
              {FAQ_ITEMS.slice(0, 3).map((faq) => (
                <div key={faq.id} className="rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-5">
                  <h3 className="font-display text-sm font-bold text-[#16122B]">{faq.question}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B5572]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
