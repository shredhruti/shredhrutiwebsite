export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  preferences: boolean;
  updatedAt: string;
}

export const COOKIE_STORAGE_KEY = 'shre_dhruti_cookie_consent';
export const COOKIE_EVENT = 'shre-dhruti-cookie-consent-updated';

export const DEFAULT_COOKIE_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  preferences: true,
  updatedAt: '',
};

/**
 * Reads saved cookie consent preferences from localStorage or document.cookie.
 */
export function readCookieConsent(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        preferences: Boolean(parsed.preferences),
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }

    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${COOKIE_STORAGE_KEY}=`));
    if (match) {
      const value = decodeURIComponent(match.split('=')[1] ?? '');
      const parsed = JSON.parse(value) as Partial<CookiePreferences>;
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        preferences: Boolean(parsed.preferences),
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Persists cookie consent preferences to localStorage and document.cookie in real time
 * and broadcasts an update event so any open banner/settings UI syncs immediately.
 */
export function saveCookieConsent(
  prefs: Pick<CookiePreferences, 'analytics' | 'preferences'>
): CookiePreferences {
  const next: CookiePreferences = {
    essential: true,
    analytics: prefs.analytics,
    preferences: prefs.preferences,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(COOKIE_STORAGE_KEY, serialized);
    document.cookie = `${COOKIE_STORAGE_KEY}=${encodeURIComponent(serialized)}; max-age=31536000; path=/; SameSite=Lax`;
    window.dispatchEvent(new CustomEvent(COOKIE_EVENT, { detail: next }));
  }

  return next;
}

/**
 * Clears saved cookie consent preferences from localStorage and document.cookie.
 */
export function clearCookieConsent(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(COOKIE_STORAGE_KEY);
  document.cookie = `${COOKIE_STORAGE_KEY}=; max-age=0; path=/; SameSite=Lax`;
  window.dispatchEvent(new CustomEvent(COOKIE_EVENT, { detail: null }));
}
