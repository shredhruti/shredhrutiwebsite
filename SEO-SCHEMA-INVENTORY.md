# SEO Schema.org & JSON-LD Inventory — Shre Dhruti Agency (`https://shredhruti.com`)

**Last Updated:** 2026-12-09  
**Architecture:** Centralised schemas in `src/lib/schema.ts` rendered via `src/components/seo/json-ld.tsx` (`JSON.stringify(data).replace(/</g, '\\u003c')`).

---

## 1. Implemented Schema Types & Graph Connections

| Schema `@type` | Stable `@id` Pattern | Applicable Routes | Source Data | Valid Schema.org vs. Google Rich Results Eligibility |
|---|---|---|---|---|
| `Organization` | `https://shredhruti.com/#organization` | Global (`src/app/layout.tsx`) | `siteConfig`, `SITE_CONFIG` | Valid Schema.org entity + eligible for Google Organization / Logo Knowledge Panel signals (`areaServed: India`, verified phone & email; no unverified `PostalAddress`) |
| `WebSite` | `https://shredhruti.com/#website` | Global (`src/app/layout.tsx`) | `siteConfig`, `SITE_CONFIG` | Valid Schema.org site identity linked to `/#organization` |
| `WebPage` | `<canonical-url>#webpage` | `/founder`, `/faq`, `/services/[slug]`, `/industries/[slug]`, `/campaigns/[slug]`, `/insights`, `/insights/[slug]`, `/service-areas`, `/service-areas/hyderabad-telangana` | Route metadata | Valid Schema.org page-level graph node (`isPartOf: /#website`, `about: /#organization`) |
| `Service` | `<canonical-url>#service` | All 9 `/services/[slug]` pages | `src/data/services.ts` | Valid Schema.org B2B service node (`provider: /#organization`, `areaServed: India`) |
| `BreadcrumbList` | Inline item list | Internal routes with visible breadcrumbs | Visible `<Breadcrumbs />` hierarchy | Valid Schema.org & eligible for Google Breadcrumb rich results |
| `Person` | `https://shredhruti.com/founder#person` | `/founder` (and referenced in `Organization.founder`) | `src/data/founder.ts` | Valid Schema.org E-E-A-T leadership entity (`worksFor: /#organization`) |
| `Article` | `<canonical-url>#article` | All 3 `/insights/[slug]` guides | `src/data/insights.ts` | Valid Schema.org editorial guide + eligible for Google Article metadata |
| `ImageObject` | Linked via `isPartOf` (`<canonical-url>#webpage`) | Photographed `/campaigns/[slug]` pages | `src/data/campaigns.ts` | Valid Schema.org representative image metadata |
| `FAQPage` | Inline question/answer array | `/faq` only | `src/data/faqs.ts` | Valid Schema.org semantic FAQ markup; note that Google restricts `FAQPage` visual rich results primarily to authoritative government/health domains |

### Intentionally Excluded Schema Types (Compliance)
- **`LocalBusiness` / `PostalAddress`:** Excluded until a verified physical office address and business hours are confirmed by the client.
- **`JobPosting`:** Excluded on `/join-our-team` because it is an open expression-of-interest form rather than dated job vacancies with salaries/locations.
- **`AggregateRating` / `Review` / `Product` / `SoftwareApplication`:** Excluded — zero fabricated ratings, prices, or software claims exist.

---

## 2. Build-Time HTML JSON-LD Validation Results

Validated directly against all compiled `.next/server/app/*.html` files after `npm run build`:
- **Total `<script type="application/ld+json">` blocks parsed:** `210`
- **JSON Syntax / Parse Errors:** `0`
- **External Validation Recommended Post-Launch:** Run `https://shredhruti.com`, `https://shredhruti.com/services/brand-activations`, `https://shredhruti.com/founder`, and `https://shredhruti.com/insights/how-to-plan-brand-activation-in-india` through **Google Rich Results Test** and **Schema.org Validator** once DNS is live.
