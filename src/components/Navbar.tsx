import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/portfolio';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

const NAV_LINKS: Array<{ label: string; path: string; hash?: string }> = [
  { label: 'Projects', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/', hash: '#portfolio' },
  { label: 'Insights', path: '/blog' },
  { label: 'About', path: '/about' },
];

export function BrandSunburstMark({ className = 'h-8 w-8' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={FOUNDER_PROFILE.lightLogoPath}
        alt=""
        aria-hidden="true"
        onError={() => setImgFailed(true)}
        className={`${className} object-contain drop-shadow-[0_4px_12px_rgba(166,136,250,0.48)]`}
      />
    );
  }

  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <circle cx="18" cy="18" r="6" fill="#A688FA" />
      <g stroke="#C6B4FC" strokeWidth="2.4" strokeLinecap="round">
        <line x1="18" y1="3.5" x2="18" y2="8.5" />
        <line x1="18" y1="27.5" x2="18" y2="32.5" />
        <line x1="3.5" y1="18" x2="8.5" y2="18" />
        <line x1="27.5" y1="18" x2="32.5" y2="18" />
      </g>
    </svg>
  );
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string, hash?: string) => {
    setMobileOpen(false);
    if (path === '/' && hash && currentPath === '/') {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#150C34]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        {/* Zone 1: Brand Wordmark + Attached Light Glossy Ribbon Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[17px] font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A7BFF]"
        >
          <BrandSunburstMark className="h-8 w-8 shrink-0" />
          <span className="font-display">Hindara Labs</span>
        </a>

        {/* Zone 2: Centered Clean Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => {
            const href = link.hash ? `${link.path}${link.hash}` : link.path;
            const isCurrentRoute =
              !link.hash &&
              (currentPath === link.path ||
                (link.path === '/blog' && currentPath.startsWith('/blog/')));
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.path, link.hash);
                }}
                aria-current={isCurrentRoute ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A7BFF] ${
                  isCurrentRoute ? 'font-semibold text-white' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Let's Talk Outline Pill CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#hire-me"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/', '#hire-me');
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:border-[#9A7BFF] hover:bg-[#6E46F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7BFF]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7BFF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#1B1142] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const href = link.hash ? `${link.path}${link.hash}` : link.path;
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path, link.hash);
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/#hire-me"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/', '#hire-me');
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#7C56F7] px-4 text-sm font-semibold text-white hover:bg-[#6E46F4]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
