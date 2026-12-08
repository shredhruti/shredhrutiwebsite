# SEO Site Architecture — Shre Dhruti Agency (`https://shredhruti.com`)

**Last Updated:** 2026-12-09  
**Architecture Type:** Next.js 16 App Router Static Pre-Rendered B2B Information Architecture  
**Total Pre-Rendered Routes:** 77 (70 indexable commercial/editorial/case-study URLs + 3 `noindex` legal/utility pages + 4 system endpoints)

---

## 1. Structural Principles

1. **Clean, Lowercase, Hyphen-Separated URLs:** Every route follows semantic, predictable RESTful nesting (`/services/[slug]`, `/industries/[slug]`, `/campaigns/[slug]`, `/insights/[slug]`, `/service-areas`).
2. **Strict Intent Separation:**
   - **B2B Commercial & Conversion:** `/`, `/services`, `/services/*`, `/service-areas`, `/industries/*`, `/request-a-quote`, `/contact`.
   - **Proof & Trust:** `/campaigns`, `/campaigns/*`, `/clients`, `/about`, `/founder`.
   - **Educational & Informational:** `/insights`, `/insights/*`, `/faq`.
   - **Promoter Recruitment (Isolated):** `/join-our-team` (all job-seeker intent isolated here to protect B2B commercial pages).
3. **Zero Orphan Pages:** Every indexable page is linked from Header navigation, Footer navigation (`src/data/navigation.ts`), contextual hub/detail links, and `sitemap.xml`.
4. **Breadcrumbs & Schema:** Accessible breadcrumbs rendered on all internal templates, paired with `BreadcrumbList`, `Organization`, `ProfessionalService`, `WebSite`, `Service`, `FAQPage`, `Person`, and `Article` JSON-LD.

---

## 2. Complete Route Inventory & Canonical Keyword Mapping

| Route | Page Purpose | Primary Keyword Target | Key Internal Links Out | Indexing Status |
|---|---|---|---|---|
| `/` | Brand & Promotional Staffing Home | promotional staffing agency india | `/services`, `/services/*`, `/industries`, `/campaigns`, `/about`, `/request-a-quote` | Index, Follow (`1.0`) |
| `/services` | Central Services Hub | brand promotion and staffing services india | All 9 `/services/*`, `/service-areas`, `/campaigns`, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/brand-activations` | Brand Activations Landing Page | brand activation agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/promotional-campaigns` | Promotional Manpower Landing Page | promotional manpower agency hyderabad | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/event-staffing` | Event Staffing Landing Page | event staffing agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/retail-promotions` | Retail & Sampling Landing Page | retail product sampling agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/product-launches` | Product & Store Launches Page | product launch staffing agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/community-activations` | Gated Community Outreach Page | gated community activation agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/btl-marketing` | BTL & Lookwalker Outdoor Page | BTL marketing agency hyderabad | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/exhibitions-events` | Exhibitions & Trade Show Page | exhibition staffing agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/services/lead-generation` | On-Ground Lead Generation Page | on-ground lead generation agency india | Matching `/industries/*`, `/service-areas`, `/campaigns/*`, related services, `/request-a-quote` | Index, Follow (`0.9`) |
| `/service-areas` | Pan-India & Hyderabad Coverage Hub | brand activation coverage hyderabad and india | `/campaigns/*`, `/services`, `/request-a-quote` | Index, Follow (`0.9`) |
| `/industries` | Industries Directory Hub | industries served promotional staffing | All 12 `/industries/*`, `/campaigns`, `/request-a-quote` | Index, Follow (`0.85`) |
| `/industries/[slug]` (12 routes) | Sector Capability & Proof Pages | `<sector> promotional staffing india` | `/campaigns/*`, `/industries`, `/request-a-quote` | Index, Follow (`0.8`) |
| `/campaigns` | Portfolio & Case Studies Hub | brand activation case studies india | All 33 `/campaigns/*`, `/clients`, `/request-a-quote` | Index, Follow (`0.85`) |
| `/campaigns/[slug]` (33 routes) | Individual Brand Case Studies | `<brand> promotional campaign` | Related `/services/*`, `/industries/*`, `/campaigns`, `/request-a-quote` | Index, Follow (`0.8`) |
| `/insights` | B2B Guides & Resources Hub | brand activation planning guides india | All 3 `/insights/*`, `/services` | Index, Follow (`0.8`) |
| `/insights/[slug]` (3 routes) | Educational B2B Guides | guide-specific long-tail query | Related `/services/*`, `/service-areas`, `/request-a-quote` | Index, Follow (`0.75`) |
| `/clients` | Brand Associations & Proof | shre dhruti agency clients | `/campaigns/*`, `/request-a-quote` | Index, Follow (`0.8`) |
| `/about` | Agency Overview & Manpower Focus | about shre dhruti agency | `/join-our-team`, `/request-a-quote`, `/campaigns` | Index, Follow (`0.9`) |
| `/founder` | Founder Leadership (E-E-A-T) | rekha pandre shre dhruti agency | `/about`, `/contact`, `/request-a-quote` | Index, Follow (`0.75`) |
| `/faq` | Frequently Asked Questions | promotional staffing FAQ india | `/contact`, `/request-a-quote` | Index, Follow (`0.7`) |
| `/request-a-quote` | B2B Quotation Conversion Page | request promotional staffing quote india | WhatsApp submission + `/privacy-policy` | Index, Follow (`0.9`) |
| `/contact` | Direct Contact & Enquiry Page | contact shre dhruti agency | WhatsApp submission + `/request-a-quote` | Index, Follow (`0.9`) |
| `/join-our-team` | Promoter Recruitment (Isolated) | brand promoter jobs hyderabad | WhatsApp application + `/privacy-policy` | Index, Follow (`0.75`) |
| `/privacy-policy`, `/terms-and-conditions`, `/cookies` | Legal & Consent Utility Pages | — | Excluded from `sitemap.xml` | `noindex, follow` |
