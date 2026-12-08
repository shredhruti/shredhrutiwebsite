# Automated SEO Regression & QA Test Report — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Test Execution Date:** 2026-12-09  
**Framework:** Next.js `16.5.1` (Production build `78/78` prerendered routes)  
**Automated Suite:** [tests/seo-regression.spec.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/tests/seo-regression.spec.ts), [tests/site.spec.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/tests/site.spec.ts), [.github/workflows/ci.yml](file:///D:/Projects/Shre%20Dhruti%20Agency/.github/workflows/ci.yml)

---

## 1. Execution Summary (Actual Results)

| Check / Command | Status | Scope & Observed Result |
| :--- | :--- | :--- |
| `npm run lint` | **PASS** | `eslint src tests` completed with 0 errors and 0 warnings |
| `npm run typecheck` | **PASS** | `tsc --noEmit` completed with 0 errors |
| `npm run build` | **PASS** | `next build` generated `78/78` static routes cleanly |
| `npm run seo:check` | **PASS** | `3/3` Playwright SEO regression tests passed against production server (`npx next start -p 3099`) |
| `npm run test` | **PASS** | `13/13` total Playwright tests passed (10 functional/responsive/security/consent tests + 3 SEO regression tests) |
| Production `lighthouse` CLI | **SKIPPED** | `lighthouse` CLI is not installed in the local environment; avoided adding unnecessary dependencies. Run PageSpeed Insights / Chrome DevTools Lighthouse on the live `https://shredhruti.com` URL after deployment. *(Note: A Lighthouse SEO score of 100 measures technical hygiene, not search ranking success.)* |

---

## 2. Automated SEO Regression Coverage (`npm run seo:check`)

1. **Sitemap & Robots Integrity:**
   - `/robots.txt` returns HTTP `200`, references `Sitemap: https://shredhruti.com/sitemap.xml`, and does not block `/` in production mode.
   - `/sitemap.xml` returns HTTP `200`, contains >60 unique canonical `https://shredhruti.com` URLs, zero duplicate `<loc>` entries, zero `localhost`/`127.0.0.1`/`.vercel.app`/`.in` references, and excludes draft insight slugs (`how-to-choose-event-staffing-agency-india`) and `/cookies`.
2. **Per-Route Technical SEO Validation (Every Indexable Sitemap Route):**
   - HTTP `200` with zero unexpected redirects.
   - Unique `<title>` (>10 chars) and unique `<meta name="description">` (>40 chars) across all sitemap routes.
   - Exact self-referencing `<link rel="canonical">` (`https://shredhruti.com` + path) with zero duplicate canonical destinations.
   - No accidental `noindex` directive in `<meta name="robots">`.
   - Exactly one `<h1>` per page.
   - Valid `og:title`, `og:description`, `og:url`, and `og:image` hosted on `https://shredhruti.com/`.
   - Valid JSON-LD (`script[type="application/ld+json"]`) passing `JSON.parse()` with zero forbidden hosts.
   - Zero broken images (`naturalWidth > 0`), zero missing `alt` attributes, and zero non-crawlable `href="#"` / `javascript:` links.
3. **Non-Indexable, Draft & 404 Verification:**
   - Draft insight route (`/insights/how-to-choose-event-staffing-agency-india`) returns HTTP `404`.
   - Unknown service slug (`/services/non-existent-seo-test`) returns branded HTTP `404`.
   - Utility `/cookies` route returns HTTP `200` and stays excluded from `/sitemap.xml`.
4. **Accessibility, Forms & Responsive QA (`npm run test`):**
   - Landmarks (`header`, `main#main-content`, `footer`) and keyboard `Tab` focus on the skip-to-content link verified.
   - `ContactForm`, `QuoteForm`, and `RecruitmentForm` validation + WhatsApp handoff, campaign filters, FAQ accordions, hero slideshow, marquee controls, cookie consent banner, security headers, and `320px–2560px` zero-overflow checks all passed.

---

## 3. Issues Caught & Fixed During Run

- **TypeScript Strict Indexing in `tests/seo-regression.spec.ts`:** Initial `tsc --noEmit` flagged `loc` from regex capture group `m[1]` as `string | undefined` under strict indexing. Normalized with `(m[1] ?? '').trim()` and a type guard before re-running the entire verification pipeline to 100% pass.

---

## 4. CI Integration

Added [.github/workflows/ci.yml](file:///D:/Projects/Shre%20Dhruti%20Agency/.github/workflows/ci.yml) running `lint` → `typecheck` → `build` (`NEXT_PUBLIC_SITE_URL=https://shredhruti.com`, `NEXT_PUBLIC_NOINDEX=false`) → `npm run seo:check` → `npm run test` on every push and pull request to `main`.
