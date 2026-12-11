import { readCookieConsent } from '@/lib/cookies';

const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{6,15}$/;
const GTM_CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]{6,12}$/;
const DEFAULT_GTM_CONTAINER_ID = 'GTM-T9QC8BGV';

export function resolveGaMeasurementId(
  rawId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
): string | null {
  if (!rawId) return null;
  const normalized = rawId.trim().toUpperCase();
  if (!GA_MEASUREMENT_ID_PATTERN.test(normalized)) {
    return null;
  }
  // Reject obvious placeholder values
  if (/^G-X+$/.test(normalized) || normalized === 'G-0000000000') {
    return null;
  }
  return normalized;
}

export function resolveGtmContainerId(
  rawId = process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_CONTAINER_ID
): string | null {
  if (!rawId) return null;
  const normalized = rawId.trim().toUpperCase();
  if (!GTM_CONTAINER_ID_PATTERN.test(normalized)) {
    return null;
  }
  if (/^GTM-X+$/.test(normalized)) {
    return null;
  }
  return normalized;
}

export const GA_MEASUREMENT_ID = resolveGaMeasurementId();
export const GTM_CONTAINER_ID = resolveGtmContainerId();

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

const BLOCKED_PII_KEYS = new Set([
  'name',
  'full_name',
  'email',
  'email_address',
  'phone',
  'phone_number',
  'mobile',
  'whatsapp',
  'message',
  'notes',
  'description',
  'company',
  'address',
  'document',
  'resume',
]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sanitizeParams(params?: AnalyticsParams): Record<string, string | number | boolean> {
  if (!params) return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || BLOCKED_PII_KEYS.has(key.toLowerCase())) {
      continue;
    }
    clean[key] = value;
  }
  return clean;
}

/**
 * Emits a privacy-safe GA4 event only when:
 * 1. Running in the browser,
 * 2. A valid GA4 Measurement ID is configured,
 * 3. The visitor has explicitly granted analytics cookie consent, and
 * 4. gtag is initialized.
 */
export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;
  if (!GA_MEASUREMENT_ID && !GTM_CONTAINER_ID) return;
  if (readCookieConsent()?.analytics !== true) return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, sanitizeParams(params));
}

export function trackPageView(pagePath: string): void {
  if (typeof window === 'undefined') return;
  if (!GA_MEASUREMENT_ID && !GTM_CONTAINER_ID) return;
  if (readCookieConsent()?.analytics !== true) return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_location: `${window.location.origin}${pagePath}`,
    page_title: document.title,
  });
}

export function trackQuoteClick(ctaLocation: string, serviceSlug?: string): void {
  trackEvent('request_quote_click', {
    event_category: 'business_enquiry',
    cta_location: ctaLocation,
    service_slug: serviceSlug,
  });
}

export function trackQuoteSubmissionSuccess(serviceCategory?: string): void {
  trackEvent('generate_lead', {
    event_category: 'business_enquiry',
    lead_type: 'business_quote',
    service_category: serviceCategory || 'general',
  });
}

export function trackContactSubmissionSuccess(subjectCategory?: string): void {
  trackEvent('contact_form_submit', {
    event_category: 'business_enquiry',
    lead_type: 'business_contact',
    subject_category: subjectCategory || 'general',
  });
}

export function trackRecruitmentSubmissionSuccess(roleCategory?: string): void {
  trackEvent('careers_application_submit', {
    event_category: 'careers',
    lead_type: 'careers_application',
    role_category: roleCategory || 'unspecified',
  });
}

export function trackPhoneClick(location: string): void {
  trackEvent('phone_click', {
    event_category: 'contact_channel',
    cta_location: location,
  });
}

export function trackWhatsAppClick(location: string): void {
  trackEvent('whatsapp_click', {
    event_category: 'contact_channel',
    cta_location: location,
  });
}

export function trackEmailClick(location: string): void {
  trackEvent('email_click', {
    event_category: 'contact_channel',
    cta_location: location,
  });
}

export function trackServiceEngagement(serviceSlug: string): void {
  trackEvent('service_view', {
    event_category: 'engagement',
    service_slug: serviceSlug,
  });
}

export function trackCampaignEngagement(campaignSlug: string): void {
  trackEvent('campaign_view', {
    event_category: 'engagement',
    campaign_slug: campaignSlug,
  });
}
