import { type CSSProperties, type MouseEvent, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDER_PROFILE, PARTNER_PLATFORMS } from '../data/portfolio';

interface HeroProps {
  onNavigate?: (path: string, hash?: string) => void;
}

function PartnerBrandGlyph({ id }: { id: (typeof PARTNER_PLATFORMS)[number]['id'] }) {
  const cls = 'h-5 w-5 shrink-0 text-[#6F6889]';
  switch (id) {
    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M18.6 6.2c-.1-.5-.5-.8-1-.8h-1.4c-.3-1.7-1.6-3-3.4-3-1.9 0-3.2 1.3-3.5 3H7.8c-.5 0-.9.3-1 .8L5 19.6c-.1.7.4 1.4 1.2 1.4h11.6c.8 0 1.3-.7 1.2-1.4L18.6 6.2ZM12.8 4c.9 0 1.6.6 1.8 1.4h-3.7c.3-.8 1-1.4 1.9-1.4Z" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={cls}>
          <path d="M6.5 14.5a3.5 3.5 0 0 1-.4-6.96 5 5 0 0 1 9.68-1.17A4 4 0 0 1 18.5 14.5Z" />
          <path d="M4 18.5c4.5 2.5 11.5 2.5 16 0" strokeLinecap="round" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M9 8.5v7M9 8.5l6.5 8M15 8.5v5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'stripe':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M7 10.5h10M7 14h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'react-native':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={cls}>
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'webflow':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true" className={cls}>
          <path d="M4 7l3.2 10L11 9.5l3 7.5L20 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'postgres':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" className={cls}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11" />
          <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
        </svg>
      );
  }
}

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
    <div className="bg-white">
      <section
        id="top"
        ref={heroRef}
        onMouseMove={handlePointerMove}
        style={{ '--hero-mx': '50%', '--hero-my': '38%' } as CSSProperties}
        className="relative overflow-hidden bg-gradient-to-b from-[#140B33] via-[#311874] to-[#6E49EC] pt-7 pb-12 sm:pt-9 sm:pb-14"
      >
        {/* Subtle Animated Architectural Mesh, Radial Amethyst Aurora & Pointer Spotlight */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="hero-mesh-grid absolute inset-0 opacity-50"
            style={{
              maskImage:
                'radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.95) 25%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.95) 25%, transparent 100%)',
            }}
          />

          <div
            className="hero-orb-primary absolute -top-28 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(140, 107, 248, 0.42) 0%, rgba(110, 70, 244, 0.14) 55%, transparent 78%)',
            }}
          />
          <div
            className="hero-orb-secondary absolute bottom-24 -right-24 h-[360px] w-[360px] rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(176, 152, 255, 0.34) 0%, rgba(72, 40, 173, 0.08) 58%, transparent 80%)',
            }}
          />

          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(620px circle at var(--hero-mx) var(--hero-my), rgba(174, 148, 255, 0.16), transparent 65%)',
            }}
          />

          <div className="hero-stream-beam absolute top-[20%] left-0 h-px w-64 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div className="hero-stream-beam absolute top-[44%] left-0 h-px w-72 bg-gradient-to-r from-transparent via-[#B79CFF]/40 to-transparent [animation-delay:4.2s]" />
        </div>

        {/* Clean Curved Pure White Transition Arc Anchoring the Framed Showcase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 165"
            preserveAspectRatio="none"
            className="block h-[110px] w-full sm:h-[220px]"
          >
            <path
              d="M0,12 Q720,148 1440,12 L1440,165 L0,165 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6">
          {/* Editorial Display Hero */}
          <div className="mx-auto max-w-3xl text-center">
            <h1
              className="font-display font-bold tracking-[-0.03em] text-white"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.5rem)', lineHeight: 1.07 }}
            >
              Engineering Your
              <br className="hidden sm:inline" /> Digital Future With AI
            </h1>

            <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#DCD5F6] sm:text-base">
              Hindara Labs engineers production AI agents, multi-tenant SaaS platforms, iOS &amp;
              Android apps, and enterprise API integrations—built for speed, cost predictability,
              and 100% repository ownership.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#hire-me"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/', '#hire-me');
                  }
                }}
                className="btn-agency-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-8 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Started
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Positioned With Clear Separation Below CTA So Full Frame Border & Dual Lavender Depth Plates Rest Cleanly Over White */}
          <div
            id="hero-showcase-frame"
            className="relative mx-auto mt-10 max-w-[650px] sm:mt-12"
          >
            <div className="relative z-10 overflow-hidden rounded-[26px] border-[8px] border-[#9676FA] bg-[#140B30] ring-1 ring-white/25 shadow-[0_32px_72px_-16px_rgba(22,13,53,0.42)]">
              {!heroImgFailed ? (
                <img
                  src={FOUNDER_PROFILE.heroStudioImagePath}
                  alt={FOUNDER_PROFILE.heroStudioImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col justify-between bg-[#160D35] p-8 text-white">
                  <p className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">
                    Hindara Labs Agency Showcase
                  </p>
                  <p className="font-display text-2xl font-bold leading-snug">
                    AI Agents, SaaS Platforms, Mobile Apps &amp; Enterprise Integrations.
                  </p>
                </div>
              )}
            </div>

            {/* Dual Layered Lavender Bottom Depth Plates Framing Lower Border Edge */}
            <div
              aria-hidden="true"
              className="mx-auto -mt-1.5 h-3.5 w-[90%] rounded-b-[22px] bg-[#C5B4FB]"
            />
            <div
              aria-hidden="true"
              className="mx-auto -mt-0.5 h-3.5 w-[82%] rounded-b-[18px] bg-[#E3DAFE] shadow-[0_14px_30px_-10px_rgba(110,70,244,0.28)]"
            />
          </div>
        </div>
      </section>

      {/* Auto-Scrolling Monochrome Partner Technology Carousel on Pure White */}
      <div
        aria-label="Core platforms and ecosystem technologies"
        className="border-b border-[#EFEBF8] bg-white py-9 sm:py-11"
      >
        <div
          className="partner-marquee-viewport relative mx-auto max-w-6xl overflow-hidden px-4 sm:px-6"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div className="partner-marquee-track items-center gap-12 sm:gap-16">
            {PARTNER_PLATFORMS.map((partner) => (
              <div
                key={`p1-${partner.id}`}
                className="flex shrink-0 items-center gap-2.5 text-[#6E6885] opacity-75 transition-opacity hover:opacity-100"
              >
                <PartnerBrandGlyph id={partner.id} />
                <span className="font-display text-[17px] font-bold tracking-tight whitespace-nowrap sm:text-[18px]">
                  {partner.name}
                </span>
              </div>
            ))}
            {PARTNER_PLATFORMS.map((partner) => (
              <div
                key={`p2-${partner.id}`}
                aria-hidden="true"
                className="flex shrink-0 items-center gap-2.5 text-[#6E6885] opacity-75 transition-opacity hover:opacity-100"
              >
                <PartnerBrandGlyph id={partner.id} />
                <span className="font-display text-[17px] font-bold tracking-tight whitespace-nowrap sm:text-[18px]">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
