# Shre Dhruti Agency — master development specification
Act as a senior creative director, Next.js architect, frontend engineer, accessibility/SEO specialist and QA lead. Execute the complete project, not just a plan. Read DESIGN-SYSTEM.md, WEBSITE-CONTENT.md, BRAND-ASSETS/README.md and QA-CHECKLIST.md before coding. These are the source of truth; do not invent business facts.

## Setup
Create `D:\Projects\Shre-Dhruti-Agency` (package name `shre-dhruti-agency`). Inspect existing files and Node/npm versions; preserve unrelated work. Initialize Git and latest compatible stable Next.js App Router, React, strict TypeScript, Tailwind CSS, ESLint and Prettier. Use npm, Lucide React, next/font, next/image, optional Motion and React Hook Form/Zod only when useful. Server Components by default; client components only for interactions. Configure `dev`, `build`, `start`, `lint`, `typecheck`, and appropriate test scripts. No backend, database, API routes, server actions for submissions, auth, admin, payments, CRM or secrets. Prefer static generation with generateStaticParams for content routes; document hosting requirements if static export is selected.

## Design resources
Inspect documentation and installed capabilities of Astryx (https://astryx.atmeta.com/), Hallmark (https://github.com/nutlope/hallmark), Magic MCP (https://github.com/21st-dev/magic-mcp), Hairline (https://github.com/lucasmarkes/hairline), Unslop (https://github.com/heydamir/unslop), UI UX Pro Max, frontend design, accessibility, browser testing and Playwright skills. Apply relevant principles rather than copying templates. Do not execute untrusted scripts or install without reviewing permissions/licences. Record which resources were actually used and unavailable; continue with sound design principles if blocked.

## Architecture
Use `src/app` for routes/layout/metadata, `src/components/{ui,layout,navigation,sections,forms,campaigns,services,industries}`, `src/data/{company,founder,services,industries,campaigns,clients,faqs,navigation}.ts`, `src/config/site.ts`, `src/lib/{validation,enquiry,metadata,utils}.ts`, `src/types`, `src/styles/tokens.css`, `public/{brand,images,clients}`, `tests`, `docs`. Keep typed local content, reusable components and clear boundaries. Copy specification files into docs. Avoid unnecessary abstractions.

## Routes
Implement 13 main routes: /, /about, /founder, /services, /industries, /campaigns, /clients, /join-our-team, /contact, /request-a-quote, /faq, /privacy-policy, /terms-and-conditions. Implement nine /services/[slug], twelve /industries/[slug], ten /campaigns/[slug] entries defined in WEBSITE-CONTENT.md (44 content pages total). Unknown slugs must return 404. Include branded not-found, error and meaningful loading states. Draft legal pages and unconfirmed content must be reviewed before launch.

## Global experience
Header: approved horizontal identity left, Home, About (About Us, Founder, Join Our Team), Services dropdown, Industries, Our Work, Clients, Contact and Get a Quote. Adapt intelligently at intermediate widths. Mobile drawer supports keyboard, focus restoration, Escape and route-close. Footer: brand, company/service links, contact, FAQ, legal, dynamic year; omit unconfirmed social links. Breadcrumbs on inner pages. Components: Container, Section, Heading, Button, PageHero, cards, gallery/lightbox, accordion, process, CTA, form fields/errors, enquiry preview, empty/error states. Portfolio category filtering and related content must work. No dead links or fake controls.

## Conversion forms
Contact: name, company, email, phone, subject, message, consent. Quote: name, company, email, phone, service, campaign type, location, optional date/headcount/budget, description, preferred contact, consent. Recruitment: name, email, phone, city, role, experience, availability, languages, notes, consent. Validate locally, label required/optional fields, show accessible errors, provide review/copy and encoded mailto handoff to Shredhruti@gmail.com. Explain visitor must send the message; no simulated submission, storage or resume upload. WhatsApp only after confirmation. Phone tel:+918688321599. Avoid sensitive identifiers. Do not invent address or map.

## SEO, security and performance
Unique metadata, semantic headings, internal links, breadcrumbs, sitemap/robots and canonical URLs once domain confirmed. Organization/WebSite/Service/BreadcrumbList structured data only with supported facts. No fake ratings. Preview deployments should not be indexed. Optimize images and fonts, minimize JS, prevent layout shifts, respect reduced motion. Inspect SVGs, encode links, avoid unsafe HTML, review dependencies. Target WCAG 2.2 AA and Lighthouse 90+ (measure, do not guarantee); LCP <=2.5s, INP <=200ms, CLS <=0.1 as field targets, not claims from lab tests.

## Execution
1. Inspect environment, assets, references and content; create route/asset inventory.
2. Initialize project, design tokens, typography and reusable components.
3. Build global layout and homepage, then all corporate, service, industry and campaign pages.
4. Build conversion pages, FAQ, legal/system pages and metadata.
5. Test every route, form and navigation; visually inspect desktop/tablet/mobile; fix issues.
6. Run lint, typecheck, tests and production build. Document actual outcomes and screenshots, missing assets, approvals and limitations. Do not mark unchecked work complete.
7. Provide README, architecture/design docs, QA report and Vercel deployment instructions. No fake data, unfinished pages, generic templates or backend. Preserve client-approved logo geometry. Do not publish without client approval of assets and claims.
