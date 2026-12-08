'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, Settings2, X } from 'lucide-react';
import {
  COOKIE_EVENT,
  readCookieConsent,
  saveCookieConsent,
  type CookiePreferences,
} from '@/lib/cookies';

/**
 * Unobtrusive floating cookie consent banner synced in real time with `/cookies`.
 */
export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const syncVisibility = () => {
      const saved = readCookieConsent();
      setVisible(!saved);
    };

    syncVisibility();

    const handleUpdate = (event: Event) => {
      const custom = event as CustomEvent<CookiePreferences | null>;
      setVisible(!custom.detail);
    };

    window.addEventListener(COOKIE_EVENT, handleUpdate);
    return () => window.removeEventListener(COOKIE_EVENT, handleUpdate);
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, preferences: true });
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    saveCookieConsent({ analytics: false, preferences: false });
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-[400px] rounded-2xl border border-[#C6A13B]/40 bg-white/95 p-4 text-[#17231E] shadow-[0_20px_50px_rgba(6,69,47,0.18)] backdrop-blur-md sm:bottom-6 sm:right-6 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5DEC9] bg-[#FAF8F2] text-[#06452F]">
            <Cookie className="h-4 w-4 text-[#917221]" aria-hidden="true" />
          </span>
          <p className="font-editorial text-[17px] font-medium text-[#17231E]">
            Cookie Preferences
          </p>
        </div>

        <button
          type="button"
          onClick={handleEssentialOnly}
          aria-label="Dismiss and use essential cookies only"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#65736B] transition-colors hover:bg-[#FAF8F2] hover:text-[#17231E]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2.5 text-[13px] leading-relaxed text-[#65736B]">
        We use essential cookies to keep this website reliable and optional preferences to improve
        your browsing experience.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="inline-flex min-h-[38px] flex-1 items-center justify-center rounded-full bg-[#06452F] px-4 text-[12.5px] font-semibold text-[#FAF8F2] transition-colors hover:bg-[#053725]"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#D9D3C4] bg-white px-3.5 text-[12.5px] font-semibold text-[#17231E] transition-colors hover:border-[#C6A13B]/70"
        >
          Essential Only
        </button>
        <Link
          href="/cookies"
          className="inline-flex min-h-[38px] items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
        >
          <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Customize</span>
        </Link>
      </div>
    </aside>
  );
}
