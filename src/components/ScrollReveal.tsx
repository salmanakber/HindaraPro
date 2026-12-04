import { type ReactNode, useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({ children, className = '', delayMs = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);

    const safetyTimer = window.setTimeout(() => {
      setVisible(true);
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollBodyEffects() {
  useEffect(() => {
    let rafId = 0;

    const updateScrollVars = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      document.documentElement.style.setProperty('--scroll-y', scrollY.toFixed(1));
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent"
    >
      <div className="scroll-progress-bar h-full w-full bg-gradient-to-r from-[#9C7BF9] via-[#744CEB] to-[#C4B5FD]" />
    </div>
  );
}

export function SectionScrollPattern({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Floating Pastel Lavender Aurora Ambient Waves */}
      <div
        className={`body-aurora-wave-a absolute ${
          flip ? '-top-24 -right-24' : '-top-24 -left-24'
        } h-[420px] w-[420px] rounded-full blur-2xl`}
      />
      <div
        className={`body-aurora-wave-b absolute ${
          flip ? '-bottom-28 -left-24' : '-bottom-28 -right-24'
        } h-[460px] w-[460px] rounded-full blur-2xl`}
      />

      {/* Animated Dot & Architectural Blueprint Grid with Scroll Parallax */}
      <div
        className="body-pattern-dots scroll-parallax-layer absolute -inset-16 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 90% 82% at 50% 50%, rgba(0,0,0,0.98) 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 82% at 50% 50%, rgba(0,0,0,0.98) 32%, transparent 100%)',
        }}
      />

      {/* Flowing Subtle Diagonal Architectural Trace Line */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full text-[#744CEB] opacity-40"
      >
        <path
          d={
            flip
              ? 'M-40 340 C 260 220, 520 390, 820 210 C 980 110, 1120 140, 1260 70'
              : 'M-40 90 C 240 210, 500 50, 780 220 C 960 330, 1110 260, 1260 330'
          }
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeDasharray="10 14"
          className="body-trace-path"
        />
      </svg>

      {/* Scroll-Driven Geometric Accent Ring (Left) */}
      <svg
        viewBox="0 0 280 280"
        fill="none"
        className={`body-pattern-geo-left absolute ${
          flip ? '-bottom-24 -left-20' : '-top-24 -left-20'
        } h-[280px] w-[280px] text-[#744CEB]`}
      >
        <circle
          cx="140"
          cy="140"
          r="112"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.35"
          strokeDasharray="6 8"
          className="body-trace-path"
        />
        <circle
          cx="140"
          cy="140"
          r="76"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="1.1"
        />
        <path
          d="M140 16v30M140 234v30M16 140h30M234 140h30"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      {/* Scroll-Driven Counter-Rotating Isometric Diamond & Ring (Right) */}
      <svg
        viewBox="0 0 300 300"
        fill="none"
        className={`body-pattern-geo-right absolute ${
          flip ? '-top-20 -right-24' : '-bottom-20 -right-24'
        } h-[300px] w-[300px] text-[#6E46F4]`}
      >
        <circle
          cx="150"
          cy="150"
          r="122"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1.25"
          strokeDasharray="10 10"
          className="body-trace-path"
        />
        <rect
          x="74"
          y="74"
          width="152"
          height="152"
          rx="28"
          transform="rotate(45 150 150)"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}

