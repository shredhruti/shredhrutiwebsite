# Website Architecture

## Rendering Strategy

- **Server Components by default** for all 44 content routes, metadata generation, and JSON-LD structured data.
- **Static Site Generation (`generateStaticParams`)** for `/services/[slug]` (9), `/industries/[slug]` (12), and `/campaigns/[slug]` (10). Unknown slugs return `notFound()`.
- **Client Components (`'use client'`)** strictly scoped to interactive boundaries:
  - `Header.tsx` (desktop dropdowns, mobile drawer, Escape/focus restoration)
  - `Accordion.tsx` (FAQ expand/collapse)
  - `CampaignPortfolioClient.tsx` (category filtering)
  - `ContactForm.tsx`, `QuoteForm.tsx`, `RecruitmentForm.tsx`, `EnquiryPreview.tsx` (local Zod validation, clipboard copy, `mailto:` handoff)
  - `MotionReveal.tsx` (reduced-motion-aware reveal)
  - `error.tsx` (resettable error boundary)

## SEO & Structured Data

- Page-specific `<title>` and `<meta name="description">` via `createPageMetadata()`.
- `Organization` JSON-LD in root layout (`src/app/layout.tsx`).
- `BreadcrumbList` JSON-LD in `Breadcrumbs.tsx`.
- `Service` JSON-LD in `src/app/services/[slug]/page.tsx`.
- `sitemap.ts` and `robots.ts` configured (preview deployments automatically emit `noindex, nofollow` and `Disallow: /`).
