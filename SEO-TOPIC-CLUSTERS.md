# B2B Organic Content & Topic Cluster Strategy — Shre Dhruti Agency

**Domain:** `https://shredhruti.com`  
**Target Audience:** Brand Managers, Marketing Managers, Trade Marketing Leads, Event Organisers, Corporate Procurement Teams, and Regional Business Owners across India.  
**Core Rule:** Only verified, client-approved guides (`status: 'published'`) are exposed on `/insights`, `/insights/[slug]`, and `sitemap.xml`. New articles remain `status: 'draft'` until factual review and client sign-off.

---

## 1. Hub-and-Spoke Topic Cluster Architecture

Each topic cluster pairs a commercial **Pillar Page** (an existing verified service or hub route) with **Educational Spoke Guides** on `/insights/[slug]` that answer genuine B2B buying, briefing, budgeting, and operational questions.

### Cluster 1: Brand Activation & BTL Strategy
- **Commercial Pillar:** `/services/brand-promotions-activations`, `/services/btl-marketing-campaigns`
- **Target Buyer Questions:**
  - What is brand activation and how does it differ from traditional ATL advertising?
  - How to plan a multi-city brand activation in India? *(Already published: `/insights/how-to-plan-brand-activation-in-india`)*
  - How to measure on-ground BTL campaign effectiveness without vanity metrics?
  - How to coordinate multi-city brand activations from a single agency brief?
- **Supporting Commercial Links:** `/services`, `/locations`, `/case-studies`, `/contact`

### Cluster 2: Event Staffing & Promotional Manpower
- **Commercial Pillar:** `/services/event-staffing-promotional-manpower`
- **Target Buyer Questions:**
  - How to choose an event staffing agency in India? *(Draft ready: `how-to-choose-event-staffing-agency-india`)*
  - What businesses should consider before hiring promotional staff? *(Draft ready: `what-to-consider-before-hiring-promotional-staff`)*
  - How does promotional manpower support marketing campaigns across metros and Tier-2 cities?
  - How to plan manpower requirements and supervisor ratios for corporate events?
  - Common event staffing mistakes that reduce booth engagement (and how to prevent them)
- **Supporting Commercial Links:** `/services/corporate-events-exhibitions`, `/locations/mumbai`, `/locations/delhi-ncr`, `/locations/bengaluru`, `/locations/hyderabad`

### Cluster 3: Retail, Mall & In-Store Product Sampling
- **Commercial Pillar:** `/services/product-sampling-campaigns`, `/services/mall-kiosk-activations`, `/services/retail-in-store-promotions`
- **Target Buyer Questions:**
  - How to organise an in-store promotional campaign across modern trade and malls? *(Draft ready: `how-to-organise-in-store-promotional-campaign`)*
  - How product sampling campaigns work in Indian retail and residential hubs? *(Already published: `/insights/retail-product-sampling-execution-guide`)*
  - Mall kiosk vs. modern trade end-cap activation: which format fits your launch stage?
- **Supporting Commercial Links:** `/industries/fmcg-consumer-goods`, `/industries/retail-shopping-malls`, `/contact`

### Cluster 4: Corporate Exhibitions, Trade Shows & Outdoor BTL
- **Commercial Pillar:** `/services/corporate-events-exhibitions`, `/services/lookwalker-outdoor-btl`, `/services/roadshow-van-activations`
- **Target Buyer Questions:**
  - How to plan exhibition booth staffing and lookwalker outdoor BTL together? *(Already published: `/insights/exhibition-staffing-and-lookwalker-btl-guide`)*
  - Trade show lead-capture workflows: aligning hostesses, product demonstrators, and sales teams
  - How to evaluate roadshow and van activation routes across regional Indian markets
- **Supporting Commercial Links:** `/industries/automotive-mobility`, `/industries/technology-b2b-events`, `/locations`

### Cluster 5: Industry-Specific Execution & Verified Case Studies
- **Commercial Pillar:** `/industries`, `/case-studies`
- **Target Buyer Questions:**
  - FMCG & D2C launch playbooks: combining sampling, society activations, and retail visibility
  - Real estate & automotive BTL: qualified lead generation vs. mass footfall
  - Verified campaign breakdowns (published **only** when client-approved photos, locations, and operational notes exist)
- **Supporting Commercial Links:** `/industries/real-estate-infrastructure`, `/industries/healthcare-pharma`, `/esteemed-clients`

---

## 2. E-E-A-T & Editorial Quality Standards

1. **Verified Authorship:** Every article includes an explicit byline (`Rekha Pandre`, Founder & Brand Activation Consultant, linking to `/founder`, or an approved Shre Dhruti Agency specialist) and ISO `publishedAt` / `updatedAt` timestamps rendered in UI and `Article` JSON-LD.
2. **Operational Proof Over Generic Fluff:** Avoid vague claims. Focus on concrete B2B workflows: briefing templates, shift schedules, supervisor-to-promoter ratios, store permission checklists, stock reconciliation, and attendance verification.
3. **Zero Fabricated Data:** Never invent client names, campaign counts, ROI percentages, or testimonials. Where quantitative case metrics are unavailable, explain operational KPIs buyers *should* track (samples distributed, qualified leads captured, shift adherence, store coverage).
4. **Natural Commercial Conversion:** Each guide links contextually to 2–3 relevant service pages and ends with a clear B2B enquiry CTA (`/contact`) without aggressive popups or keyword stuffing.

---

## 3. Technical Safeguards Implemented in Next.js

- `src/types/index.ts`: Added `InsightStatus = 'published' | 'draft'`, `publishedAt`, `updatedAt?`, `authorName`, `authorRole`, and `authorUrl?` to `InsightArticle`.
- `src/data/insights.ts`: Exported `publishedInsights` (`status === 'published'`) and updated `getInsightBySlug()` to return `undefined` for drafts (`notFound()` at runtime).
- `src/app/insights/page.tsx` & `src/app/insights/[slug]/page.tsx`: Consumes `publishedInsights` only, displays author byline + publication date, and passes `datePublished`, `dateModified`, and `authorName` into `buildArticleSchema()`.
- `src/app/sitemap.ts`: Emits only `publishedInsights` with per-article `updatedAt ?? publishedAt` dates.
