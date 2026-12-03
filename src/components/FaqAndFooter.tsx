import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, FOUNDER_PROFILE } from '../data/portfolio';
import { BrandSunburstMark } from './Navbar';

interface FooterProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="body-pattern-dots scroll-parallax-layer pointer-events-none absolute -inset-8 opacity-40"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        {/* Centered Editorial FAQ Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6E46F4] uppercase">
            07 · Questions &amp; Engagement Details
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[15px] text-[#5B5572]">
            Clear answers about our AI engineering capabilities, mobile &amp; SaaS delivery, and
            working with {FOUNDER_PROFILE.studioName}.
          </p>
        </div>

        {/* Solvorry Single Bordered White Accordion Card */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-[#DFDAEE] bg-white shadow-[0_14px_40px_-20px_rgba(22,18,43,0.12)] divide-y divide-[#ECE8F6]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold text-[#16122B] transition-colors hover:bg-[#FAF9FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
                >
                  <span>{item.question}</span>
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isOpen ? 'bg-[#EFEBFD] text-[#6E46F4]' : 'text-[#5B5572]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#5B5572]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ currentPath, onNavigate }: FooterProps) {
  const handleAnchor = (hash: string) => {
    if (currentPath !== '/') {
      onNavigate('/', hash);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#5636C4] to-[#4324A8] pt-14 pb-8 text-sm text-white/85">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Left Zone: Brand Sunburst Logo + Bio */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <BrandSunburstMark className="h-8 w-8" />
              <span className="font-display">Hindara Labs</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
              Independent digital technology agency engineering AI agents, mobile apps, custom web
              platforms, and scalable SaaS products.
            </p>
          </div>

          {/* Center Zone: Direct Agency Contact & Hours */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <p className="font-display text-lg font-bold text-white">
                <a
                  href={`mailto:${FOUNDER_PROFILE.email}`}
                  className="hover:underline"
                >
                  {FOUNDER_PROFILE.email}
                </a>
              </p>
              <p className="mt-1 text-xs text-white/75">
                Mon–Fri · Direct Senior Engineering Support
              </p>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Direct Client Inquiries &amp; Proposals
              </p>
              <p className="mt-0.5 text-xs text-white/75">
                100% Client IP Ownership · Weekly Staging Drops
              </p>
            </div>
          </div>

          {/* Right Zone: Agency Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white/70">
              Explore Agency
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium">
              <li>
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects');
                  }}
                  className="hover:text-white hover:underline"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="hover:text-white hover:underline"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog');
                  }}
                  className="hover:text-white hover:underline"
                >
                  Insights
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="hover:text-white hover:underline"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#hire-me"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor('#hire-me');
                  }}
                  className="hover:text-white hover:underline"
                >
                  Start a Project
                </a>
              </li>
              <li>
                <a
                  href={FOUNDER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Hairline Legal, Product Suite & Copyright Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/75 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Hindara Labs. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://tidyflowapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              TidyFlow
            </a>
            <a
              href="https://slotwise.hindaralabs.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              SlotWise
            </a>
            <a
              href="https://agent.tidyflowapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              tidyAgent
            </a>
            <a
              href="https://sync.tidyflowapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              TidySync
            </a>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="hover:text-white hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-white hover:underline"
            >
              Terms Of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
