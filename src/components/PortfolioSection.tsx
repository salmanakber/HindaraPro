import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  CONCEPT_SHOWCASES,
  SAAS_VENTURES,
  type ConceptShowcase,
  type SaaSVenture,
} from '../data/portfolio';
import {
  buildUnifiedShowcaseItems,
  filterShowcaseItems,
  stepCarouselIndex,
  type PortfolioShowcaseFilter,
  type UnifiedShowcaseItem,
} from '../utils/portfolioLogic';
import { VenturePreview } from './VenturePreview';

interface PortfolioSectionProps {
  onSelectVenture: (venture: SaaSVenture) => void;
  onSelectConcept?: (concept: ConceptShowcase) => void;
  onNavigate?: (path: string, hash?: string) => void;
}

const SHOWCASE_FILTERS: Array<{ id: PortfolioShowcaseFilter; label: string }> = [
  { id: 'all', label: 'All Showcase' },
  { id: 'live-products', label: 'Live Products' },
  { id: 'concepts', label: 'Concept Showcases' },
];

const NATIVE_LAVENDER_STAGE_IDS = new Set([
  'aetherflow-ai',
  'pulsepay-mobile',
]);

const REAL_PRODUCT_ARTWORK_IDS = new Set([
  'tidyflow',
  'slotwise',
]);

