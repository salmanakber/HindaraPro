import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { METHODOLOGY_PHASES } from '../data/portfolio';
import {
  getAdjacentMethodologyPhaseId,
  getMethodologyPhase,
} from '../utils/portfolioLogic';

interface MethodologySectionProps {
  onStartDiscovery: () => void;
}

export function MethodologySection({ onStartDiscovery }: MethodologySectionProps) {
  const [activePhaseId, setActivePhaseId] = useState<string>(METHODOLOGY_PHASES[0].id);
  const activePhase = getMethodologyPhase(METHODOLOGY_PHASES, activePhaseId);
  const activeIndex = METHODOLOGY_PHASES.findIndex((p) => p.id === activePhase.id);

  const prevId = getAdjacentMethodologyPhaseId(METHODOLOGY_PHASES, activePhase.id, 'prev');
  const nextId = getAdjacentMethodologyPhaseId(METHODOLOGY_PHASES, activePhase.id, 'next');

  return (
    <section
      id="methodology"
      className="scroll-mt-20 border-b border-[#e6e2da] bg-[#faf9f6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-[#524e4a] uppercase">
              0 → 1 Product Development Lifecycle
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111015] sm:text-4xl">
              Our Agency Methodology
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#524e4a]">
              Every client product, custom Shopify storefront, and mobile app moves through five
              disciplined stages—from initial discovery and system design through production
              deployment and source handover.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartDiscovery}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#111015] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
          >
            Start 0 → 1 Discovery Brief
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* 5-Stage Lifecycle Navigation Rail */}
        <div
          role="tablist"
          aria-label="0 to 1 product development lifecycle stages"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {METHODOLOGY_PHASES.map((phase) => {
            const isActive = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePhaseId(phase.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6] ${
                  isActive
                    ? 'border-[#5b21b6] bg-white shadow-sm'
                    : 'border-[#e0dbd0] bg-[#f4f1ea]/70 hover:border-[#111015]/40 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums">
                    <span className={isActive ? 'font-bold text-[#5b21b6]' : 'font-semibold text-[#524e4a]'}>
                      Step {phase.step}
                    </span>
                    <span className="text-[11px] text-[#6d6861]">{phase.timeframe}</span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#111015]">
                    {phase.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524e4a]">
                    {phase.summary}
                  </p>
                </div>
                <p
                  className={`mt-3 font-mono text-[11px] font-medium ${
                    isActive ? 'text-[#5b21b6]' : 'text-[#6d6861]'
                  }`}
                >
                  {isActive ? 'Inspecting stage' : 'View stage details →'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detailed Breakdown */}
        <div
          role="tabpanel"
          aria-label={`${activePhase.title} details`}
          className="mt-6 rounded-2xl border border-[#e0dbd0] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-[#e6e2da] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-[#5b21b6] tabular-nums">
                Stage {activePhase.step} of 0{METHODOLOGY_PHASES.length} · {activePhase.timeframe}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111015]">
                {activePhase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#524e4a] sm:text-base">
                {activePhase.focus}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => prevId && setActivePhaseId(prevId)}
                disabled={!prevId}
                aria-label="Previous lifecycle stage"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#d6d0c4] bg-[#faf9f6] px-3 py-1.5 text-xs font-semibold text-[#111015] whitespace-nowrap shrink-0 transition-colors hover:border-[#111015] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => nextId && setActivePhaseId(nextId)}
                disabled={!nextId}
                aria-label="Next lifecycle stage"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#d6d0c4] bg-[#faf9f6] px-3 py-1.5 text-xs font-semibold text-[#111015] whitespace-nowrap shrink-0 transition-colors hover:border-[#111015] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Stage
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#524e4a] uppercase">
                Core Execution Steps
              </h4>
              <ul className="mt-3 space-y-3">
                {activePhase.activities.map((activity, idx) => (
                  <li
                    key={activity}
                    className="flex items-start gap-3 border-b border-[#f0ece4] pb-3 text-sm leading-relaxed text-[#2d2a27] last:border-b-0 last:pb-0"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#5b21b6] tabular-nums shrink-0">
                      {activePhase.step}.{idx + 1}
                    </span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-[#e6e2da] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-[#e6e2da] lg:pl-8 lg:pt-0">
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#524e4a] uppercase">
                  Tangible Client Deliverables
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activePhase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#111015]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5b21b6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#e6e2da] pt-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#524e4a] uppercase">
                  Stage Sign-Off Gate ({activeIndex + 1}/{METHODOLOGY_PHASES.length})
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111015]">
                  {activePhase.exitGate}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
