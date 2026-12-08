# SEO Content Inventory & E-E-A-T Audit — Shre Dhruti Agency (`https://shredhruti.com`)

**Last Updated:** 2026-12-09  
**Editorial Policy:** 100% verified client facts only — zero invented years of experience, headcounts, ratings, awards, testimonials, or unconfirmed branch offices.

---

## 1. Optimised Page-by-Page Content Inventory

| Page / Route | Search Intent | Content & E-E-A-T Improvements Applied | Factual Sources | Remaining Client Requirements |
|---|---|---|---|---|
| `/` (Home) | B2B Commercial Overview | Updated hero, `homeAbout` manpower & retail sampling positioning, founder section, 9 photography-led services, 12 sectors, 5-step process, FAQ strip, and WhatsApp conversion CTAs | `src/data/company.ts`, `src/data/campaigns.ts`, `src/data/founder.ts` | Optional client-approved B2B testimonials when available |
| `/about` | Agency Authority & Manpower | Refined client-approved About copy, highlighted 6 Manpower & Staffing Capabilities, positioned Meet Our Founder prominently, and linked `/join-our-team` & `/request-a-quote` | `src/data/company.ts`, `src/app/about/page.tsx` | Confirm whether physical office address should be published |
| `/founder` | Leadership E-E-A-T | Strengthened Rekha Pandre's leadership narrative around brief alignment, promoter selection, pre-shift briefing, and on-ground quality, with `Person` JSON-LD & portrait | `src/data/founder.ts`, `src/app/founder/page.tsx` | Optional founder background milestones if approved |
| `/services` | Commercial Services Hub | 9-discipline bento showcase + interactive 5-step execution journey + Service & Manpower Coverage summary | `src/data/services.ts`, `src/app/services/page.tsx` | None |
| `/services/[slug]` (9 pages) | Discipline-Specific B2B Intent | Enriched every service with unique H1, challenges addressed, formats, deliverables, 4-step execution process, relevant industries, `/service-areas` link, real case studies, and FAQs | `src/data/services.ts`, `src/app/services/[slug]/page.tsx` | None |
| `/service-areas` & `/service-areas/hyderabad-telangana` | National & Regional B2B Discovery | Documented verified Hyderabad/Telangana footprint (8+ local campaigns), Bengaluru & Kurnool proofs, and Pan-India coordination across South/West/North/East India | `src/data/campaigns.ts`, `src/app/service-areas/**` | Add Wave 2 city pages only as city-specific proofs are approved |
| `/industries` & `/industries/[slug]` (12 pages) | Vertical / Sector Evaluation | Distinguished demonstrated portfolio sectors from capability sectors with crisp deliverables and sector case studies | `src/data/industries.ts`, `src/app/industries/**` | Optional sector photography expansion |
| `/campaigns` & `/campaigns/[slug]` (33 pages) | Portfolio Proof & Brand Trust | Integrated 33 real campaigns (28+ with authentic ground photos including KTM, IKEA, Western Digital, Novotel, Himalaya, CMR, Kushal's, Van Heusen, Swiggy Instamart, CARE Hospitals, Kinder, Orchids) | `src/data/campaigns.ts`, `src/app/campaigns/**` | Optional approved photos for remaining text-only campaigns |
| `/insights` & `/insights/[slug]` (3 pages) | Informational / Buyer Education | Added 3 original B2B operational guides (Activation Briefing, In-Store Sampling, Exhibition & Lookwalker Checklists) with `Article` JSON-LD | `src/data/insights.ts`, `src/app/insights/**` | Expand with new case-backed guides over time |
| `/clients` | Brand Association Trust | 14+ brand mark directory + 9 documented brand case study cards + "Your Brand Next" CTA tile | `src/data/clients.ts`, `src/app/clients/page.tsx` | Confirm logo usage permissions prior to public launch |
| `/faq` | Commercial Objection Handling | Updated FAQs to reflect WhatsApp quotation/application flows, `/service-areas` Pan-India coverage, and B2B terminology (`promotional manpower`, `brand ambassadors`, `BTL lookwalkers`) | `src/data/faqs.ts`, `src/app/faq/page.tsx` | None |
| `/contact` & `/request-a-quote` | B2B Lead Conversion | Local Zod validation + instant WhatsApp handoff (`+91 86883 21599`) + 3-step response expectations | `src/components/forms/*`, `src/lib/enquiry.ts` | None |
| `/join-our-team` | Promoter Recruitment (Isolated) | Isolated promoter/host/anchor application flow via WhatsApp to keep job-seeker traffic separate from B2B service pages | `src/components/forms/RecruitmentForm.tsx`, `src/app/join-our-team/page.tsx` | None |
| `/privacy-policy`, `/terms-and-conditions`, `/cookies` | Compliance & Transparency | Updated Privacy Policy for WhatsApp enquiries; real-time cookie consent preferences on `/cookies`; marked `noindex, follow` until legal drafts are finalised | `src/app/privacy-policy/page.tsx`, `src/app/terms-and-conditions/page.tsx`, `src/app/cookies/page.tsx` | Client/legal review to finalise draft notices |
