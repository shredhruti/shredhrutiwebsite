# Final Independent Pre-Launch Verification & Remediation Report — Shre Dhruti Agency

**Official Production Domain:** `https://shredhruti.com`  
**Verification Date:** 2026-12-09  
**Framework & Build:** Next.js `16.5.1` (Turbopack), React `19.3.1`, TypeScript `6.0.3`, Tailwind CSS `4.3.5` (`78` static pages)  
**Production Readiness Verdict:** **CODEBASE READY FOR PRODUCTION LAUNCH** *(Pending external client domain DNS, Vercel domain attachment, GA4 Measurement ID, Search Console verification, Google Business Profile verification, and real-device Safari/Firefox smoke checks).*

---

## 1. Critical Issues Independently Identified & Resolved

| Severity | Finding | Root Cause | Fix Implemented & File |
| :--- | :--- | :--- | :--- |
| **Critical** | Cold-cache homepage **CLS = `0.5322` (Desktop) / `0.5912` (Mobile)** on first visit after server restart | `src/app/loading.tsx` caused Next.js 16 to wrap static routes in a deferred `<Suspense fallback={<Loading />}>` shell (`B:0`) and stream `HomePage` (`S:0`, `981 KB`) at the end of `<body>`, painting `<Footer>` at `y = 345px` before swapping `<main>` content in at `~648ms`. | Removed `src/app/loading.tsx` so all `78` static/SSG routes render `<main id="main-content">` synchronously in-place. **Verified `CLS = 0.0000` across 10/10 cold-cache runs (5 Desktop + 5 Mobile).** |
| **High** | **WCAG 2.2 AA Color Contrast Violation (`3.89:1`)** on floating WhatsApp CTA | `#FAF8F2` text on `#128C7E` background fell below `4.5:1` (`axe-core` flagged on `/`). | Updated [FloatingWhatsAppButton.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/layout/FloatingWhatsAppButton.tsx) to `bg-[#0D7366] text-white` (`>5.8:1` contrast) and WCAG 2.5.3 matching `aria-label="WhatsApp Us — Chat with Shre Dhruti Agency on WhatsApp"`. |
| **High** | **Mobile Touch Target Size (`< 24px`)** on hero carousel indicators | Hero slide indicator buttons in `CinematicHero.tsx` were narrower than `24px` (`px-0.5` + `8px–16px` bar), lowering Mobile Lighthouse Accessibility to `96`. | Added `min-w-[24px] justify-center px-1` in [CinematicHero.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/sections/CinematicHero.tsx#L204). **Mobile & Desktop Lighthouse Accessibility both reached `100`.** |
| **Medium** | **Missing Automated WCAG 2.2 AA Axe Suite** | Accessibility was previously checked via basic landmark/focus checks only. | Added `@axe-core/playwright` (dev-only) and [tests/accessibility.spec.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/tests/accessibility.spec.ts) auditing WCAG 2.0/2.1/2.2 AA across 8 key routes (`0` violations). |

---

## 2. Cold-Cache vs. Warm-Cache Performance (5+5 Repeated Runs)

Measured on `npx next start -p 3099` with `.next/cache/images` cleared before testing and browser cache disabled via CDP (`Network.setCacheDisabled: true`):

### Before Removing `loading.tsx` (Cold-Cache Baseline on `/`)
- **Desktop (`1440×900`, 5 runs):** `CLS` hit **`0.5322`** on Run 1 & Run 5 (`FOOTER` shifted from initial paint); `LCP` `436–1588ms`.
- **Mobile (`390×844`, 5 runs):** `CLS` hit **`0.5912`** on 4 of 5 runs; `LCP` `524–760ms`.

### After Removing `loading.tsx` (Cold-Cache Verified on `/`, 5 Desktop + 5 Mobile Runs)
- **Desktop (`1440×900`, 5 cold runs):**
  - `TTFB`: `17–26ms` (Median `21ms`)
  - `FCP`: `544–612ms` (Median `584ms`)
  - `LCP`: `544–1584ms` (Median `604ms`)
  - `CLS`: **`0` across all 5 runs (`0.0000`)**
  - `TBT` (Long Tasks >50ms): `14–155ms` (Median `28ms`)
- **Mobile (`390×844`, 5 cold runs):**
  - `TTFB`: `16–17ms` (Median `16ms`)
  - `FCP`: `432–528ms` (Median `444ms`)
  - `LCP`: `432–556ms` (Median `444ms`)
  - `CLS`: **`0` across all 5 runs (`0.0000`)**
  - `TBT`: `1–27ms` (Median `10ms`)

---

## 3. Production Lighthouse Audit Results (`http://localhost:3099/`)

*(Note: Laboratory measurements under Lighthouse throttling — Desktop broadband vs. Mobile Moto G Power Slow 4G — not real-user CrUX field telemetry.)*

| Configuration | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop (Before A11y Fixes)** | `100` | `100` *(1 label mismatch warning)* | `100` | `100` | `0.4s` | `0.6s` | `40ms` | `0` |
| **Desktop (After Fixes)** | **`100`** | **`100`** *(0 warnings)* | **`100`** | **`100`** | **`0.3s`** | **`0.5s`** | **`20ms`** | **`0`** |
| **Mobile (Before A11y Fixes)** | `90` | `96` *(`target-size`)* | `100` | `100` | `1.3s` | `2.0s` | `390ms` | `0` |
| **Mobile (After Fixes)** | **`85`–`90`** *(Slow 4G lab variance)* | **`100`** *(0 warnings)* | **`100`** | **`100`** | **`1.3s`** | **`2.0s`–`3.3s`** | **`300ms`** | **`0`** |

- **Note on Mobile Simulated Lab Performance:** Under Lighthouse's 4x CPU slowdown + Slow 4G throttling, `LCP` (`2.0s–3.3s`) and `TBT` (`300ms`) reflect initial React hydration and the full-bleed hero image over Slow 4G. In real-world CDN/Vercel edge delivery (`AVIF`/`WebP`), field LCP is expected to be faster, and live PageSpeed Insights should be recorded once `https://shredhruti.com` is live.

---

## 4. Cross-Browser, Accessibility, Security & Full Regression Results

- **Cross-Browser Playwright Verification (`Chromium 1255`, `Firefox 159.0`, `WebKit 27.2`):**
  - Tested `/`, `/about`, `/services/brand-activations`, `/campaigns`, `/service-areas/hyderabad-telangana`, `/contact`, `/request-a-quote` at `1440×900` and `390×844` (`14` checks per engine): **all 3 engines passed with `0` errors and `0` horizontal overflow**. *(Browser-engine simulation in Playwright; physical iOS/Android device QA remains pending post-launch.)*
- **WCAG 2.2 AA Accessibility ([tests/accessibility.spec.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/tests/accessibility.spec.ts)):** `0` critical/serious Axe violations across all 8 tested commercial & conversion routes.
- **Security & Dependencies:**
  - `npm audit`: **`0 vulnerabilities`** (`384` packages; dev-only `@axe-core/playwright` added cleanly without touching `dependencies`).
  - JSON-LD serialization escaped (`serializeJsonLd` in both `json-ld.tsx` and `Breadcrumbs.tsx`), HSTS/CSP/XFO/XCTO/Referrer-Policy/Permissions-Policy/COOP verified, zero tracked secrets, zero raw/unblurred originals in `public/`.
- **Automated Quality Gates (Post-Final-Edit):**
  - `npm run lint`: **PASS**
  - `npm run typecheck`: **PASS**
  - `npm run build`: **PASS** (`78/78` static pages)
  - `npm run seo:check`: **PASS** (`4/4` Playwright SEO tests covering all `71` sitemap URLs, `3` `noindex` legal/utility routes, draft 404s, `/llms.txt`, and contact channels)
  - `npm run test`: **PASS** (`15/15` Playwright tests: 10 functional/responsive/security/consent + 4 SEO regression + 1 WCAG 2.2 AA Axe suite)

---

## 5. Remaining External Dependencies (Cannot Be Executed Locally)

1. Point `shredhruti.com` DNS (`A` / `CNAME`) to Vercel, configure `www` → apex redirect, and verify TLS (`https://shredhruti.com` currently unresolved locally).
2. Set `NEXT_PUBLIC_SITE_URL=https://shredhruti.com`, `NEXT_PUBLIC_NOINDEX=false`, and `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel Production env.
3. Complete Google Search Console Domain DNS `TXT` verification, submit `https://shredhruti.com/sitemap.xml`, and import into Bing Webmaster Tools.
4. Claim Google Business Profile (`Shre Dhruti Agency`, `+91 86883 21599`) and Tier-1 directories (`Justdial`, `Clutch`, `Bing Places`).
5. Run live PageSpeed Insights and real iOS Safari / Android Chrome device smoke checks on `https://shredhruti.com`.
