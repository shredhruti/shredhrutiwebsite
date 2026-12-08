# QA Test Report — Shre Dhruti Agency

**Date:** 2026-12-08  
**Command:** `npm run test` (`playwright test` against `npx next start -p 3099`)

---

## 1. Automated Test Results (9 / 9 Passed — `41.7s`)

1. **All Content Routes (`52` routes):** Verified HTTP 200, unique `<title>`, single `<h1>`, zero `console.error`, and zero `pageerror` across `/`, `/about`, `/founder`, `/services`, 9 `/services/[slug]`, `/industries`, 12 `/industries/[slug]`, `/campaigns`, 24 `/campaigns/[slug]`, `/clients`, `/join-our-team`, `/contact`, `/request-a-quote`, `/faq`, `/privacy-policy`, `/terms-and-conditions`.
2. **404 Handling:** Verified unknown routes return branded 404 page (`404 — Page Not Found`).
3. **Campaign Portfolio Filters:** Verified filtering all `24` campaigns and category subsets (e.g. `Community activations` -> `3`).
4. **FAQ Accordion:** Verified keyboard/click expand/collapse ARIA state transitions on `/faq`.
5. **Hero Slideshow (Mobile `390×844`):** Verified manual Next/Prev controls, Pause/Play toggle, and all 7 slides.
6. **Conversion Forms:** Verified Zod validation and local `mailto:` handoff preparation on `/contact`, `/request-a-quote`, and `/join-our-team`.
7. **Responsive Overflow & QA Screenshots:** Verified zero horizontal overflow across 18 viewports (`320`, `360`, `375`, `390`, `393`, `414`, `430`, `480`, `640`, `768`, `820`, `1024`, `1280`, `1366`, `1440`, `1536`, `1920`, `2560`) and visually inspected desktop & mobile screenshots.
8. **Campaign Marquee:** Verified Play/Pause toggle, Prev/Next controls, `Explore All Campaigns` link, and exact accessible link count (`17`, zero duplicate screen-reader links).
9. **Security Headers, SEO & Assets:** Verified OWASP headers, `robots.txt` + `sitemap.xml` HTTP 200, all unique image URLs returning HTTP 200, zero broken visible images, and TTFB `< 800ms`.

## 2. Static Checks

- `npm run lint` (`eslint src tests`): **PASS (0 errors)**
- `npm run typecheck` (`tsc --noEmit`): **PASS (0 errors)**
- `npm run build` (`next build`): **PASS (62/62 routes)**
