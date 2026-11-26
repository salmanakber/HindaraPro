import { type CSSProperties, type MouseEvent, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { FOUNDER_PROFILE, STUDIO_RATING_SUMMARY } from '../data/portfolio';

interface HeroProps {
  onNavigate?: (path: string, hash?: string) => void;
}

const AGENCY_DISCIPLINES = [
  'Custom Web & SaaS Platforms',
  'Shopify Plus Commerce',
  'iOS & Android Mobile',
  'Webflow · Wix · Shopify AI',
  'Product Design Systems',
];

export function Hero({ onNavigate }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--hero-mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--hero-my', `${y.toFixed(1)}%`);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handlePointerMove}
      style={{ '--hero-mx': '62%', '--hero-my': '38%' } as CSSProperties}
      className="relative overflow-hidden border-b border-[#e6e2da] bg-[#faf9f6] pt-8 pb-12 sm:pt-10 sm:pb-14"
    >
      {/* Animated Architectural Backdrop & Pointer-Reactive Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Masked Subtle Architectural Grid */}
        <div
          className="hero-arch-grid absolute inset-0 opacity-75"
          style={{
            maskImage:
              'radial-gradient(ellipse 80% 75% at 50% 42%, rgba(0,0,0,0.9) 25%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 75% at 50% 42%, rgba(0,0,0,0.9) 25%, transparent 100%)',
          }}
        />

        {/* Soft Drifting Ambient Orbs */}
        <div
          className="hero-orb-primary absolute -top-24 -right-20 h-[440px] w-[440px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, rgba(91, 33, 182, 0.05) 50%, transparent 75%)',
          }}
        />
        <div
          className="hero-orb-secondary absolute -bottom-28 -left-24 h-[400px] w-[400px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(217, 179, 130, 0.22) 0%, rgba(235, 224, 206, 0.12) 55%, transparent 78%)',
          }}
        />

        {/* Pointer-Responsive Subtle Silk Highlight */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(560px circle at var(--hero-mx) var(--hero-my), rgba(91, 33, 182, 0.085), transparent 65%)',
          }}
        />

        {/* Kinetic Fine Architectural Grid Beams */}
        <div className="hero-beam-x absolute top-[24%] left-0 h-px w-56 bg-gradient-to-r from-transparent via-[#5b21b6]/45 to-transparent" />
        <div className="hero-beam-x absolute top-[68%] left-0 h-px w-64 bg-gradient-to-r from-transparent via-[#111015]/25 to-transparent [animation-delay:4.2s]" />
        <div className="hero-beam-y absolute top-0 left-[48%] h-44 w-px bg-gradient-to-b from-transparent via-[#5b21b6]/35 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Digital Agency Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-[#524e4a] uppercase">
                Hindara Labs · Digital Product &amp; Engineering Agency
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#111015]"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.45rem)', lineHeight: 1.06 }}
              >
                Digital products, storefronts, and software{' '}
                <span className="font-editorial text-[#5b21b6]">
                  engineered to perform.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#45413d] sm:text-[17px]">
                Hindara Labs is a full-service software and digital product agency helping ambitious
                brands and founders build custom web platforms, Shopify &amp; e-commerce stores,
                iOS &amp; Android mobile apps, cloud backends, and AI workflows.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#hire-me"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#111015] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5b21b6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
                >
                  Start a Project
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#client-work"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#d6d0c4] bg-white/90 px-5 py-3 text-sm font-semibold text-[#111015] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111015] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
                >
                  Explore Client Work
                </a>
                {onNavigate && (
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/blog');
                    }}
                    className="inline-flex min-h-[46px] items-center gap-1.5 px-2 text-sm font-semibold text-[#5b21b6] whitespace-nowrap shrink-0 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6]"
                  >
                    Read Insights
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-9 border-t border-[#e6e2da] pt-5">
              <p className="font-mono text-[11px] font-medium tracking-wider text-[#524e4a] uppercase">
                Core Agency Practice Areas
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-medium text-[#2d2a27]">
                {AGENCY_DISCIPLINES.map((discipline, idx) => (
                  <span key={discipline} className="inline-flex items-center gap-2.5">
                    <span>{discipline}</span>
                    {idx < AGENCY_DISCIPLINES.length - 1 && (
                      <span aria-hidden="true" className="text-[#cbc4b8]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Bespoke Architectural Digital Agency Studio Visual */}
          <div className="flex flex-col lg:col-span-6">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#dfd9cd] bg-white shadow-[0_18px_48px_-22px_rgba(17,16,21,0.18)] transition-all duration-300 hover:border-[#c8bedd] hover:shadow-[0_24px_60px_-20px_rgba(91,33,182,0.18)]">
              <div className="relative flex-1 overflow-hidden bg-[#141418]">
                {!heroImgFailed ? (
                  <img
                    src={FOUNDER_PROFILE.heroStudioImagePath}
                    alt={FOUNDER_PROFILE.heroStudioImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full min-h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col justify-between bg-[#141418] p-8 text-white">
                    <p className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
                      Hindara Labs Agency
                    </p>
                    <p className="font-display text-2xl font-bold leading-snug">
                      Full-stack web engineering, commerce platforms, cloud APIs &amp; mobile apps.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 border-t border-[#e6e2da] bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-sm font-bold text-[#111015]">
                    Full-Service Digital Engineering Agency
                  </p>
                  <p className="mt-0.5 text-xs text-[#524e4a]">
                    Weekly staging builds · Full IP &amp; GitHub ownership
                  </p>
                </div>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111015] whitespace-nowrap shrink-0 hover:text-[#5b21b6]"
                >
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span>
                    {STUDIO_RATING_SUMMARY.ratingValue} ({STUDIO_RATING_SUMMARY.reviewCount} reviews)
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Digital Agency Proof Strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#e6e2da] pt-7 md:grid-cols-4">
          <div>
            <p className="font-mono text-2xl leading-none font-semibold text-[#111015] tabular-nums sm:text-3xl">
              40+
            </p>
            <p className="mt-2 text-sm font-medium text-[#524e4a]">
              Client Platforms &amp; Storefronts
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl leading-none font-semibold text-[#111015] tabular-nums sm:text-3xl">
              Full-Stack
            </p>
            <p className="mt-2 text-sm font-medium text-[#524e4a]">
              Web · Mobile · Shopify · Cloud · AI
            </p>
          </div>
          <div>
            <a href="#reviews" className="group inline-block">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-2xl leading-none font-semibold text-[#111015] tabular-nums sm:text-3xl">
                  {STUDIO_RATING_SUMMARY.ratingValue}
                </span>
                <Star className="h-5 w-5 fill-amber-500 text-amber-500" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm font-medium text-[#524e4a] group-hover:text-[#5b21b6] group-hover:underline">
                {STUDIO_RATING_SUMMARY.reviewCount} Verified 5-Star Reviews
              </p>
            </a>
          </div>
          <div>
            <p className="font-display text-xl leading-none font-bold tracking-tight text-[#111015] sm:text-[23px]">
              Dedicated Team
            </p>
            <p className="mt-2 text-sm font-medium text-[#524e4a]">
              Design, Engineering &amp; Launch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
