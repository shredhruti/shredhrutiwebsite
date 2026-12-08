# Crawlability & Indexability Report — Shre Dhruti Agency (`https://shredhruti.com`)

**Last Updated:** 2026-12-09  
**Architecture:** Next.js 16.5.1 App Router (`MetadataRoute.Sitemap` & `MetadataRoute.Robots`)

---

## 1. Sitemap Architecture (`src/app/sitemap.ts`)

- **Single Source of Truth:** Static routes are derived automatically from `ROUTES_SEO` (`src/lib/seo.ts`), filtering out any `noIndex: true` route (`/privacy-policy`, `/terms-and-conditions`, `/cookies`).
- **Dynamic Routes Included:**
  - `servicesData` -> `/services/[slug]` (9 URLs)
  - `industriesData` -> `/industries/[slug]` (12 URLs)
  - `campaignsData` -> `/campaigns/[slug]` (33 URLs)
  - `insightsData` -> `/insights/[slug]` (3 URLs)
  - **Total Sitemap URLs:** `71` canonical indexable HTTPS URLs (`https://shredhruti.com`).
- **Accurate `lastModified` Dates:** Uses deterministic content-update dates (`2026-12-08` / `2026-12-09`) rather than synthetic `new Date()` build timestamps.
- **No Unreliable Hints:** Omitted `priority` and `changefreq` from `sitemap.xml` since Google treats them as noise.
- **Preview Safety:** Returns `[]` when `SITE_CONFIG.isPreviewDeployment` is `true`.

---

## 2. Robots & Crawl Directives (`src/app/robots.ts`)

- **Production (`NEXT_PUBLIC_NOINDEX=false`):**
  - Allows `/`, `/_next/static/`, `/images/`, `/brand/`, `/clients/` so CSS, JS, fonts, and campaign photography remain 100% accessible to Googlebot.
  - Disallows `/api/` only.
  - Keeps `/privacy-policy`, `/terms-and-conditions`, and `/cookies` crawlable (not blocked in `robots.txt`) so search engines can inspect their `<meta name="robots" content="noindex, follow">` tags.
  - Declares `Sitemap: https://shredhruti.com/sitemap.xml`.
- **Preview / Staging (`VERCEL_ENV=preview` or `NEXT_PUBLIC_NOINDEX=true`):**
  - Emits `Disallow: /` alongside `noindex, nofollow` metadata.

---

## 3. Indexability & Automated Verification (`tests/site.spec.ts`)

Automated Playwright assertions verify on every production build:
1. `robots.txt` returns HTTP `200`, declares `https://shredhruti.com/sitemap.xml`, and has no accidental global `Disallow: /`.
2. `sitemap.xml` returns HTTP `200`, contains `<loc>https://shredhruti.com</loc>`, has zero `localhost` / `example.com` / `.in` URLs, and excludes `/privacy-policy`, `/terms-and-conditions`, and `/cookies`.
3. Utility pages (`/privacy-policy`, `/terms-and-conditions`, `/cookies`) return HTTP `200` and contain `noindex` meta directives.
4. Unknown routes return branded HTTP `404` (`not-found.tsx`), preventing soft-404s.
5. Zero conflicting `X-Robots-Tag` headers or authentication gates on public content.
