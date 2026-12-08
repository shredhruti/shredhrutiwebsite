'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Cookie, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  COOKIE_EVENT,
  clearCookieConsent,
  readCookieConsent,
  saveCookieConsent,
  type CookiePreferences,
} from '@/lib/cookies';
import { cn } from '@/lib/utils';

/**
 * Real-time interactive Cookie Consent Manager for `/cookies`.
 * Persists changes instantly to localStorage + document.cookie and syncs with the banner.
 */
export function CookieConsentManager() {
  const [saved, setSaved] = useState<CookiePreferences | null>(null);
  const [analytics, setAnalytics] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const syncFromStorage = () => {
      const current = readCookieConsent();
      setSaved(current);
      if (current) {
        setAnalytics(current.analytics);
        setPreferences(current.preferences);
      }
    };

    syncFromStorage();

    const handleUpdate = (event: Event) => {
      const custom = event as CustomEvent<CookiePreferences | null>;
      setSaved(custom.detail);
      if (custom.detail) {
        setAnalytics(custom.detail.analytics);
        setPreferences(custom.detail.preferences);
      }
    };

    window.addEventListener(COOKIE_EVENT, handleUpdate);
    return () => window.removeEventListener(COOKIE_EVENT, handleUpdate);
  }, []);

  const applyPreferences = (nextAnalytics: boolean, nextPreferences: boolean, message: string) => {
    const updated = saveCookieConsent({
      analytics: nextAnalytics,
      preferences: nextPreferences,
    });
    setSaved(updated);
    setAnalytics(updated.analytics);
    setPreferences(updated.preferences);
    setFeedback(message);
  };

  const handleToggleAnalytics = () => {
    const next = !analytics;
    applyPreferences(next, preferences, 'Analytics preference updated in real time.');
  };

  const handleTogglePreferences = () => {
    const next = !preferences;
    applyPreferences(analytics, next, 'Functional preference updated in real time.');
  };

  const handleReset = () => {
    clearCookieConsent();
    setSaved(null);
    setAnalytics(false);
    setPreferences(true);
    setFeedback('Consent reset. Cookie banner is now active again.');
  };

  const statusLabel = !saved
    ? 'Not configured yet (Essential default)'
    : saved.analytics && saved.preferences
      ? 'All Cookies Accepted'
      : !saved.analytics && !saved.preferences
        ? 'Essential Cookies Only'
        : 'Custom Preferences Active';

  return (
    <div className="space-y-6">
      {/* Live Real-Time Status Card */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#C6A13B]/35 bg-gradient-to-r from-[#06452F] to-[#073D2D] p-5 text-[#FAF8F2] shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C6A13B]/40 bg-white/10 text-[#DFC47B]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B]">
              Live Consent Status
            </p>
            <p className="mt-1 font-editorial text-[22px] font-medium text-[#FAF8F2]">
              {statusLabel}
            </p>
            {saved?.updatedAt ? (
              <p className="mt-0.5 text-[12px] text-[#FAF8F2]/75">
                Last saved: {new Date(saved.updatedAt).toLocaleString()}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => applyPreferences(true, true, 'All cookies accepted and saved.')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#C6A13B] px-5 text-[13px] font-semibold text-[#06452F] transition-colors hover:bg-[#D5B24C]"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={() => applyPreferences(false, false, 'Saved: Essential cookies only.')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-4 text-[13px] font-semibold text-[#FAF8F2] transition-colors hover:bg-white/20"
          >
            Essential Only
          </button>
        </div>
      </div>

      {feedback ? (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-[#C6A13B]/45 bg-[#FAF8F2] px-4 py-3 text-[13.5px] font-medium text-[#06452F]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#917221]" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      ) : null}

      {/* Cookie Categories */}
      <div className="divide-y divide-[#E5E0D3] rounded-2xl border border-[#E5E0D3] bg-white">
        {/* 1. Essential */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5">
              <Cookie className="h-4 w-4 text-[#917221]" aria-hidden="true" />
              <h3 className="font-editorial text-[20px] font-medium text-[#17231E]">
                Essential Cookies
              </h3>
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#65736B]">
              Required for core navigation, security headers, form validation, and remembering your
              cookie consent settings. These cannot be disabled.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center self-start rounded-full border border-[#06452F]/20 bg-[#06452F]/8 px-3.5 py-1 text-[12px] font-semibold text-[#06452F] sm:self-center">
            Always Active
          </span>
        </div>

        {/* 2. Functional Preferences */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-xl">
            <h3 className="font-editorial text-[20px] font-medium text-[#17231E]">
              Preference &amp; Interface Cookies
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#65736B]">
              Remembers interface preferences such as carousel pause state and portfolio filter
              selections across visits.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences}
            aria-label="Toggle Preference and Interface Cookies"
            onClick={handleTogglePreferences}
            className={cn(
              'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
              preferences ? 'bg-[#06452F]' : 'bg-[#D6D1C4]'
            )}
          >
            <span
              className={cn(
                'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200',
                preferences ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>

        {/* 3. Analytics */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-xl">
            <h3 className="font-editorial text-[20px] font-medium text-[#17231E]">
              Analytics &amp; Performance Cookies
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#65736B]">
              Helps us understand aggregate visitor flow and page performance so we can improve
              campaign discovery without storing personal identifiers.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={analytics}
            aria-label="Toggle Analytics and Performance Cookies"
            onClick={handleToggleAnalytics}
            className={cn(
              'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
              analytics ? 'bg-[#06452F]' : 'bg-[#D6D1C4]'
            )}
          >
            <span
              className={cn(
                'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200',
                analytics ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>
      </div>

      {/* Reset / Re-open Banner Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-[13px] text-[#65736B]">
          Changes apply immediately in real time and are stored securely in your browser.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D9D3C4] bg-white px-4 text-[12.5px] font-semibold text-[#17231E] transition-colors hover:border-[#C6A13B]/70 hover:text-[#06452F]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Consent</span>
        </button>
      </div>
    </div>
  );
}
