import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  PIPELINE_VENTURES,
  SAAS_VENTURES,
  type SaaSVenture,
  type VentureCategory,
} from '../data/portfolio';
import { filterVentures } from '../utils/portfolioLogic';
import { VenturePreview } from './VenturePreview';

interface PortfolioSectionProps {
  onSelectVenture: (venture: SaaSVenture) => void;
}

const CATEGORY_TABS: { id: VentureCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Products', count: SAAS_VENTURES.length },
  {
    id: 'operations-ai',
    label: 'Operations & AI',
    count: SAAS_VENTURES.filter((v) => v.category === 'operations-ai').length,
  },
  {
    id: 'ecommerce-shopify',
    label: 'E-Commerce & Shopify',
    count: SAAS_VENTURES.filter((v) => v.category === 'ecommerce-shopify').length,
  },
  {
    id: 'scheduling',
    label: 'Scheduling',
    count: SAAS_VENTURES.filter((v) => v.category === 'scheduling').length,
  },
];

function CompactVentureMedia({ venture }: { venture: SaaSVenture }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-[#e6e2da] bg-[#141418]">
      {!imgFailed ? (
        <img
          src={venture.imagePath}
          alt={venture.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
        />
      ) : (
        <div className="aspect-[16/10] overflow-y-auto bg-[#faf9f6] p-3 flex flex-col justify-center">
          <VenturePreview variant={venture.previewVariant} />
        </div>
      )}
    </div>
  );
}

export function PortfolioSection({ onSelectVenture }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<VentureCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleVentures = useMemo(
    () => filterVentures(SAAS_VENTURES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-[#e6e2da] bg-[#f4f1ea] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-[#524e4a] uppercase">
              In-House Venture Lab · Products We Founded
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111015] sm:text-4xl">
              Software products founded &amp; shipped by Hindara Labs.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#524e4a]">
              In addition to client engineering work, our team also founded and maintains dedicated
              software products across operations, e-commerce automation, and Webflow, Wix &amp;
              Shopify AI assistants.
            </p>
          </div>

          <p className="font-mono text-xs text-[#524e4a] tabular-nums">
            Showing {visibleVentures.length} of {SAAS_VENTURES.length} live products
          </p>
        </div>

        {/* Compact Filter Bar & Search */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#e2ddd3] py-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter in-house software products"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#e2ddd3] bg-white p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6] ${
                    isActive
                      ? 'bg-[#111015] text-white'
                      : 'text-[#524e4a] hover:bg-[#faf9f6] hover:text-[#111015]'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="portfolio-search" className="sr-only">
              Search software products by name or capability
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#736d66]"
              aria-hidden="true"
            />
            <input
              id="portfolio-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter products (e.g. Webflow, Shopify)..."
              className="min-h-[42px] w-full rounded-xl border border-[#d6d0c4] bg-white pr-9 pl-9 text-sm text-[#111015] placeholder:text-[#868078] focus:border-[#5b21b6] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear product search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-[#736d66] hover:text-[#111015]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Refined 3-Column Compact Product Showcase */}
        {visibleVentures.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e6e2da] bg-white p-10 text-center">
            <h3 className="font-display text-lg font-semibold text-[#111015]">
              No products match &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="mt-2 text-sm text-[#524e4a]">
              Clear the search filter or reset categories to view all Hindara Labs products.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-xl bg-[#5b21b6] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4c1d95]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleVentures.map((venture) => (
              <article
                key={venture.id}
                className="flex flex-col justify-between rounded-2xl border border-[#e0dbd0] bg-white p-5 transition-all duration-200 hover:border-[#b9b2a5] hover:shadow-md"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#524e4a]">
                    <span className="font-semibold text-[#5b21b6] tabular-nums">
                      {venture.index}
                    </span>
                    <span aria-hidden="true" className="mx-1.5 text-[#cbc4b8]">
                      ·
                    </span>
                    <span>{venture.categoryLabel}</span>
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111015]">
                    {venture.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#3f3b37]">{venture.tagline}</p>

                  <CompactVentureMedia venture={venture} />

                  <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-[#524e4a]">
                    {venture.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6e2da] pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#111015] whitespace-nowrap shrink-0 hover:text-[#5b21b6] hover:underline"
                    >
                      Visit Live
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {venture.secondaryUrl && (
                      <a
                        href={venture.secondaryUrl.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#524e4a] whitespace-nowrap shrink-0 hover:text-[#5b21b6] hover:underline"
                      >
                        Shopify Store
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectVenture(venture)}
                    className="text-xs font-semibold text-[#5b21b6] whitespace-nowrap shrink-0 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
                  >
                    Specs →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Compact R&D Incubation Strip */}
        <div
          id="pipeline"
          className="scroll-mt-20 mt-10 flex flex-col gap-5 rounded-2xl border border-[#2a2932] bg-[#141418] p-6 text-white lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="font-mono text-[11px] tracking-widest text-violet-300 uppercase">
              Agency R&amp;D Pipeline · {PIPELINE_VENTURES[0].codename}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
              {PIPELINE_VENTURES[0].description}
            </p>
          </div>
          <a
            href="#hire-me"
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#111015] whitespace-nowrap shrink-0 hover:bg-neutral-200"
          >
            Build a custom platform with us →
          </a>
        </div>
      </div>
    </section>
  );
}
