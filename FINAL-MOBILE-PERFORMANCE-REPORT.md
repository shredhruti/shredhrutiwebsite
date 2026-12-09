# Final Mobile Performance Optimization & Production Freeze Report — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Report Date:** 2026-12-09  
**Codebase Status:** **FROZEN FOR PRODUCTION DEPLOYMENT**

---

## 1. Bottlenecks Identified (Evidence from Lighthouse Mobile Trace & Network Waterfall)

1. **Slide 2 Hero Image Contention During LCP:** [CinematicHero.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/CinematicHero.tsx) mounted both Slide 0 (`brand-promotions.jpg`) and Slide 1 (`automotive-promotions.jpg`) immediately at hydration (`t = 401ms`), splitting mobile Slow-4G bandwidth before Slide 0 finished downloading.
2. **Below-the-Fold `<link rel="preload">` Contention:** [CampaignMarquee.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/CampaignMarquee.tsx) passed `eager={idx === 0}`, causing Next.js 16 / React 19 to emit `<link rel="preload" as="image">` for below-the-fold `ktm-mall-showcase.webp` inside `<head>`.
3. **Oversized Homepage RSC Payload:** [src/app/page.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/page.tsx) passed all `33` full `CampaignItem` objects (including `overview`, `objective`, `deliverables`, `highlights`, and `gallery` arrays) to `<CampaignMarquee />`.
4. **Hydration-Time Forced Reflows & Off-Screen RAF Loops:** Both [CampaignMarquee.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/CampaignMarquee.tsx) and [ClientLogoMarquee.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/ClientLogoMarquee.tsx) called `getBoundingClientRect().width` synchronously inside `useEffect`, and `CampaignMarquee` initialized `isInViewport = true`, running off-screen `requestAnimationFrame` ticks during mobile load.

---

## 2. Optimizations Implemented & Files Modified

| File | Optimization Implemented |
| :--- | :--- |
| [src/components/sections/CinematicHero.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/CinematicHero.tsx) | Deferred mounting `nextPreloadIndex` via `preloadUnlocked` (`2500ms` timer or immediate unlock on slide click), giving Slide 0 uncontested bandwidth during LCP while still preloading Slide 1 4 seconds ahead of the `6.5s` transition. |
| [src/app/page.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/page.tsx) | Mapped `carouselCampaigns` to only the 8 fields rendered by `CampaignMarquee` (`slug`, `title`, `shortTitle`, `brand`, `category`, `imageSrc`, `imageAlt`, `imagePosition`), stripping unused narrative/gallery fields from the homepage RSC payload. |
| [src/components/sections/CampaignMarquee.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/CampaignMarquee.tsx) | Typed `CampaignMarqueeItem`, removed `eager={idx === 0}` so below-the-fold images do not inject `<link rel="preload">` into `<head>`, initialized `isInViewport` to `false` until `IntersectionObserver` fires, and scheduled initial `measure()` via `requestAnimationFrame`. |
| [src/components/sections/ClientLogoMarquee.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/ClientLogoMarquee.tsx) | Deferred initial `updateDuration()` (`getBoundingClientRect()`) to `requestAnimationFrame` so initial React hydration triggers zero forced synchronous reflows. |

---

## 3. Before-and-After Comparison & Repeated Lighthouse Runs (`5` Mobile + `5` Desktop)

*(All audits executed via headless Chromium Lighthouse against `npx next start -p 3099` on identical Slow 4G Mobile / Desktop presets. Laboratory results, not real-user CrUX telemetry.)*

