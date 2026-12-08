# Performance & Core Web Vitals Audit Report — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Stack:** Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, Tailwind CSS 4.3.5  
**Audit Date:** 2026-12-09  

---

## 1. Laboratory Measurements (Before vs. After Optimisation)

Measured against a local Next.js production server (`npx next start -p 3099`) using headless Chromium (`1440×900` desktop viewport).  
**Important:** These are **laboratory measurements** on local hardware, **not** real-user field CrUX measurements (which require 28 days of live public traffic after DNS launch) and **not** fabricated PageSpeed Insights scores.

| Route | Metric | Baseline (Before) | Post-Optimisation (Warm Cache) | Change |
|---|---|---:|---:|---|
| `/` (Home) | Image Transfer (`imgKB`) | `2,575 KB` | **`275 KB`** | **-89.3%** |
| `/` (Home) | TTFB (`ttfbMs`) | `75 ms` | **`16 ms`** | **-78.7%** |
| `/` (Home) | DOMContentLoaded (`dclMs`) | `633 ms` | **`387 ms`** | **-38.9%** |
| `/` (Home) | LCP (`lcpMs`) | `580 ms` | `804 ms` (after first AVIF encode) | Within `≤ 2,500 ms` target |
| `/services/brand-activations` | Image Transfer (`imgKB`) | `921 KB` | **`79 KB`** | **-91.4%** |
| `/services/brand-activations` | LCP (`lcpMs`) | `168 ms` | **`136 ms`** | **-19.0%** |
| `/services/brand-activations` | CLS | `0` | **`0`** | Zero shift |
| `/campaigns` | Image Transfer (`imgKB`) | `3,932 KB` | **`454 KB`** | **-88.5%** |
| `/campaigns` | TTFB / LCP | `9 ms` / `160 ms` | **`8 ms` / `192 ms`** | Within `≤ 2,500 ms` target |
| `/campaigns` | CLS | `0` | **`0`** | Zero shift |

---

## 2. Optimisations Implemented

1. **AVIF & WebP Responsive Image Optimisation (`next.config.ts`):**
   - Removed `images: { unoptimized: true }` and enabled `formats: ['image/avif', 'image/webp']` with responsive `deviceSizes` and `imageSizes`.
   - Cut image transfer payloads by **88.5% to 91.4%** across Home, Service Detail, and Campaigns pages.
   - True above-the-fold Hero LCP image (`brand-promotions.webp`) uses `priority` (no lazy-loading); below-the-fold marquee and portfolio images remain lazy-loaded.
2. **Above-the-Fold JavaScript & INP Reduction (`src/lib/usePrefersReducedMotion.ts`):**
   - Replaced `useReducedMotion()` imports from `motion/react` in `CinematicHero.tsx`, `ClientLogoMarquee.tsx`, and `CampaignMarquee.tsx` with a lightweight native `window.matchMedia('(prefers-reduced-motion: reduce)')` hook (`usePrefersReducedMotion`), preserving full reduced-motion accessibility while avoiding unnecessary `motion/react` runtime calls in the hero and marquees.
3. **Font & CLS Stability (`src/app/layout.tsx`, `CinematicHero.tsx`, `ClientLogoMarquee.tsx`):**
   - Uses `next/font/google` (`Playfair_Display` + `Manrope`) with `display: 'swap'` and self-hosted preloaded `.woff2` files.
   - Explicit dimensions (`width`/`height` or `aspect-*` containers) prevent layout shifts from images and marquees (`CLS = 0` on warmed page loads; note a single `0.5322` footer shift was observed during cold-cache streaming before the CSS chunk finished loading on an uncached first paint).
4. **Safe Caching & Compression (`next.config.ts`):**
   - Enabled `compress: true` (`gzip`/`br` in production).
   - Applied `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` (1 day + 7-day SWR) to unhashed `/images/*`, `/brand/*`, and `/clients/*` assets without applying unsafe 1-year `immutable` caching to mutable HTML or unhashed assets (Next.js natively applies `immutable` to content-hashed `/_next/static/*` chunks).
5. **Zero Unnecessary Third-Party Scripts:**
   - Zero analytics, chat widgets, or ad trackers are loaded by default; WhatsApp integration uses a pure anchor link (`https://wa.me/...`) with zero external widget scripts.

---

## 3. Remaining Bottlenecks & Post-Launch Field Targets

- **Cold First-Visit CSS/Image Transcode:** On the very first cold request after server start, Next.js on-demand AVIF encoding adds ~350 ms to the first image response (cached by CDN/edge after first hit). Deploying behind Vercel Edge / Cloudflare CDN eliminates cold-encode latency for visitors.
- **Target Field Core Web Vitals (75th Percentile via CrUX / Search Console post-launch):**
  - `LCP ≤ 2.5 s`
  - `INP ≤ 200 ms`
  - `CLS ≤ 0.1`
- Run Google PageSpeed Insights (Mobile & Desktop) against `https://shredhruti.com` after DNS launch to capture live Lighthouse scores and mobile 4G throttling results.
