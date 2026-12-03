import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  AGENCY_TRUST_STANDARDS,
  FOUNDER_PROFILE,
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
  { id: 'collaboration', label: 'Direct Access' },
];

const SQUAD_MONOS = ['SK', 'AL', 'MK', 'RN'];

export function AgencyTrustSection({ onStartBriefWithTrust }: AgencyTrustSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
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
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24"
    >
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
        {/* Top 2-Column Split: Studio Photo Left + Architectural Standards Right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Collaboration Photo + Clean Team Credential */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-[26px] border border-[#ECE8F6] bg-[#F7F5FC] shadow-[0_24px_56px_-22px_rgba(22,18,43,0.14)]">
              {!imgFailed ? (
                <img
                  src={FOUNDER_PROFILE.supportCollabImagePath}
                  alt={FOUNDER_PROFILE.supportCollabImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="aspect-[4/4.2] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/4.2] w-full flex-col items-center justify-center bg-[#EFEBFD] p-8 text-center">
                  <p className="font-display text-2xl font-bold text-[#6E46F4]">
                    Senior Delivery Squad
                  </p>
                </div>
              )}
            </div>

            {/* Clean Squad Overlap Card */}
            <div className="mt-4 rounded-2xl border border-[#E8E4F3] bg-white px-5 py-4 shadow-[0_18px_42px_-12px_rgba(22,18,43,0.16)] sm:absolute sm:right-4 sm:-bottom-5 sm:mt-0 sm:w-[276px]">
              <p className="text-xs font-semibold text-[#16122B]">
                Direct Senior Engineering Squad
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex -space-x-2">
                  {SQUAD_MONOS.map((initials, idx) => (
                    <span
                      key={initials}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white font-display text-[11px] font-bold text-white ${
                        idx % 2 === 0 ? 'bg-[#6E46F4]' : 'bg-[#2B1767]'
                      }`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#6E46F4]">
                  Weekly Drops
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Header, 2-Column Anchor Highlights & Clean Tabbed Standards */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#6E46F4] uppercase">
              04 · Agency Trust &amp; Standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[38px] sm:leading-[1.13]">
              Senior-Led Accountability Built For Long-Term Scale
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5B5572]">
              High-growth startups and enterprise organizations partner with Hindara Labs because
              every engagement is anchored by clear repository ownership, peer-reviewed architecture,
              and direct collaboration with the team shipping your product.
            </p>

            {/* Clean Typographic 2-Column Highlight Anchors */}
            <div className="mt-7 grid grid-cols-1 gap-6 border-b border-[#ECE8F6] pb-7 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-bold text-[#16122B]">
                  100% Code Ownership
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5B5572]">
                  Every commit, database schema, and AI workflow lives directly in your GitHub
                  organization from sprint one.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#16122B]">
                  Direct Engineering Access
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5B5572]">
                  Work straight with Hindara Labs senior engineers and technical leadership with
                  weekly working staging previews.
                </p>
              </div>
            </div>

            {/* Clean Un-Nested Interactive Standards Explorer */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Filter agency trust standards"
                  className="inline-flex flex-wrap gap-1 rounded-xl bg-[#F4F1FC] p-1"
                >
                  {TRUST_FILTERS.map((filter) => {
                    const active = activeCategory === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleCategoryChange(filter.id)}
                        className={`rounded-lg px-3 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-white text-[#6E46F4] shadow-xs'
                            : 'text-[#5B5572] hover:text-[#16122B]'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {visibleStandards.map((std) => {
                  const selected = std.id === inspectedStandard.id;
                  return (
                    <button
                      key={std.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedStandardId(std.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selected
                          ? 'border-[#6E46F4] bg-[#6E46F4] text-white'
                          : 'border-[#E6E0F5] bg-white text-[#5B5572] hover:border-[#8C6BF8] hover:text-[#16122B]'
                      }`}
                    >
                      {std.index} · {std.title}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#ECE8F6] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-base font-bold text-[#16122B]">
                    {inspectedStandard.title}
                  </p>
                  <span className="font-mono text-[11px] font-semibold text-[#6E46F4]">
                    {inspectedStandard.benchmark}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#5B5572]">
                  {inspectedStandard.commitments.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6E46F4]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={onStartBriefWithTrust}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E46F4] hover:text-[#4828AD] hover:underline"
                  >
                    Start a Project With These Standards
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Centered Violet Metrics Row with Vertical Hairline Dividers */}
        <div className="mt-16 grid grid-cols-2 gap-y-8 border-t border-[#ECE8F6] pt-12 text-center md:grid-cols-4 md:divide-x md:divide-[#E8E3F5]">
          {FOUNDER_PROFILE.achievements.map((item) => (
            <div key={item.label} className="px-4">
              <p className="font-display text-3xl font-bold tracking-tight text-[#8C6BF8] tabular-nums sm:text-4xl">
                {item.metric}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#16122B]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
