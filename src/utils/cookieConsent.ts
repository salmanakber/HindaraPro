export const COOKIE_CONSENT_STORAGE_KEY = 'hindara_cookie_consent_v1';
export const COOKIE_CONSENT_VERSION = '2026-12';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  functional: boolean;
}

export interface StoredCookieConsent {
  version: string;
  updatedAt: string;
  mode: 'all' | 'essential' | 'custom';
  preferences: CookiePreferences;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const DEFAULT_COOKIE_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  functional: false,
};

export function createConsentRecord(
  mode: StoredCookieConsent['mode'],
  overrides?: Partial<Omit<CookiePreferences, 'necessary'>>,
  nowIso: string = new Date().toISOString()
): StoredCookieConsent {
  if (mode === 'all') {
    return {
      version: COOKIE_CONSENT_VERSION,
      updatedAt: nowIso,
      mode: 'all',
      preferences: {
        necessary: true,
        analytics: true,
        functional: true,
      },
    };
  }

  if (mode === 'essential') {
    return {
      version: COOKIE_CONSENT_VERSION,
      updatedAt: nowIso,
      mode: 'essential',
      preferences: {
        necessary: true,
        analytics: false,
        functional: false,
      },
    };
  }

  const analytics = Boolean(overrides?.analytics);
  const functional = Boolean(overrides?.functional);

  return {
    version: COOKIE_CONSENT_VERSION,
    updatedAt: nowIso,
    mode: 'custom',
    preferences: {
      necessary: true,
      analytics,
      functional,
    },
  };
}

export function parseStoredConsent(raw: string | null): StoredCookieConsent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredCookieConsent> | null;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.version !== COOKIE_CONSENT_VERSION ||
      !parsed.preferences ||
      typeof parsed.preferences !== 'object'
    ) {
      return null;
    }

    const mode: StoredCookieConsent['mode'] =
      parsed.mode === 'all' || parsed.mode === 'essential' || parsed.mode === 'custom'
        ? parsed.mode
        : 'custom';

    return {
      version: COOKIE_CONSENT_VERSION,
      updatedAt:
        typeof parsed.updatedAt === 'string' && parsed.updatedAt.length > 0
          ? parsed.updatedAt
          : new Date().toISOString(),
      mode,
      preferences: {
        necessary: true,
        analytics: Boolean(parsed.preferences.analytics),
        functional: Boolean(parsed.preferences.functional),
      },
    };
  } catch {
    return null;
  }
}

export function readStoredConsent(storage?: StorageLike | null): StoredCookieConsent | null {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!target) return null;
  try {
    return parseStoredConsent(target.getItem(COOKIE_CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeStoredConsent(
  record: StoredCookieConsent,
  storage?: StorageLike | null
): boolean {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!target) return false;
  try {
    target.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

export function summarizeConsentStatus(record: StoredCookieConsent | null): string {
  if (!record) return 'Not configured yet';
  if (record.mode === 'all') return 'All cookies enabled (Necessary, Analytics, Functional)';
  if (record.mode === 'essential') return 'Essential cookies only';
  const enabled = ['Strictly Necessary'];
  if (record.preferences.analytics) enabled.push('Product Analytics');
  if (record.preferences.functional) enabled.push('Functional Preferences');
  return `Custom (${enabled.join(', ')})`;
}
