import { useEffect, useState } from 'react';
import { Check, Cookie, SlidersHorizontal, X } from 'lucide-react';
import {
  DEFAULT_COOKIE_PREFERENCES,
  createConsentRecord,
  summarizeConsentStatus,
  type CookiePreferences,
  type StoredCookieConsent,
} from '../utils/cookieConsent';

interface CookieConsentBannerProps {
  consent: StoredCookieConsent | null;
  isOpen: boolean;
  onSaveConsent: (record: StoredCookieConsent) => void;
  onDismissWithoutSaving?: () => void;
  onNavigatePrivacy: () => void;
}

export function CookieConsentBanner({
  consent,
  isOpen,
  onSaveConsent,
  onDismissWithoutSaving,
  onNavigatePrivacy,
}: CookieConsentBannerProps) {
  const [showCustomize, setShowCustomize] = useState(false);
  const [draft, setDraft] = useState<CookiePreferences>(
    consent?.preferences ?? DEFAULT_COOKIE_PREFERENCES
  );

  useEffect(() => {
    setDraft(consent?.preferences ?? DEFAULT_COOKIE_PREFERENCES);
  }, [consent, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleAcceptAll = () => {
    onSaveConsent(createConsentRecord('all'));
    setShowCustomize(false);
  };

  const handleEssentialOnly = () => {
    onSaveConsent(createConsentRecord('essential'));
    setShowCustomize(false);
  };

  const handleSaveCustom = () => {
    onSaveConsent(
      createConsentRecord('custom', {
        analytics: draft.analytics,
        functional: draft.functional,
      })
    );
    setShowCustomize(false);
  };

  return (
    <aside
      aria-label="Cookie preferences and privacy consent"
      data-testid="cookie-consent-banner"
      className="fixed right-3 bottom-[74px] left-3 z-40 sm:right-auto sm:bottom-5 sm:left-5 sm:w-full sm:max-w-[440px]"
    >
      <div className="overflow-hidden rounded-[22px] border border-[#E2DCF3] bg-white/95 shadow-[0_24px_60px_-14px_rgba(22,13,53,0.28)] backdrop-blur-md">
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFEBFD] text-[#6E46F4]">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-[#16122B]">
                  Cookie &amp; Privacy Preferences
                </h2>
                {consent && (
                  <p className="text-[11px] font-medium text-[#6E46F4]">
                    Current: {summarizeConsentStatus(consent)}
                  </p>
                )}
              </div>
            </div>

            {consent && onDismissWithoutSaving && (
              <button
                type="button"
                onClick={() => {
                  setShowCustomize(false);
                  onDismissWithoutSaving();
                }}
                aria-label="Close cookie preferences"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5B5572] transition-colors hover:bg-[#F7F5FC] hover:text-[#16122B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[#5B5572]">
            Hindara Labs uses strictly necessary storage to keep navigation and project brief forms
            reliable. Optional preferences help remember your assistant language and measure site
            speed—with zero third-party ad tracking.{' '}
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePrivacy();
              }}
              className="font-semibold text-[#6E46F4] hover:underline"
            >
              Privacy Policy
            </a>
          </p>

          {showCustomize && (
            <div className="mt-3.5 space-y-2.5 border-t border-[#ECE8F6] pt-3.5">
              <div className="flex items-start justify-between gap-3 rounded-xl bg-[#FAF9FE] px-3 py-2.5">
                <div>
                  <p className="font-display text-xs font-bold text-[#16122B]">
                    Strictly Necessary
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#5B5572]">
                    Required for navigation, form security, and saving your privacy choice.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold text-[#6E46F4]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Always On
                </span>
              </div>

              <label
                htmlFor="cookie-toggle-analytics"
                className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#ECE8F6] px-3 py-2.5 transition-colors hover:bg-[#FAF9FE]"
              >
                <div>
                  <span className="block font-display text-xs font-bold text-[#16122B]">
                    Performance Analytics
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-[#5B5572]">
                    Aggregated telemetry helping us keep pages fast and bug-free.
                  </span>
                </div>
                <input
                  id="cookie-toggle-analytics"
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, analytics: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-[#6E46F4]"
                />
              </label>

              <label
                htmlFor="cookie-toggle-functional"
                className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#ECE8F6] px-3 py-2.5 transition-colors hover:bg-[#FAF9FE]"
              >
                <div>
                  <span className="block font-display text-xs font-bold text-[#16122B]">
                    Functional Preferences
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-[#5B5572]">
                    Remembers studio concierge language and selected scope drafts.
                  </span>
                </div>
                <input
                  id="cookie-toggle-functional"
                  type="checkbox"
                  checked={draft.functional}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, functional: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-[#6E46F4]"
                />
              </label>
            </div>
          )}

          <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="btn-agency-primary inline-flex min-h-[38px] items-center justify-center rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
            >
              Accept All
            </button>

            <button
              type="button"
              onClick={handleEssentialOnly}
              className="btn-agency-outline inline-flex min-h-[38px] items-center justify-center rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
            >
              Essential Only
            </button>

            {showCustomize ? (
              <button
                type="button"
                onClick={handleSaveCustom}
                className="ml-auto inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#6E46F4] bg-[#EFEBFD] px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-[#6E46F4] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E4DCFC]"
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowCustomize(true)}
                className="ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#5B5572] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7F5FC] hover:text-[#16122B]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Customize
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
