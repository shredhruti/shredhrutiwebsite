# AI Search Visibility: GEO & AEO Strategy — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Target Platforms:** Google AI Overviews, Google Gemini, ChatGPT Search (`OAI-SearchBot` / `ChatGPT-User`), Perplexity (`PerplexityBot`), Claude Web Search, Microsoft Copilot (Bing index).

---

## 1. Entity Clarity & Authority Signals Implemented

- **Single Canonical Entity (`Organization` + `Person` `@id`):** [src/lib/schema.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/schema.ts) connects `https://shredhruti.com/#organization`, `https://shredhruti.com/#website`, and `https://shredhruti.com/founder#person` (`Rekha Pandre`) consistently across all routes.
- **Server-Rendered HTML:** All service descriptions, Hyderabad locality coverage, verified client lists, FAQs, and case studies render in static/server HTML (78 prerendered routes) — never locked behind login walls or client-only JS rendering.
- **Optional `llms.txt` Implemented ([public/llms.txt](file:///D:/Projects/Shre%20Dhruti%20Agency/public/llms.txt)):** Provides a clean, factual Markdown index of Shre Dhruti Agency's verified services, Hyderabad + Pan-India coverage, founder, and contact channels. *(Treated as a helpful supplementary summary, never as a universal ranking guarantee.)*

---

## 2. Answer Engine Optimisation (AEO) Coverage

Target B2B buyer questions addressed across `/faq`, `/services/*`, `/service-areas/hyderabad-telangana`, and `/insights/*`:
- *Who provides event manpower and brand promoters in Hyderabad?* → `/`, `/services/event-staffing`, `/service-areas/hyderabad-telangana`
- *Can an outstation event organiser hire Hyderabad-based manpower?* → `/service-areas/hyderabad-telangana`, `/service-areas`
- *How do I request a quotation for promotional staffing?* → `/request-a-quote`, `/faq`
- *How do product sampling, mall activations, and lookwalker BTL campaigns work?* → `/services/*`, `/insights/*`

---

## 3. AI Crawler Accessibility & Ethical Rules

- [src/app/robots.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/robots.ts) allows all standard search & AI retrieval crawlers (`User-agent: *`, `Allow: /`, `Disallow: /api/`) while blocking preview deployments (`NEXT_PUBLIC_NOINDEX=true`).
- Zero prompt injection, zero hidden AI text, and zero fabricated statistics/awards.
- AI recommendations cannot be guaranteed; visibility is built through accurate entity facts, third-party citations (`Clutch`, `EVENTFAQS`, `Google Business Profile`), and verified campaign proof.
