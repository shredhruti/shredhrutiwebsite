# Technical & B2B SEO Audit Report — Shre Dhruti Agency

**Official Production Domain:** `https://shredhruti.com`  
**Brand:** Shre Dhruti Agency  
**Founder:** Rekha Pandre  
**Stack:** Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5  
**Target Market:** India (B2B Corporate Brands, Marketing Agencies, Event Organisers & Retail Businesses)  
**Audit Date:** 2026-12-09  

---

## 1. Executive Summary

This audit covers the complete Next.js App Router codebase (`src/`, `public/`, `next.config.ts`, `.env.example`, `tests/site.spec.ts`) for **Shre Dhruti Agency** (`https://shredhruti.com`). All 72 build routes are statically pre-rendered (`○` / `●`), providing fast server-rendered HTML and zero client-side rendering blocks for search crawlers.

During the audit, several **critical P0/P1 technical SEO blockers** were identified and fixed immediately in code:
- **Unset `siteUrl` & `example.com` sitemap fallback (P0):** `src/config/site.ts` previously defaulted `siteUrl` to `''`, causing `sitemap.xml` to emit `https://example.com/...`, `robots.txt` to omit the `Sitemap:` directive, and all pages to omit `alternates.canonical` and `metadataBase`. Fixed to `https://shredhruti.com`.
- **Unverified `PostalAddress` in Schema.org (P0):** Removed unconfirmed city/state `PostalAddress` from `buildOrganizationJsonLd()` in `src/lib/metadata.ts` and replaced location-specific keywords with pan-India positioning (`areaServed: India`) to strictly match verified business facts.
- **Missing Structured Data & OpenGraph Image Defaults (P1):** Added `WebSite` JSON-LD globally, `Person` JSON-LD on `/founder`, `FAQPage` JSON-LD on `/faq`, `BreadcrumbList` JSON-LD on `/services/[slug]`, `/industries/[slug]`, and `/campaigns/[slug]`, and `summary_large_image` OpenGraph/Twitter metadata with per-service and per-campaign imagery.
- **Utility/Legal Page Indexability Hygiene (P1):** Added `robots: { index: false, follow: true }` (`noIndex: true`) on `/privacy-policy`, `/terms-and-conditions`, and `/cookies`, and excluded them from `sitemap.xml` so crawl budget focuses on the 65 indexable commercial, service, industry, and case-study URLs.

---

## 2. Route & Architecture Inventory (72 Pre-rendered Routes)

