# Google Analytics 4 Setup Guide — Shre Dhruti Agency

**Domain:** `https://shredhruti.com`  
**Framework:** Next.js `16.5.1` (App Router)  
**Key Files:**
- [src/lib/analytics.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/analytics.ts) — Safe `NEXT_PUBLIC_GA_MEASUREMENT_ID` validation, consent checks, and PII-sanitised event helpers.
- [src/components/seo/google-analytics.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/seo/google-analytics.tsx) — Consent-aware, non-render-blocking (`afterInteractive`) GA4 integration with deduplicated App Router page-view tracking.
- [src/lib/cookies.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/cookies.ts) — Real-time cookie consent state (`COOKIE_EVENT = 'shre-dhruti-cookie-consent-updated'`).

---

## 1. Architecture & Core Web Vitals Safeguards

1. **Fail-Safe Environment Resolution:** `resolveGaMeasurementId()` validates `NEXT_PUBLIC_GA_MEASUREMENT_ID` against `/^G-[A-Z0-9]{6,15}$/` and rejects placeholders (`G-XXXXXXXXXX`, `G-0000000000`). If unset or invalid, `<GoogleAnalytics />` returns `null` with zero network requests or runtime errors.
2. **Consent-Aware Script Loading:** `gtag/js` is **not loaded at all** until the visitor explicitly grants `analytics: true` via the cookie consent banner or `/cookies` preferences manager. Advertising signals (`ad_storage`, `ad_user_data`, `ad_personalization`) remain `denied`, and `anonymize_ip: true` is enabled.
3. **Non-Render-Blocking Integration:** Uses `next/script` with `strategy="afterInteractive"` so `LCP`, `CLS`, and initial hydration are unaffected.
4. **Zero Duplicate Page Views:** `gtag('config', ..., { send_page_view: false })` disables automatic initial page views so `GoogleAnalyticsTracker` (using `usePathname()` + `useSearchParams()` inside `<Suspense>`) emits exactly one `page_view` per route.
5. **Lightweight Event Delegation:** Phone, WhatsApp, email, and `/request-a-quote` clicks are captured via a single passive document click listener in `<GoogleAnalytics />`, keeping `Header`, `Footer`, `FloatingWhatsAppButton`, service pages, and campaign pages as lightweight React Server Components.

---

## 2. Environment Configuration

Add the real GA4 Measurement ID in your hosting provider (e.g., Vercel Environment Variables) and local `.env.local` (never commit `.env.local`):

```env
NEXT_PUBLIC_SITE_URL=https://shredhruti.com
NEXT_PUBLIC_NOINDEX=false
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-YOURREALID
```

See [.env.example](file:///D:/Projects/Shre%20Dhruti%20Agency/.env.example) for the safe placeholder template.

---

## 3. External Steps Requiring Client Google Analytics Account Access

1. **Create GA4 Property & Web Data Stream:**
   - Sign in to `https://analytics.google.com/` with the client's official Google account.
   - Create a GA4 Property for **Shre Dhruti Agency** (Reporting time zone: `India (GMT+05:30)`, Currency: `Indian Rupee (INR)`).
   - Create a **Web** data stream for `https://shredhruti.com`.
   - Copy the Measurement ID (`G-XXXXXXXXXX`) and set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in production environment variables, then redeploy.
2. **Disable Duplicate Enhanced Measurement Page Views (Optional Check):**
   - In GA4 → **Admin → Data Streams → Web → Enhanced Measurement**, keep **Page views** enabled (or rely on our explicit `page_view` events; because `send_page_view: false` is configured and history-change events are controlled, verify in DebugView that only one `page_view` fires per navigation).
3. **Data Retention & Internal Traffic Filter:**
   - Set **Admin → Data Settings → Data Retention → Event data retention** to `14 months`.
   - Add an internal traffic filter for office/developer IPs if desired.

---

## 4. Testing with GA4 DebugView

1. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` and run `npm run build; npm run start`.
2. Install the **Google Analytics Debugger** Chrome extension (or open the site with `?gtm_debug=1` / GA4 debug mode enabled).
3. Click **Accept All** on the cookie banner (or enable **Analytics** on `/cookies`).
4. Open **GA4 → Admin → DebugView** and verify:
   - `page_view` fires once on initial load and once per App Router route change.
   - Clicking Phone, WhatsApp, Email, and Request a Quote CTAs fires the expected events without PII.
   - Submitting invalid/empty forms does **not** fire any lead event.
   - Submitting valid forms fires `generate_lead`, `contact_form_submit`, or `careers_application_submit` as specified in [SEO-CONVERSION-TRACKING.md](file:///D:/Projects/Shre%20Dhruti%20Agency/SEO-CONVERSION-TRACKING.md).
