import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  AGENCY_TRUST_STANDARDS,
  type AgencyTrustCategory,
} from '../data/portfolio';
import { filterTrustStandards, getTrustStandard } from '../utils/portfolioLogic';

interface AgencyTrustSectionProps {
  onStartBriefWithTrust: () => void;
}

const TRUST_FILTERS: Array<{ id: AgencyTrustCategory; label: string }> = [
  { id: 'all', label: 'All Standards (6)' },
  { id: 'ownership', label: 'Ownership & IP' },
  { id: 'engineering', label: 'Engineering Rigor' },
  { id: 'collaboration', label: 'Direct Collaboration' },
];

export function AgencyTrustSection({ onStartBriefWithTrust }: AgencyTrustSectionProps) {
  const [activeCategory, setActiveCategory] = useState<AgencyTrustCategory>('all');
  const [selectedStandardId, setSelectedStandardId] = useState<string>(
    AGENCY_TRUST_STANDARDS[0].id
  );

  const visibleStandards = filterTrustStandards(AGENCY_TRUST_STANDARDS, activeCategory);
  const inspectedStandard = getTrustStandard(visibleStandards, selectedStandardId);

  const handleCategoryChange = (category: AgencyTrustCategory) => {
    setActiveCategory(category);
    const nextList = filterTrustStandards(AGENCY_TRUST_STANDARDS, category);
    if (!nextList.some((item) => item.id === selectedStandardId) && nextList[0]) {
      setSelectedStandardId(nextList[0].id);
    }
  };

  return (
    <section
      id="agency-trust"
      className="scroll-mt-20 border-b border-[#e6e2da] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-[#524e4a] uppercase">
              Agency Trust &amp; Technical Standards
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111015] text-balance sm:text-4xl">
              Technical guarantees built for teams that expect real accountability.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#524e4a]">
              Every Hindara Labs engagement is anchored by clear source ownership, senior-led
              technical review, and direct founder collaboration from kickoff through production.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartBriefWithTrust}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#111015] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
          >
            Start a Project With These Standards
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Segmented Controls */}
        <div
          role="group"
          aria-label="Filter agency trust standards"
          className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#e6e2da] bg-[#f4f1ea] p-1"
        >
          {TRUST_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(filter.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6] ${
                  isActive
                    ? 'bg-white text-[#111015] shadow-xs'
                    : 'text-[#524e4a] hover:text-[#111015]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric 12-Column Standards Matrix (Left 7) + Live Enforcement Panel (Right 5) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {visibleStandards.map((standard) => {
              const isSelected = standard.id === inspectedStandard.id;

              return (
                <button
                  key={standard.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStandardId(standard.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6] ${
                    isSelected
                      ? 'border-[#5b21b6] bg-[#faf9f6]'
                      : 'border-[#e0dbd0] bg-white hover:border-[#111015]/40'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'font-semibold text-[#5b21b6]' : 'text-[#524e4a]'
                      }`}
                    >
                      {standard.index} · {standard.categoryLabel}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#111015]">
                      {standard.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#524e4a]">
                      {standard.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#e6e2da] pt-3">
                    <span className="truncate font-mono text-[11px] font-medium text-[#111015]">
                      {standard.benchmark}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-[#5b21b6]' : 'text-[#6d6861]'
                      }`}
                    >
                      {isSelected ? 'Inspecting' : 'Inspect →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Standard Commitment & Verification Panel */}
          <div className="rounded-2xl border border-[#e0dbd0] bg-[#faf9f6] p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#5b21b6] tabular-nums">
              Standard {inspectedStandard.index} · {inspectedStandard.categoryLabel}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111015]">
              {inspectedStandard.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#524e4a]">
              {inspectedStandard.deliveryNote}
            </p>

            <div className="mt-6 border-t border-[#e6e2da] pt-5">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#524e4a] uppercase">
                How We Enforce This on Every Client Build
              </p>
              <ul className="mt-4 space-y-3">
                {inspectedStandard.commitments.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111015]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5b21b6]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e6e2da] pt-4">
              <span className="font-mono text-xs font-medium text-[#524e4a]">
                {inspectedStandard.benchmark}
              </span>
              <button
                type="button"
                onClick={onStartBriefWithTrust}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111015] border border-[#d6d0c4] whitespace-nowrap shrink-0 transition-colors hover:border-[#5b21b6] hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
              >
                Apply to Project Brief
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
