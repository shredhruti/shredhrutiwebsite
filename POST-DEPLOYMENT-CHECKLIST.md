# Post-Deployment Launch & Verification Checklist — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Owner Key:** `DevOps / Engineering` | `SEO / Analytics` | `Client (Rekha Pandre / Marketing)`

---

## 1. Domain, DNS, HTTPS & Redirect Verification (Day 0)
- [ ] **Domain & DNS Propagation:** Confirm `A` (`@`) and `CNAME` (`www`) resolve cleanly to Vercel/hosting (`dig shredhruti.com` / `nslookup shredhruti.com`). *(Owner: Client / DevOps)*
- [ ] **TLS Certificate:** Confirm valid HTTPS certificate for `shredhruti.com` and `www.shredhruti.com` (`curl.exe -vI https://shredhruti.com`). *(Owner: DevOps)*
- [ ] **Single-Hop Redirects:** Verify `http://shredhruti.com`, `http://www.shredhruti.com`, and `https://www.shredhruti.com` redirect to `https://shredhruti.com` cleanly without loops. *(Owner: Engineering)*
- [ ] **Environment Variables:** Confirm `NEXT_PUBLIC_SITE_URL=https://shredhruti.com`, `NEXT_PUBLIC_NOINDEX=false`, and `NEXT_PUBLIC_GA_MEASUREMENT_ID` are set in Production (and `NEXT_PUBLIC_NOINDEX=true` on Preview). *(Owner: DevOps)*
- [ ] **Endpoints:** Confirm HTTP `200` on `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/favicon.ico`, `/images/og/shre-dhruti-og.png`, and HTTP `404` on `/services/non-existent` and draft `/insights/how-to-choose-event-staffing-agency-india`. *(Owner: Engineering)*

## 2. Real-World PageSpeed Insights & Physical Device QA (Day 0–1)
- [ ] **PageSpeed Insights (`https://pagespeed.web.dev/`):** Test Mobile & Desktop on `/`, `/services/brand-activations`, `/service-areas/hyderabad-telangana`, `/campaigns`, and `/contact`. *(Owner: Engineering / SEO)*
- [ ] **Real Physical Devices:** Test iOS Safari and Android Chrome on real phones for hero carousel swipe/controls, WhatsApp floating CTA contrast & tap, click-to-call `tel:+918688321599`, and responsive grids. *(Owner: QA / Client)*
- [ ] **Social Link Previews:** Share `https://shredhruti.com` in WhatsApp & LinkedIn Post Inspector to confirm the crisp emerald lotus preview (`shre-dhruti-og.png`) and favicon display cleanly. *(Owner: Marketing)*

## 3. Contact Delivery & Analytics Verification (Day 1)
- [ ] **Enquiry Delivery:** Submit one real test via `/contact` and `/request-a-quote` on live HTTPS and confirm WhatsApp handoff opens cleanly with `+91 86883 21599` pre-filled; test `tel:+918688321599` and `mailto:Shredhruti@gmail.com`. *(Owner: Client)*
- [ ] **GA4 DebugView:** Accept Analytics in the cookie banner on `https://shredhruti.com` and verify `page_view`, `generate_lead`, `contact_form_submit`, `whatsapp_click`, `phone_click`, and separate `careers_application_submit` appear in GA4 DebugView with zero PII. *(Owner: Analytics)*
- [ ] **GA4 Key Events:** Mark `generate_lead`, `contact_form_submit`, `whatsapp_click`, and `phone_click` as Key Events (keep `careers_application_submit` separate). *(Owner: Analytics)*

## 4. Search Console, Bing & Local Citations (Week 1)
- [ ] **Google Search Console:** Create `shredhruti.com` Domain property, verify via DNS `TXT`, submit `https://shredhruti.com/sitemap.xml`, and run **URL Inspection → Test Live URL → Request Indexing** on priority pages (`/`, `/services`, `/services/*`, `/service-areas/hyderabad-telangana`, `/campaigns`, `/clients`). *(Owner: SEO / Client)*
- [ ] **Bing Webmaster Tools:** Import from GSC (or verify via DNS) and submit `https://shredhruti.com/sitemap.xml`. *(Owner: SEO)*
- [ ] **Google Business Profile & Citations:** Claim & verify `Shre Dhruti Agency` on Google Business Profile (`https://business.google.com`), Bing Places, Justdial, and Clutch (`SEO-BUSINESS-CITATIONS.csv`). *(Owner: Client / Marketing)*

## 5. Ongoing Monitoring (Month 1+)
- [ ] **Indexing & Core Web Vitals:** Review GSC Indexing, CWV, HTTPS, Security, and Manual Actions monthly (`SEARCH-CONSOLE-SETUP.md`). *(Owner: SEO)*
- [ ] **Client Approvals:** Review and approve the 3 P0 `status: 'draft'` articles in `src/data/insights.ts` before publishing, and invite 5–8 past corporate clients to leave genuine reviews (`SEO-OUTREACH-TEMPLATES.md`). *(Owner: Client)*
