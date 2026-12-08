# SEO Implementation Tracker — Shre Dhruti Agency (`https://shredhruti.com`)

**Last Updated:** 2026-12-09  
**Canonical Domain:** `https://shredhruti.com`

---

## Completed Tasks (Verified in Codebase)

| Priority | Task | Files Modified | Status |
|---|---|---|---|
| **P0** | Configure `https://shredhruti.com` as default canonical URL & `metadataBase` | `src/config/site.ts`, `.env.example`, `src/app/layout.tsx` | Done |
| **P0** | Fix `sitemap.xml` and `robots.txt` to emit `https://shredhruti.com` URLs | `src/app/sitemap.ts`, `src/app/robots.ts`, `tests/site.spec.ts` | Done |
| **P0** | Remove unconfirmed `PostalAddress` from Organization JSON-LD; keep `areaServed: India` | `src/lib/metadata.ts`, `src/config/site.ts` | Done |
| **P0** | Verify zero `.in`, `localhost`, or staging URLs in production SEO config | Codebase-wide scan | Done |
| **P1** | Add `Organization` + `ProfessionalService` + `OfferCatalog` + `WebSite` JSON-LD | `src/lib/metadata.ts`, `src/app/layout.tsx` | Done |
| **P1** | Add `Service` + `BreadcrumbList` JSON-LD and OG image per service | `src/app/services/[slug]/page.tsx` | Done |
| **P1** | Add `BreadcrumbList` JSON-LD on industry & campaign detail pages + campaign OG images | `src/app/industries/[slug]/page.tsx`, `src/app/campaigns/[slug]/page.tsx` | Done |
| **P1** | Add `FAQPage` JSON-LD on `/faq` and `Person` JSON-LD on `/founder` | `src/app/faq/page.tsx`, `src/app/founder/page.tsx` | Done |
| **P1** | Set `noindex, follow` on legal/cookie utility pages and focus `sitemap.xml` on 65 core routes | `src/lib/metadata.ts`, `src/app/privacy-policy/page.tsx`, `src/app/terms-and-conditions/page.tsx`, `src/app/cookies/page.tsx`, `src/app/sitemap.ts` | Done |
| **P1** | Upgrade OpenGraph (`locale: en_IN`) & Twitter (`summary_large_image`) defaults | `src/lib/metadata.ts`, `src/app/layout.tsx` | Done |

---

## Pending / Post-Launch Client Actions

| Priority | Task | Owner | Notes |
|---|---|---|---|
| **P1** | Finalize & remove draft notices from Privacy Policy and Terms & Conditions | Client / Legal | Currently marked `noindex, follow` until finalized |
| **P1** | Evaluate `images.unoptimized: false` in `next.config.ts` if deploying on Vercel/Node | Engineering | Reduces mobile image transfer size when server image optimization is supported |
| **P2** | Verify `https://shredhruti.com` in Google Search Console & submit `/sitemap.xml` | Client / SEO | Required immediately after DNS goes live |
| **P2** | Set up Google Business Profile with verified business contact & service categories | Client / SEO | Improves local & national B2B brand trust |
| **P2** | Monitor Search Console for any legacy URLs needing 301 redirects | Client / SEO | Add redirects in `next.config.ts` only if legacy URLs exist |
