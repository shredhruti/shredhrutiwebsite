'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { COOKIE_EVENT, readCookieConsent, type CookiePreferences } from '@/lib/cookies';
import {
  GA_MEASUREMENT_ID,
  GTM_CONTAINER_ID,
  trackCampaignEngagement,
  trackEmailClick,
  trackPageView,
  trackPhoneClick,
  trackQuoteClick,
  trackServiceEngagement,
  trackWhatsAppClick,
} from '@/lib/analytics';

function inferLinkLocation(anchor: HTMLAnchorElement): string {
  if (anchor.closest('header')) return 'header';
  if (anchor.closest('footer')) return 'footer';
  if (anchor.getAttribute('aria-label')?.toLowerCase().includes('whatsapp')) {
    return 'floating_or_cta';
  }
  return 'page_body';
}

function GoogleAnalyticsTracker({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPathRef = useRef<string | null>(null);

  // Track App Router page views and service/campaign engagement without duplicates
  useEffect(() => {
    const query = searchParams?.toString();
    const fullPath = query ? `${pathname}?${query}` : pathname;
    if (!fullPath || lastTrackedPathRef.current === fullPath) {
      return;
    }
    lastTrackedPathRef.current = fullPath;

    trackPageView(fullPath);

    if (pathname.startsWith('/services/') && pathname.length > '/services/'.length) {
      trackServiceEngagement(pathname.replace('/services/', ''));
    } else if (pathname.startsWith('/campaigns/') && pathname.length > '/campaigns/'.length) {
      trackCampaignEngagement(pathname.replace('/campaigns/', ''));
    }
  }, [pathname, searchParams, measurementId]);

  // Delegated click listener keeps Server Components lightweight (no extra client wrappers)
  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const location = inferLinkLocation(anchor);

      if (href.startsWith('tel:')) {
        trackPhoneClick(location);
      } else if (href.startsWith('mailto:')) {
        trackEmailClick(location);
      } else if (href.includes('wa.me/') || href.includes('whatsapp.com/')) {
        trackWhatsAppClick(location);
      } else if (href === '/request-a-quote' || href.startsWith('/request-a-quote?')) {
        const query = href.split('?')[1];
        const serviceParam = query ? new URLSearchParams(query).get('service') ?? undefined : undefined;
        trackQuoteClick(location, serviceParam);
      }
    }

    document.addEventListener('click', handleDocumentClick, { passive: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  return null;
}

/**
 * Consent-aware, non-render-blocking Google Analytics 4 integration.
 * - Loads gtag.js only after explicit analytics consent is granted.
 * - Fails gracefully when NEXT_PUBLIC_GA_MEASUREMENT_ID is missing or invalid.
 * - Tracks App Router route transitions and business conversion interactions without PII.
 */
export function GoogleAnalytics() {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const [gtagReady, setGtagReady] = useState(false);

  useEffect(() => {
    const syncConsent = (prefs: CookiePreferences | null) => {
      const allowed = Boolean(prefs?.analytics);
      setAnalyticsAllowed(allowed);
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: allowed ? 'granted' : 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
    };

    syncConsent(readCookieConsent());

    const handleConsentUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<CookiePreferences | null>;
      syncConsent(customEvent.detail ?? readCookieConsent());
    };

    window.addEventListener(COOKIE_EVENT, handleConsentUpdate);
    return () => {
      window.removeEventListener(COOKIE_EVENT, handleConsentUpdate);
    };
  }, []);

  const tagId = GTM_CONTAINER_ID ?? GA_MEASUREMENT_ID;
  if (!tagId) {
    return null;
  }

  // Load only ONE Google tag per page (prefer GTM container when configured)
  const scriptSrc = GTM_CONTAINER_ID
    ? `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`
    : `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

  return (
    <>
      <Script
        id="google-tag-init"
        strategy="afterInteractive"
        onReady={() => {
          setGtagReady(true);
          const allowed = Boolean(readCookieConsent()?.analytics);
          if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
              analytics_storage: allowed ? 'granted' : 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
            });
          }
        }}
      >
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            analytics_storage: '${analyticsAllowed ? 'granted' : 'denied'}',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          ${GTM_CONTAINER_ID ? "window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});" : ''}
          gtag('js', new Date());
          ${
            GA_MEASUREMENT_ID
              ? `gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false, anonymize_ip: true });`
              : ''
          }
        `}
      </Script>
      <Script src={scriptSrc} strategy="afterInteractive" />
      {gtagReady && analyticsAllowed ? (
        <Suspense fallback={null}>
          <GoogleAnalyticsTracker measurementId={tagId} />
        </Suspense>
      ) : null}
    </>
  );
}