function ShowcaseStageGraphic({
  item,
  compact = false,
  failed,
  onError,
}: {
  item: UnifiedShowcaseItem;
  compact?: boolean;
  failed?: boolean;
  onError?: () => void;
}) {
  if (NATIVE_LAVENDER_STAGE_IDS.has(item.id) && !failed) {
    return (
      <img
        src={item.imagePath}
        alt={item.imageAlt}
        referrerPolicy="no-referrer"
        onError={onError}
        className={`w-full object-cover ${
          compact ? 'aspect-[4/3] rounded-xl' : 'aspect-[16/10] rounded-[18px]'
        }`}
      />
    );
  }

  if (REAL_PRODUCT_ARTWORK_IDS.has(item.id) && !failed) {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAE3FD] via-[#F2EEFE] to-[#E2D8FD] ${
          compact ? 'aspect-[4/3] rounded-xl p-2.5' : 'aspect-[16/10] rounded-[18px] p-4 sm:p-6'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#8C6BF8]/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#6E46F4]/20 blur-2xl"
        />
        <div
          className={`relative z-10 flex h-full w-full items-center justify-center overflow-hidden bg-white/95 border border-white ${
            compact
              ? 'rounded-lg p-2 shadow-sm'
              : 'rounded-[20px] p-4 sm:p-6 shadow-[0_22px_50px_-14px_rgba(45,23,115,0.22)]'
          }`}
        >
          <img
            src={item.imagePath}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={onError}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAE3FD] via-[#F2EEFE] to-[#E2D8FD] ${
        compact ? 'aspect-[4/3] rounded-xl p-3' : 'aspect-[16/10] rounded-[18px] p-5 sm:p-8'
      }`}
    >
      {/* Subtle Architectural Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#8C6BF8]/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#6E46F4]/20 blur-2xl"
      />

      {compact ? (
        <div className="relative z-10 w-full overflow-hidden rounded-lg border border-white/80 bg-white p-2.5 shadow-md">
          <div className="flex items-center gap-1 border-b border-[#EFEBFD] pb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7B6FD]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#DDD5FE]" />
            <span className="ml-1 truncate font-mono text-[9px] font-semibold text-[#6E46F4]">
              {item.title}
            </span>
          </div>
          {!failed ? (
            <img
              src={item.imagePath}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={onError}
              className="mt-1.5 aspect-[16/10] w-full rounded object-cover"
            />
          ) : (
            <div className="mt-1.5 flex aspect-[16/10] items-center justify-center rounded bg-[#F7F5FC] text-[10px] font-semibold text-[#16122B]">
              {item.title}
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 grid w-full max-w-[580px] grid-cols-12 items-center gap-3 sm:gap-4">
          {/* Primary Floating SaaS Browser Card */}
          <div className="col-span-8 overflow-hidden rounded-2xl border border-white bg-white p-3.5 shadow-[0_22px_48px_-14px_rgba(45,23,115,0.22)] sm:p-4">
            <div className="flex items-center justify-between border-b border-[#EFEBFD] pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C7B6FD]" />
                <span className="h-2 w-2 rounded-full bg-[#DDD5FE]" />
                <span className="h-2 w-2 rounded-full bg-[#EFEBFD]" />
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#6E46F4]">
                {item.title}
              </span>
            </div>
            <div className="mt-2.5">
              {item.ventureRef ? (
                <VenturePreview variant={item.ventureRef.previewVariant} />
              ) : (
                <div className="space-y-2 rounded-xl bg-[#F7F5FC] p-3 text-left text-xs">
                  <div className="flex items-center justify-between border-b border-[#E5DDFB] pb-1.5 font-mono text-[10px] text-[#6E46F4]">
                    <span>Enterprise API Gateway</span>
                    <span>99.98% Sync</span>
                  </div>
                  {(item.conceptRef?.capabilities ?? []).slice(0, 3).map((cap) => (
                    <div
                      key={cap}
                      className="truncate rounded-lg border border-[#E8E2F6] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#16122B]"
                    >
                      {cap}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Companion Floating Visual Frame */}
          <div className="col-span-4 -ml-2 overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 shadow-[0_20px_40px_-12px_rgba(45,23,115,0.28)]">
            {!failed ? (
              <img
                src={item.imagePath}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                onError={onError}
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            ) : (
              <div className="flex aspect-[3/4] items-center justify-center rounded-xl bg-[#EFEBFD] p-3 text-center text-xs font-bold text-[#6E46F4]">
                {item.title}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function PortfolioSection({
  onSelectVenture,
  onSelectConcept,
  onNavigate,
}: PortfolioSectionProps) {
  const [filter, setFilter] = useState<PortfolioShowcaseFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const allItems = useMemo(
    () => buildUnifiedShowcaseItems(SAAS_VENTURES, CONCEPT_SHOWCASES),
    []
  );
  const visibleItems = useMemo(
    () => filterShowcaseItems(allItems, filter),
    [allItems, filter]
  );

  const safeIndex = visibleItems.length > 0 ? activeIndex % visibleItems.length : 0;
  const activeItem: UnifiedShowcaseItem | undefined = visibleItems[safeIndex];
  const prevItem: UnifiedShowcaseItem | undefined =
    visibleItems.length > 1
      ? visibleItems[(safeIndex - 1 + visibleItems.length) % visibleItems.length]
      : undefined;
  const nextItem: UnifiedShowcaseItem | undefined =
    visibleItems.length > 1
      ? visibleItems[(safeIndex + 1) % visibleItems.length]
      : undefined;

  const handleFilterChange = (nextFilter: PortfolioShowcaseFilter) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const handleStep = (direction: 'prev' | 'next') => {
    setActiveIndex((prev) => stepCarouselIndex(prev, visibleItems.length, direction));
  };

  const handleInspect = (item: UnifiedShowcaseItem) => {
    if (item.ventureRef) {
      onSelectVenture(item.ventureRef);
    } else if (item.conceptRef && onSelectConcept) {
      onSelectConcept(item.conceptRef);
    }
  };

  return (
    <>
      <section
        id="portfolio"
        className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24"
      >
        {/* Subtle Drifting Architectural Dot Pattern */}
        <div
          aria-hidden="true"
          className="body-pattern-dots scroll-parallax-layer pointer-events-none absolute -inset-8 opacity-40"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 75% at 50% 50%, black 20%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          {/* Solvorry Split Header + Circular Arrows */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6E46F4] uppercase">
                03 · Selected Work &amp; Products
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
                Projects We Have Engineered
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5B5572]">
                Explore real commercial software products founded by Hindara Labs—including{' '}
                <strong className="font-semibold text-[#16122B]">TidyFlow</strong> and{' '}
                <strong className="font-semibold text-[#16122B]">SlotWise</strong>—alongside
                explicitly labeled architectural concept builds demonstrating AI, mobile, and
                enterprise capabilities.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                aria-label="Previous showcase project"
                onClick={() => handleStep('prev')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EFEBFD] text-[#6E46F4] transition-colors hover:bg-[#E2DAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next showcase project"
                onClick={() => handleStep('next')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8C6BF8] text-white shadow-[0_8px_22px_-6px_rgba(110,70,244,0.55)] transition-colors hover:bg-[#6E46F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Filter Switcher: Live Products vs Concept Showcases */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#ECE8F6] pb-5">
            <div
              role="group"
              aria-label="Filter showcase by live product or concept demo"
              className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] p-1"
            >
              {SHOWCASE_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`min-h-[34px] rounded-xl px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                      active
                        ? 'bg-[#6E46F4] text-white shadow-xs'
                        : 'text-[#5B5572] hover:text-[#16122B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {onNavigate && (
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E46F4] hover:text-[#4828AD] hover:underline"
              >
                Full Case Studies &amp; Product Archive
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Solvorry Carousel Stage with Unified Soft-Lavender UI Artboards & Side Peeks */}
          {activeItem && (
            <div className="mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              {/* Left Peeking Preview Card */}
              <div className="hidden lg:col-span-2 lg:block">
                {prevItem && (
                  <button
                    type="button"
                    onClick={() => handleStep('prev')}
                    aria-label={`View previous: ${prevItem.title}`}
                    className="group w-full overflow-hidden rounded-[22px] border border-[#E6E0F5] bg-[#F7F5FC] p-2 text-left opacity-70 transition-all hover:border-[#9676FA] hover:opacity-100"
                  >
                    <ShowcaseStageGraphic
                      item={prevItem}
                      compact
                      failed={failedImages[prevItem.id]}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [prevItem.id]: true }))
                      }
                    />
                    <p className="mt-2 truncate px-1 font-display text-xs font-semibold text-[#16122B]">
                      {prevItem.title}
                    </p>
                  </button>
                )}
              </div>

              {/* Center Featured Lavender Artboard Frame */}
              <div className="lg:col-span-8">
                <div className="mx-auto max-w-[680px]">
                  <div className="overflow-hidden rounded-[28px] border-[2px] border-[#9676FA] bg-[#F2EEFE] p-2.5 shadow-[0_26px_64px_-20px_rgba(110,70,244,0.28)] sm:p-4">
                    <ShowcaseStageGraphic
                      item={activeItem}
                      failed={failedImages[activeItem.id]}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [activeItem.id]: true }))
                      }
                    />
                  </div>

                  {/* Clean Solvorry Editorial Details Beneath Artboard */}
                  <div className="mt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`font-mono text-xs font-semibold ${
                          activeItem.isConcept ? 'text-[#5B5572]' : 'text-[#6E46F4]'
                        }`}
                      >
                        {activeItem.badgeText}
                        <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                          ·
                        </span>
                        <span className="font-normal text-[#5B5572]">{activeItem.platforms}</span>
                      </p>

                      {activeItem.isConcept && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#6E46F4]">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Demonstrative Concept Architecture
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center gap-3">
                      {activeItem.logoPath && (
                        <img
                          src={activeItem.logoPath}
                          alt={activeItem.logoAlt ?? `${activeItem.title} logo`}
                          className="h-10 w-10 shrink-0 rounded-xl border border-[#ECE8F6] bg-white object-contain p-1 shadow-xs"
                        />
                      )}
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#16122B]">
                        {activeItem.title} —{' '}
                        <span className="font-semibold text-[#5B5572]">{activeItem.subtitle}</span>
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5B5572]">
                      {activeItem.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleInspect(activeItem)}
                        className="btn-agency-primary inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-6 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                      >
                        {activeItem.isConcept
                          ? 'Inspect Concept Architecture'
                          : 'Inspect Product Specs'}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {activeItem.liveUrl && (
                        <a
                          href={activeItem.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-agency-outline inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                        >
                          Visit Live Platform
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {activeItem.secondaryUrl && (
                        <a
                          href={activeItem.secondaryUrl.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#5B5572] hover:text-[#6E46F4] hover:underline"
                        >
                          {activeItem.secondaryUrl.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Peeking Preview Card */}
              <div className="hidden lg:col-span-2 lg:block">
                {nextItem && (
                  <button
                    type="button"
                    onClick={() => handleStep('next')}
                    aria-label={`View next: ${nextItem.title}`}
                    className="group w-full overflow-hidden rounded-[22px] border border-[#E6E0F5] bg-[#F7F5FC] p-2 text-left opacity-70 transition-all hover:border-[#9676FA] hover:opacity-100"
                  >
                    <ShowcaseStageGraphic
                      item={nextItem}
                      compact
                      failed={failedImages[nextItem.id]}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [nextItem.id]: true }))
                      }
                    />
                    <p className="mt-2 truncate px-1 font-display text-xs font-semibold text-[#16122B]">
                      {nextItem.title}
                    </p>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Clean Item Quick-Jump Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-[#ECE8F6] pt-6">
            {visibleItems.map((item, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={selected ? 'true' : undefined}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    selected
                      ? 'border-[#16122B] bg-[#16122B] text-white'
                      : 'border-[#E6E0F5] bg-[#FAF9FE] text-[#5B5572] hover:border-[#9676FA] hover:text-[#16122B]'
                  }`}
                >
                  {item.logoPath && (
                    <img
                      src={item.logoPath}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 rounded-sm bg-white object-contain p-0.5"
                    />
                  )}
                  <span>
                    {item.title}
                    {item.isConcept ? ' (Concept)' : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Proprietary Software Logos & Legal Governance Strip */}
          <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E5E0F3] bg-[#FAF9FE]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E3F5] bg-white px-6 py-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#6E46F4] uppercase">
                  Hindara Labs Product Suite &amp; Legal Registry
                </p>
                <p className="mt-0.5 text-xs text-[#5B5572]">
                  Official software marks, operating entities, and compliance policies for our four flagship SaaS platforms.
                </p>
              </div>
              {onNavigate && (
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy');
                  }}
                  className="text-xs font-semibold text-[#6E46F4] hover:underline"
                >
                  Agency Privacy &amp; Governance →
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E8E3F5] md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
              {SAAS_VENTURES.filter((v) =>
                ['tidyflow', 'slotwise', 'tidyagent', 'tidysync'].includes(v.id)
              ).map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col justify-between p-5 transition-colors hover:bg-white"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      {product.logoPath && (
                        <img
                          src={product.logoPath}
                          alt={product.logoAlt ?? `${product.name} logo`}
                          className="h-11 w-11 shrink-0 rounded-xl border border-[#E5E0F3] bg-white object-contain p-1.5 shadow-xs"
                        />
                      )}
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-[#16122B]">
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#6E46F4]"
                          >
                            {product.name}
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </h3>
                        <p className="truncate text-[11px] font-medium text-[#6E46F4]">
                          {product.legalInfo?.entity ?? 'Hindara Labs'}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#5B5572]">
                      {product.legalInfo?.notes}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#ECE8F6] pt-3">
                    <p className="text-[11px] font-medium text-[#16122B]">
                      {product.legalInfo?.copyright}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#6E46F4]">
                      {product.legalInfo?.privacyUrl ? (
                        <a
                          href={product.legalInfo.privacyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Privacy Policy ↗
                        </a>
                      ) : product.legalInfo?.contactUrl ? (
                        <a
                          href={product.legalInfo.contactUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Support &amp; Legal ↗
                        </a>
                      ) : null}
                      {product.legalInfo?.termsUrl && (
                        <a
                          href={product.legalInfo.termsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Terms ↗
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectVenture(product)}
                        className="text-[#5B5572] hover:text-[#16122B] hover:underline"
                      >
                        Specs
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Mid-Page Cosmic Dark-Violet Conversion Banner */}
      <section className="cosmic-banner-bg relative overflow-hidden py-14 text-center text-white sm:py-16">
        <div
          aria-hidden="true"
          className="hero-mesh-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Launch Your Next AI Agent,
            <br className="hidden sm:inline" /> Mobile App, Or Custom SaaS Product.
          </h2>
          <div className="mt-7 flex justify-center">
            <a
              href="#hire-me"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/', '#hire-me');
                }
              }}
              className="btn-agency-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-8 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
