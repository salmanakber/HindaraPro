import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import {
  CLIENT_PROJECTS,
  CLIENT_REVIEWS,
  STUDIO_RATING_SUMMARY,
  type ClientCaseStudy,
  type ClientProjectCategory,
} from '../data/portfolio';
import { filterClientProjects } from '../utils/portfolioLogic';
import { SectionScrollPattern } from './ScrollReveal';

interface ClientOutcomesSectionProps {
  onInspectProject: (project: ClientCaseStudy) => void;
  onNavigate: (path: string, hash?: string) => void;
}

const OUTCOME_FILTERS: Array<{ id: ClientProjectCategory; label: string }> = [
  { id: 'all', label: 'All Impact (4)' },
  { id: 'shopify-commerce', label: 'Shopify' },
  { id: 'healthtech-mobile', label: 'HealthTech' },
  { id: 'b2b-saas', label: 'B2B SaaS' },
];

export function ClientOutcomesSection({
  onInspectProject,
  onNavigate,
}: ClientOutcomesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ClientProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(
    () => filterClientProjects(CLIENT_PROJECTS, activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="client-outcomes"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#ECE8F6] bg-[#FCFBFF] py-16 sm:py-24"
    >
      <SectionScrollPattern />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Clean Light Header + Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6E46F4] uppercase">
              05 · Proven Client Outcomes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
              Measurable Systems Delivered For Growth Teams
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5B5572]">
              Explore real production architectures shipped across headless commerce, multi-clinic
              mobile scheduling, fleet telemetry, and B2B subscription finance.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter client case studies by industry"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#E6E0F5] bg-white p-1.5 shadow-xs lg:shrink-0 lg:flex-nowrap"
          >
            {OUTCOME_FILTERS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#6E46F4] text-white'
                      : 'text-[#5B5572] hover:bg-[#F7F5FC] hover:text-[#16122B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Light Crisp 2-Column Client Case Study Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const imgBroken = Boolean(failedImages[project.id]);
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E4DFF2] bg-white shadow-[0_14px_38px_-20px_rgba(22,18,43,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8C6BF8] hover:shadow-[0_24px_50px_-20px_rgba(110,70,244,0.2)]"
              >
                <div>
                  <div className="relative overflow-hidden border-b border-[#ECE8F6] bg-[#F7F5FC]">
                    {!imgBroken ? (
                      <img
                        src={project.imagePath}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#EFEBFD] p-6 text-center">
                        <p className="font-display text-lg font-bold text-[#6E46F4]">
                          {project.clientName}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate font-mono text-[11px] font-semibold tracking-wider text-[#6E46F4] uppercase">
                        {project.index} · {project.industry}
                      </p>
                      <span className="font-mono text-xs font-semibold text-[#5B5572] whitespace-nowrap shrink-0 tabular-nums">
                        Shipped in {project.timeline}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#F2EFFA] pb-3.5">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#16122B]">
                        {project.clientName}
                      </h3>
                      <p className="font-display text-lg font-bold text-[#6E46F4] tabular-nums">
                        {project.outcomeMetric}
                      </p>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-[#16122B]">{project.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B5572]">
                      {project.summary}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-[#16122B]">
                      Result: <span className="font-normal text-[#5B5572]">{project.outcomeDetail}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#ECE8F6] bg-[#FAF9FE] px-6 py-4 sm:px-7">
                  <p className="truncate font-mono text-[11px] text-[#5B5572]">
                    {project.stack.slice(0, 3).join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E46F4] whitespace-nowrap shrink-0 transition-colors hover:text-[#4828AD] hover:underline"
                  >
                    Inspect Architecture
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Attributed Client Endorsements Strip */}
        <div className="mt-14 rounded-[24px] border border-[#E4DFF2] bg-white p-6 shadow-[0_14px_38px_-22px_rgba(22,18,43,0.1)] sm:p-8">
          <div className="flex flex-col gap-3 border-b border-[#ECE8F6] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6E46F4] uppercase">
                Client Endorsements · {STUDIO_RATING_SUMMARY.ratingValue} / {STUDIO_RATING_SUMMARY.bestRating} Rating
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#16122B]">
                Trusted By Product Leaders &amp; Founders
              </h3>
            </div>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="btn-agency-outline inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Browse Full Case Archive
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#ECE8F6] lg:gap-0">
            {CLIENT_REVIEWS.map((review, idx) => (
              <figure
                key={review.id}
                className={`flex flex-col justify-between ${
                  idx > 0 ? 'lg:pl-6' : ''
                } ${idx < CLIENT_REVIEWS.length - 1 ? 'lg:pr-6' : ''}`}
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#6E46F4]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-xs leading-relaxed text-[#2F2A45]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-4 border-t border-[#F2EFFA] pt-3">
                  <p className="font-display text-xs font-bold text-[#16122B]">
                    {review.authorName}
                  </p>
                  <p className="text-[11px] text-[#5B5572]">
                    {review.authorRole} · {review.companyName}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
