import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { FOUNDER_PROFILE, SAAS_VENTURES } from '../data/portfolio';

const SUITE_PRODUCTS = SAAS_VENTURES.filter((v) =>
  ['tidyflow', 'slotwise', 'tidyagent', 'tidysync'].includes(v.id)
);

function ProductLegalRegistry() {
  return (
    <section className="space-y-4">
      <h2 className="font-display text-xl font-bold text-[#16122B]">
        Product Suite Legal Directory
      </h2>
      <p className="text-sm leading-relaxed text-[#5B5572]">
        Each proprietary software platform engineered and operated by Hindara Labs maintains its own
        product-level terms, data handling disclosures, and support contacts:
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SUITE_PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5E0F3] bg-[#FAF9FE] p-5"
          >
            <div>
              <div className="flex items-center gap-3">
                {product.logoPath && (
                  <img
                    src={product.logoPath}
                    alt={product.logoAlt ?? `${product.name} logo`}
                    className="h-10 w-10 shrink-0 rounded-xl border border-[#E5E0F3] bg-white object-contain p-1"
                  />
                )}
                <div>
                  <h3 className="font-display text-base font-bold text-[#16122B]">
                    {product.name}
                  </h3>
                  <p className="text-xs font-medium text-[#6E46F4]">
                    {product.legalInfo?.entity ?? FOUNDER_PROFILE.studioName}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5B5572]">
                {product.legalInfo?.notes}
              </p>
            </div>
            <div className="mt-3.5 border-t border-[#E8E3F5] pt-3 text-xs">
              <p className="font-medium text-[#16122B]">{product.legalInfo?.copyright}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 font-semibold text-[#6E46F4]">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:underline"
                >
                  Product Site
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                {product.legalInfo?.privacyUrl && (
                  <a
                    href={product.legalInfo.privacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Privacy Policy ↗
                  </a>
                )}
                {product.legalInfo?.termsUrl && (
                  <a
                    href={product.legalInfo.termsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Terms ↗
                  </a>
                )}
                {product.legalInfo?.contactUrl && (
                  <a
                    href={product.legalInfo.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Contact ↗
                  </a>
                )}
                {product.legalInfo?.contactEmail && (
                  <a
                    href={`mailto:${product.legalInfo.contactEmail}`}
                    className="text-[#5B5572] hover:underline"
                  >
                    {product.legalInfo.contactEmail}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface LegalPageProps {
  onNavigate: (path: string) => void;
  onOpenCookieSettings?: () => void;
}

export function PrivacyPolicyPage({ onNavigate, onOpenCookieSettings }: LegalPageProps) {
  return (
    <article className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs
        </a>

        <header className="mt-6 border-b border-[#ECE8F6] pb-8">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#6E46F4] uppercase">
            Legal &amp; Compliance · Hindara Labs
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#16122B] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#5B5572]">
            Effective Date: November 18, 2026 · Controller: {FOUNDER_PROFILE.studioName} (
            {FOUNDER_PROFILE.primaryName})
          </p>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-[#433D5B]">
          <section className="rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              1. Scope &amp; Data Controller
            </h2>
            <p className="mt-3">
              This Privacy Policy describes how <strong>Hindara Labs</strong>, founded and
              operated by <strong>{FOUNDER_PROFILE.primaryName}</strong>, collects, uses,
              and safeguards information submitted through <strong>hindaralabs.com</strong>.
              Each standalone SaaS product owned by Hindara Labs (TidyFlow, TidyAgent,
              TidySync, StockSentry, AfterSale OS, and SlotWise) also maintains its own
              product-specific privacy notice governing workspace and merchant data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              2. Information You Provide
            </h2>
            <p>
              When you submit a project brief or hire inquiry via our website or send an
              email to{' '}
              <a
                href={`mailto:${FOUNDER_PROFILE.email}`}
                className="font-semibold text-[#6E46F4] hover:underline"
              >
                {FOUNDER_PROFILE.email}
              </a>
              , we collect the contact and project details you voluntarily provide:
            </p>
            <ul className="list-disc space-y-1.5 pl-6 text-sm sm:text-base">
              <li>Your name and work or personal email address.</li>
              <li>Company, brand, or venture name (if provided).</li>
              <li>Selected engagement track, target timeline, budget range, and scope notes.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              3. How We Use Inquiry Information
            </h2>
            <p>
              Information submitted through our Hire Brief workflow is used strictly to
              review your software requirements, prepare technical architecture proposals,
              and communicate with you regarding prospective engagements. Hindara Labs does
              not sell, rent, or trade your personal information to third parties or data
              brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              4. Cookies, Preferences &amp; Third-Party Links
            </h2>
            <p>
              This agency website operates without invasive cross-site advertising trackers.
              You can review or update your consent for essential storage, performance analytics,
              and functional preferences at any time. Clicking outbound links to Hindara Labs
              SaaS products, the Shopify App Store, or LinkedIn directs you to external services
              governed by their respective privacy policies.
            </p>
            {onOpenCookieSettings && (
              <div>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="btn-agency-outline inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-xs font-semibold"
                >
                  Manage Cookie Preferences
                </button>
              </div>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              5. Data Retention &amp; Your Rights
            </h2>
            <p>
              We retain project inquiry records only for as long as needed to respond to
              your request or maintain active business records. You may request access,
              correction, or deletion of your inquiry data at any time by contacting{' '}
              <a
                href={`mailto:${FOUNDER_PROFILE.email}`}
                className="font-semibold text-[#6E46F4] hover:underline"
              >
                {FOUNDER_PROFILE.email}
              </a>
              .
            </p>
          </section>

          <ProductLegalRegistry />

          <div className="cosmic-banner-bg flex flex-wrap items-center justify-between gap-4 rounded-[24px] p-6 text-white sm:p-8">
            <div>
              <h2 className="font-display text-lg font-bold">Privacy Questions?</h2>
              <p className="mt-1 text-sm text-[#D8D0F4]">
                Contact {FOUNDER_PROFILE.studioName} directly regarding privacy or GDPR data requests.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${FOUNDER_PROFILE.email}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#16122B] hover:bg-[#EFEBFD]"
              >
                <Mail className="h-4 w-4 text-[#6E46F4]" aria-hidden="true" />
                {FOUNDER_PROFILE.email}
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="inline-flex min-h-[42px] items-center rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
              >
                Read Terms of Service →
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function TermsOfServicePage({ onNavigate }: LegalPageProps) {
  return (
    <article className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs
        </a>

        <header className="mt-6 border-b border-[#ECE8F6] pb-8">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#6E46F4] uppercase">
            Legal &amp; Governance · Hindara Labs
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#16122B] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-[#5B5572]">
            Effective Date: November 18, 2026 · Operated by {FOUNDER_PROFILE.studioName} (
            {FOUNDER_PROFILE.primaryName})
          </p>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-[#433D5B]">
          <section className="rounded-[22px] border border-[#E5E0F3] bg-[#F7F5FC] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3">
              By accessing <strong>hindaralabs.com</strong>, you agree to these Terms of
              Service governing the Hindara Labs agency showcase website, founded and
              operated by <strong>{FOUNDER_PROFILE.primaryName}</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              2. Intellectual Property &amp; Software Ownership
            </h2>
            <p>
              All trademarks, brand marks, visual renders, copy, and software references
              displayed on this site—including <strong>Hindara Labs</strong>,{' '}
              <strong>TidyFlow</strong>, <strong>TidyAgent</strong>,{' '}
              <strong>TidySync</strong>, <strong>StockSentry</strong>,{' '}
              <strong>AfterSale OS</strong>, and <strong>SlotWise</strong>—are owned by
              Hindara Labs. Client project codebases created under paid engagements are
              assigned 100% to the client under the signed Statement of Work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              3. Client Engagements &amp; Project Briefs
            </h2>
            <p>
              Submitting a project brief through our website initiates a non-binding project
              inquiry. All custom AI builds, SaaS systems, mobile apps, and API
              integrations are governed exclusively by a separate written Statement of Work
              (SOW) or Master Services Agreement signed by both parties prior to kickoff.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              4. External Product Platforms
            </h2>
            <p>
              Individual Hindara Labs SaaS products operate on their own product domains
              and include dedicated subscription terms, acceptable use policies, and
              service-level documentation specific to those applications.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#16122B]">
              5. Disclaimer &amp; Limitation of Liability
            </h2>
            <p>
              This agency website is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
              basis for informational and inquiry purposes. To the fullest extent permitted by law,
              Hindara Labs and {FOUNDER_PROFILE.primaryName} disclaim liability for any
              indirect or incidental damages arising from use of this informational site.
            </p>
          </section>

          <ProductLegalRegistry />

          <div className="cosmic-banner-bg flex flex-wrap items-center justify-between gap-4 rounded-[24px] p-6 text-white sm:p-8">
            <div>
              <h2 className="font-display text-lg font-bold">Need Clarification?</h2>
              <p className="mt-1 text-sm text-[#D8D0F4]">
                Reach out directly regarding commercial terms or custom build agreements.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${FOUNDER_PROFILE.email}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#16122B] hover:bg-[#EFEBFD]"
              >
                <Mail className="h-4 w-4 text-[#6E46F4]" aria-hidden="true" />
                {FOUNDER_PROFILE.email}
              </a>
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy');
                }}
                className="inline-flex min-h-[42px] items-center rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
              >
                Read Privacy Policy →
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