### Homepage (`/`) Mobile — Before vs. After (5 Valid Runs)
- **Before Optimization:** Performance `85–90`, Accessibility `100`, BP `100`, SEO `100`, LCP `2.0s–3.3s`, TBT `300ms–390ms`, CLS `0`, Transfer `746 KiB` (`51` requests).
- **After Optimization (5 Independent Mobile Runs):**
  1. Run 1: Perf **`91`**, A11y `100`, BP `100`, SEO `100`, FCP `1.3s`, LCP `3.1s`, TBT `180ms`, CLS `0`, `680 KiB` (`49` reqs)
  2. Run 2: Perf **`96`**, A11y `100`, BP `100`, SEO `100`, FCP `1.3s`, LCP `2.2s`, TBT `180ms`, CLS `0`, `679 KiB` (`48` reqs)
  3. Run 3: Perf **`92`**, A11y `100`, BP `100`, SEO `100`, FCP `1.3s`, LCP `2.0s`, TBT `310ms`, CLS `0`, `679 KiB` (`48` reqs)
  4. Run 4: Perf **`92`**, A11y `100`, BP `100`, SEO `100`, FCP `1.3s`, LCP `2.1s`, TBT `310ms`, CLS `0`, `680 KiB` (`49` reqs)
  5. Run 5: Perf **`94`**, A11y `100`, BP `100`, SEO `100`, FCP `1.3s`, LCP `2.0s`, TBT `270ms`, CLS `0`
- **Mobile Summary (Min / Median / Max):**
  - Performance: **`91` / `92` / `96`** *(Accessibility `100`, Best Practices `100`, SEO `100`, CLS `0.0000`)*
  - LCP: **`2.0s` / `2.1s` / `3.1s`** | FCP: **`1.3s`** | TBT: **`180ms` / `270ms` / `310ms`**
  - Transfer Size: **`679–680 KiB`** (`-66 KiB` vs. baseline `746 KiB`)

### Homepage (`/`) Desktop — 5 Valid Runs
- Runs 1–5: **Performance `100` (`5/5`) | Accessibility `100` (`5/5`) | Best Practices `100` (`5/5`) | SEO `100` (`5/5`) | CLS `0` (`5/5`)**
- Desktop Summary (Min / Median / Max): FCP `0.3s` / `0.4s` / `0.4s`, LCP `0.5s` / `0.5s` / `0.6s`, TBT `20ms` / `30ms` / `40ms`, Transfer `840–896 KiB`.

### Representative Subpages (Mobile Lighthouse)
- `/services/brand-activations`: **Perf `96` | A11y `100` | BP `100` | SEO `100`** (`FCP 1.0s`, `LCP 1.6s`, `TBT 220ms`, `CLS 0`)
- `/contact`: **Perf `83` | A11y `100` | BP `96` | SEO `100`** (`FCP 1.0s`, `LCP 3.3s`, `TBT 370ms`, `CLS 0`)

---

## 4. Regression Testing & Remaining Trade-Offs

- **Full Verification Passed After Final Edit:** `npm run lint` (**PASS**), `npm run typecheck` (**PASS**), `npm run build` (**PASS**, `78/78` static pages), `npm run seo:check` (**PASS**, `4/4`), `npm run test` (**PASS**, `15/15` including WCAG 2.2 AA Axe checks), `npm audit` (`0` vulnerabilities).
- **Documented Technical Trade-Offs (Stopping Point Before Over-Optimization):**
  - Keeping `/contact` and `/request-a-quote` backed by `react-hook-form` + `zod` provides accessible inline validation and WhatsApp brief formatting; removing them solely for Slow-4G lab TBT would degrade conversion UX.
  - Preserving crisp hero carousel imagery (`quality={90}`), Google Fonts (`Playfair_Display` + `Manrope`), and client/campaign showcases maintains the brand's editorial aesthetic while achieving **`91–96` Mobile** and **`100` Desktop** Performance alongside **`100` Accessibility / Best Practices / SEO** and **`CLS 0.0000`**.

---

## 5. Production Freeze Verdict

**CODEBASE FROZEN & PRODUCTION-READY.** All locally verifiable technical SEO, security, accessibility, cross-browser (`Chromium`, `Firefox`, `WebKit`), cold-cache stability, and performance gates pass. Proceed with external DNS, Vercel custom domain (`https://shredhruti.com`), Search Console, Analytics, and Google Business Profile steps in [POST-DEPLOYMENT-CHECKLIST.md](file:///D:/Projects/Shre%20Dhruti%20Agency/POST-DEPLOYMENT-CHECKLIST.md).
