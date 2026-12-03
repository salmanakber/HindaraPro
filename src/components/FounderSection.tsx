import { useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { FOUNDER_PROFILE, STUDIO_RATING_SUMMARY } from '../data/portfolio';

interface FounderSectionProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function FounderSection({ onNavigate }: FounderSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="founder"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24"
    >
      {/* Subtle Drifting Architectural Dot Pattern */}
      <div
        aria-hidden="true"
        className="body-pattern-dots scroll-parallax-layer pointer-events-none absolute -inset-8 opacity-35"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Agency Narrative + Tasteful Founder & Leadership Note */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#6E46F4] uppercase">
              01 · About Hindara Labs
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
              An Engineering &amp; AI Studio Built Around Production Craft
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#5B5572] sm:text-base">
              {FOUNDER_PROFILE.bioLead}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5B5572] sm:text-base">
              {FOUNDER_PROFILE.bioExtended}
            </p>

            {/* Tasteful Founder & Team Introduction Block */}
            <div className="mt-6 border-t border-[#ECE8F6] pt-5">
              <p className="text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
                Studio Leadership
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F3959]">
                Led by{' '}
                <strong className="font-semibold text-[#16122B]">
                  {FOUNDER_PROFILE.founderNote.name}
                </strong>{' '}
                ({FOUNDER_PROFILE.founderNote.title}) alongside Hindara Labs&apos; dedicated squads
                of AI engineers, full-stack web architects, mobile specialists, and product designers.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#hire-me"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#hire-me');
                }}
                className="btn-agency-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="btn-agency-outline inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                Meet the Team &amp; Principles
              </a>
            </div>
          </div>

          {/* Right Column: Clean Rounded Team Photo + Crisp Client Review Credential */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-[#ECE8F6] bg-[#F7F5FC] shadow-[0_24px_56px_-22px_rgba(22,18,43,0.14)]">
              {!imgFailed ? (
                <img
                  src={FOUNDER_PROFILE.aboutTeamImagePath}
                  alt={FOUNDER_PROFILE.aboutTeamImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#EFEBFD] p-8 text-center">
                  <span className="font-display text-4xl font-bold text-[#6E46F4]">
                    Hindara Labs
                  </span>
                  <p className="mt-2 text-sm text-[#5B5572]">
                    International AI, SaaS &amp; Custom Software Agency
                  </p>
                </div>
              )}
            </div>

            {/* Clean Architectural Client Rating Credential */}
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#E8E4F3] bg-white px-5 py-3.5 shadow-[0_18px_42px_-12px_rgba(22,18,43,0.16)] sm:absolute sm:bottom-5 sm:-left-6 sm:mt-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEBFD] text-[#6E46F4]">
                <Star className="h-5 w-5 fill-[#7C56F7] text-[#7C56F7]" aria-hidden="true" />
              </div>
              <div className="pr-1">
                <p className="font-display text-sm font-bold leading-tight text-[#16122B] tabular-nums">
                  {STUDIO_RATING_SUMMARY.ratingValue} / 5.0 Client Rating
                </p>
                <p className="text-[11px] font-medium text-[#5B5572] tabular-nums">
                  {STUDIO_RATING_SUMMARY.reviewCount} Verified Agency Reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
