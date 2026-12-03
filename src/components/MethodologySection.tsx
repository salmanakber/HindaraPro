import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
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
      className="relative scroll-mt-20 overflow-hidden bg-[#F7F5FC] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="body-pattern-dots scroll-parallax-layer pointer-events-none absolute -inset-8 opacity-40"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, black 25%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6E46F4] uppercase">
              05 · 0 → 1 Product Development Lifecycle
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
              Our Agency Methodology
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5B5572]">
              Every AI system, SaaS platform, and mobile application moves through five disciplined
              stages—from architectural discovery through zero-downtime deployment.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartDiscovery}
            className="btn-agency-primary inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-6 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
          >
            Start 0 → 1 Discovery Brief
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Unified Architectural 5-Stage Milestone Container */}
        <div className="mt-10 overflow-hidden rounded-[24px] border border-[#DFDAEE] bg-white shadow-[0_18px_48px_-22px_rgba(22,18,43,0.14)]">
          {/* Top Connected Horizontal Stepper Rail */}
          <div
            role="tablist"
            aria-label="0 to 1 product development lifecycle stages"
            className="grid grid-cols-1 divide-y divide-[#ECE8F6] border-b border-[#ECE8F6] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x"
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
                  className={`relative flex flex-col justify-between p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4] ${
                    isActive
                      ? 'bg-[#FAF8FF]'
                      : 'bg-white hover:bg-[#FAF9FE]'
                  }`}
                >
                  {/* Active Top Architectural Indicator Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] transition-opacity ${
                      isActive ? 'bg-[#6E46F4] opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div>
                    <div className="flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums">
                      <span
                        className={
                          isActive ? 'font-bold text-[#6E46F4]' : 'font-semibold text-[#5B5572]'
                        }
                      >
                        Step {phase.step}
                      </span>
                      <span className="text-[11px] text-[#7D7698]">{phase.timeframe}</span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-[#16122B]">
                      {phase.shortTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B5572]">
                      {phase.summary}
                    </p>
                  </div>
                  <p
                    className={`mt-3 font-mono text-[11px] font-semibold ${
                      isActive ? 'text-[#6E46F4]' : 'text-[#8E87A8]'
                    }`}
                  >
                    {isActive ? 'Active stage' : 'Inspect →'}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Execution Breakdown */}
          <div
            role="tabpanel"
            aria-label={`${activePhase.title} details`}
            className="p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 border-b border-[#ECE8F6] pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-semibold text-[#6E46F4] tabular-nums">
                  Stage {activePhase.step} of 0{METHODOLOGY_PHASES.length} · {activePhase.timeframe}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16122B]">
                  {activePhase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B5572] sm:text-base">
                  {activePhase.focus}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => prevId && setActivePhaseId(prevId)}
                  disabled={!prevId}
                  aria-label="Previous lifecycle stage"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#DFDAEE] bg-[#F7F5FC] px-4 py-1.5 text-xs font-semibold text-[#16122B] whitespace-nowrap shrink-0 transition-colors hover:border-[#8C6BF8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => nextId && setActivePhaseId(nextId)}
                  disabled={!nextId}
                  aria-label="Next lifecycle stage"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#DFDAEE] bg-[#F7F5FC] px-4 py-1.5 text-xs font-semibold text-[#16122B] whitespace-nowrap shrink-0 transition-colors hover:border-[#8C6BF8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next Stage
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#5B5572] uppercase">
                  Core Execution Steps
                </h4>
                <ul className="mt-3 space-y-3">
                  {activePhase.activities.map((activity, idx) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 border-b border-[#F2EFFA] pb-3 text-sm leading-relaxed text-[#16122B] last:border-b-0 last:pb-0"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#6E46F4] tabular-nums shrink-0">
                        {activePhase.step}.{idx + 1}
                      </span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-[#ECE8F6] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-[#ECE8F6] lg:pl-8 lg:pt-0">
                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[#5B5572] uppercase">
                    Tangible Client Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activePhase.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#16122B]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#ECE8F6] pt-4">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#5B5572] uppercase">
                    Stage Sign-Off Gate ({activeIndex + 1}/{METHODOLOGY_PHASES.length})
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#16122B]">
                    {activePhase.exitGate}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
