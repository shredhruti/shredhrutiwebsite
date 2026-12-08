# QA and launch checklist
All items start unchecked. Record date, route, viewport, evidence, result and issue/fix; distinguish not tested from pass.

## Functional
- [ ] All 44 content routes, unknown slug/404, error/loading states; no broken links or images.
- [ ] Desktop dropdowns, mobile drawer, keyboard/Escape/focus restoration, back/forward, breadcrumbs, footer.
- [ ] Service/industry/campaign links, portfolio filters, empty state, gallery/lightbox, FAQ.
- [ ] Contact, quote and recruitment: required/optional fields, invalid inputs, consent, copy and encoded email handoff; no fake success or persistence.
- [ ] Phone and email links correct; WhatsApp only if confirmed.

## Visual and responsive
- [ ] Test 320,360,375,390,414,480,640,768,820,1024,1280,1440,1536,1920,2560px; portrait/landscape where relevant.
- [ ] Review every route at representative mobile/tablet/desktop widths; capture screenshots.
- [ ] No overflow, clipping, overlap, awkward wrapping, excessive gaps, distorted logo, inaccessible controls or overflowing forms.
- [ ] Consistent tokens, typography, spacing, imagery, CTA hierarchy; original lotus preserved; no generic decoration.

## Accessibility
- [ ] WCAG 2.2 AA review: contrast, headings, landmarks, skip link, alt text, labels/errors, keyboard, focus, dialogs, reduced motion, zoom/reflow and touch targets.
- [ ] Automated accessibility scan plus manual checks; record limitations.

## Technical
- [ ] npm install; npm run lint; npm run typecheck; npm run test (configured); npm run build; npm start smoke test.
- [ ] No console/hydration errors; review dependency vulnerabilities, SVG safety, encoded URLs and no secrets/backend.
- [ ] Unique titles/descriptions, sitemap, robots, canonical after domain, structured data without invented facts; preview noindex.
- [ ] Measure Lighthouse under documented conditions; target 90+; record LCP/CLS and lab responsiveness proxies; field INP requires real data.

## Launch gates
- [ ] Client confirms logo, photographs, logo permissions, founder copy, services/industries, process, mission/vision and legal text.
- [ ] No fake stats/testimonials/results, no unconfirmed contact/social/address, no misleading imagery.
- [ ] README, deployment instructions, asset inventory, route coverage, actual tool usage and QA report delivered.
- [ ] Domain and production metadata confirmed; client signs off before publishing.