| Category | Count | Routes | Indexable | Sitemap Priority |
|---|---:|---|---|---|
| Core Pages | 7 | `/`, `/about`, `/founder`, `/services`, `/industries`, `/campaigns`, `/clients` | Yes | `0.75` – `1.0` |
| Conversion & Info Pages | 4 | `/contact`, `/request-a-quote`, `/join-our-team`, `/faq` | Yes | `0.7` – `0.9` |
| Service Detail Pages | 9 | `/services/[slug]` (`brand-activations`, `promotional-campaigns`, `event-staffing`, `retail-promotions`, `product-launches`, `community-activations`, `btl-marketing`, `exhibitions-events`, `lead-generation`) | Yes | `0.9` |
| Industry Detail Pages | 12 | `/industries/[slug]` (`fmcg-consumer-goods` through `real-estate-communities`) | Yes | `0.8` |
| Campaign Case Studies | 33 | `/campaigns/[slug]` (KTM, Ibaco, Mebaz, IKEA, Euler, Reebok, Kushal's, Viyara, Novotel, Western Digital, CARE Hospitals, Van Heusen, etc.) | Yes | `0.8` |
| Legal & Consent Utility | 3 | `/privacy-policy`, `/terms-and-conditions`, `/cookies` | `noindex, follow` | Excluded |
| System & SEO Endpoints | 4 | `/_not-found` (404), `/robots.txt`, `/sitemap.xml`, `/` metadata | System | — |

---

## 3. Prioritized Findings & Actions

### P0 — Critical Indexing, Crawling & Integrity Issues

1. **Canonical Domain & `metadataBase` Missing (`FIXED`)**
   - **Finding:** `siteConfig.siteUrl` defaulted to `''`, causing `sitemap.ts` to emit `https://example.com` and `robots.ts` to omit `Sitemap:`.
   - **Fix:** Updated `src/config/site.ts`, `.env.example`, and `src/app/layout.tsx` to use `https://shredhruti.com` with `metadataBase: new URL(siteConfig.siteUrl)`.
2. **Unconfirmed Office Address in Organization Schema (`FIXED`)**
   - **Finding:** `buildOrganizationJsonLd()` included an unverified `PostalAddress` not present in verified client files.
   - **Fix:** Removed the unconfirmed `PostalAddress` from `src/lib/metadata.ts` and retained `areaServed: { '@type': 'Country', name: 'India' }`.
3. **Domain Hygiene Check (`VERIFIED CLEAN`)**
   - **Finding:** Scanned `src/`, `next.config.ts`, and `.env.example` for `.in`, `localhost`, `example.com`, and `127.0.0.1`. Zero SEO configuration leaks exist (only one placeholder attribute `you@example.com` in `src/components/forms/RecruitmentForm.tsx`).
4. **Legacy Website Migration Redirects (`NOT APPLICABLE`)**
   - **Finding:** No legacy URL map or server redirect table exists in the repository; `shredhruti.com` is a fresh App Router deployment, so no speculative 301 rules should be invented until legacy URLs (if any) are confirmed in Google Search Console.

### P1 — High-Impact SEO, Structured Data & Performance Improvements

1. **Rich Schema.org Coverage (`FIXED`)**
   - Added `WebSite` + `Organization` + `ProfessionalService` + `OfferCatalog` JSON-LD (`src/app/layout.tsx`, `src/lib/metadata.ts`).
   - Added `FAQPage` JSON-LD on `/faq` (`src/app/faq/page.tsx`).
   - Added `Person` JSON-LD on `/founder` (`src/app/founder/page.tsx`).
   - Added `BreadcrumbList` JSON-LD on `/services/[slug]`, `/industries/[slug]`, and `/campaigns/[slug]`.
2. **OpenGraph & Twitter Social Previews (`FIXED`)**
   - Upgraded `createPageMetadata()` in `src/lib/metadata.ts` to emit `locale: 'en_IN'`, `summary_large_image`, `1200×630` OpenGraph images, and service/campaign-specific images.
3. **Legal & Cookie Page Crawl Hygiene (`FIXED`)**
   - Applied `noIndex: true` (`noindex, follow`) to `/privacy-policy`, `/terms-and-conditions`, and `/cookies` and removed them from `src/app/sitemap.ts`.
   - **Action Needed Before Public Launch:** `/privacy-policy` and `/terms-and-conditions` still carry draft legal-review notices — finalize legal text with the client before launch.
4. **Next.js Image Optimization (`DOCUMENTED`)**
   - `next.config.ts` sets `images: { unoptimized: true }`. On Node/Vercel hosting, enabling Next.js image optimization (`unoptimized: false`) can reduce mobile image payload sizes and improve LCP further.
5. **Security & Headers (`VERIFIED CLEAN`)**
   - `next.config.ts` enforces `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, and `poweredByHeader: false`.

### P2 — B2B Organic Growth & Authority Opportunities

1. **Service-Specific Long-Tail Copy Depth:** Expand `/services/[slug]` pages with brief role breakdowns (e.g., promoter briefing workflow, sample campaign scenarios) while strictly using verified service scopes.
2. **Post-Launch Google Search Console & Google Business Profile:** Verify `https://shredhruti.com` in Search Console, submit `https://shredhruti.com/sitemap.xml`, and link the verified Google Business Profile once the client confirms official office/service details.
3. **Portfolio Photography Coverage:** Add verified photos for the remaining text-only campaigns (`Live` photography already covers 33 total campaigns with 28+ photographed).
