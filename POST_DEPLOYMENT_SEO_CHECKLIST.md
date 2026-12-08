# Post-Deployment SEO Verification Checklist — Shre Dhruti Agency

**Official Production Domain:** `https://shredhruti.com`  
**Verification Date:** 2026-12-09  
**Current Live Domain Status:** **PENDING DEPLOYMENT** — Live probe (`curl.exe -I -s --max-time 8 https://shredhruti.com`) returned exit code `6` (host could not be resolved). All live-domain checks below are marked **Pending** until `shredhruti.com` DNS and hosting are active. Local production-build checks (`npm run seo:check`, `npm run test` on `http://localhost:3099`) are verified and passing.

---

## 1. Live Website Verification Commands (`curl` & Browser)

Run these commands from PowerShell/terminal once `shredhruti.com` DNS has propagated:

### A. Redirects, Trailing Slashes & TLS
```powershell
# 1. HTTP to HTTPS single-hop redirect (expect 301 or 308 -> https://shredhruti.com/)
curl.exe -I -s http://shredhruti.com | Select-String -Pattern "HTTP/|location:"

# 2. www to non-www single-hop redirect (expect 301 or 308 -> https://shredhruti.com/)
curl.exe -I -s https://www.shredhruti.com | Select-String -Pattern "HTTP/|location:"

# 3. http://www -> https://shredhruti.com (verify <= 2 hops, zero loops)
curl.exe -IL -s -o NUL -w "status=%{http_code} redirects=%{num_redirects} final=%{url_effective}\n" http://www.shredhruti.com

# 4. Trailing-slash consistency (expect 308/301 -> https://shredhruti.com/about)
curl.exe -I -s https://shredhruti.com/about/ | Select-String -Pattern "HTTP/|location:"

# 5. TLS handshake & certificate validity check
curl.exe -vI https://shredhruti.com 2>&1 | Select-String -Pattern "SSL connection|subject:|issuer:|expire date"
```

### B. Crawl Endpoints, Status Codes & Custom 404
```powershell
# 6. Robots.txt (expect HTTP 200, Sitemap: https://shredhruti.com/sitemap.xml, no Disallow: /)
curl.exe -s -w "\nHTTP:%{http_code}\n" https://shredhruti.com/robots.txt

# 7. Sitemap.xml (expect HTTP 200, all <loc> on https://shredhruti.com)
curl.exe -s -w "\nHTTP:%{http_code}\n" https://shredhruti.com/sitemap.xml | Select-Object -First 30

# 8. Priority pages HTTP 200 check
foreach ($p in @("/", "/services", "/services/brand-activations", "/service-areas", "/service-areas/hyderabad-telangana", "/campaigns", "/clients", "/insights", "/contact", "/request-a-quote")) {
  curl.exe -s -o NUL -w "$p -> HTTP %{http_code}\n" "https://shredhruti.com$p"
}

# 9. Custom 404 & draft-gating check (expect HTTP 404, not 200 or redirect-to-home)
curl.exe -s -o NUL -w "unknown -> HTTP %{http_code}\n" https://shredhruti.com/services/non-existent-page
curl.exe -s -o NUL -w "draft-insight -> HTTP %{http_code}\n" https://shredhruti.com/insights/how-to-choose-event-staffing-agency-india
```

### C. Security Headers & Asset Cache-Control
```powershell
# 10. Security headers on HTML document
curl.exe -I -s https://shredhruti.com | Select-String -Pattern "strict-transport-security|content-security-policy|x-frame-options|x-content-type-options|referrer-policy|permissions-policy|cross-origin-opener-policy"

# 11. Cache-Control headers on static brand/campaign images
curl.exe -I -s https://shredhruti.com/images/hero/brand-promotions.webp | Select-String -Pattern "HTTP/|cache-control|content-type"
```

### D. Browser-Based HTML, Metadata, JSON-LD & Broken-Link Checks
Open `https://shredhruti.com` (and key service/campaign/insight pages) in Chrome DevTools:
- **Canonical & Robots:** Inspect `<head>` for self-referencing `<link rel="canonical" href="https://shredhruti.com/...">` and confirm no `noindex` meta tag exists on public pages.
- **OpenGraph & Social Images:** Verify `og:title`, `og:description`, `og:url`, `og:site_name`, and `og:image` (`https://shredhruti.com/...` returning HTTP `200`).
- **JSON-LD Structured Data:** Confirm `<script type="application/ld+json">` parses cleanly with `https://shredhruti.com` IDs.
- **Image Accessibility & Broken Links:** In Console, confirm `document.querySelectorAll('img')` all have `complete && naturalWidth > 0` and valid `alt` attributes; run `npm run seo:check` locally against production builds before every release.

---

## 2. Search Engine Verification (Post-DNS)

- [ ] **Google Search Console Ownership:** Add `shredhruti.com` Domain property and verify via DNS `TXT` record (see [SEARCH-CONSOLE-SETUP.md](file:///D:/Projects/Shre%20Dhruti%20Agency/SEARCH-CONSOLE-SETUP.md)).
- [ ] **Sitemap Submission:** Submit `https://shredhruti.com/sitemap.xml` in GSC → Sitemaps and confirm `Success`.
- [ ] **URL Inspection & Live URL Test:** Run **Test Live URL** on `/`, `/services`, `/services/brand-activations`, `/service-areas`, `/service-areas/hyderabad-telangana`, `/campaigns`, `/clients`, and `/insights`.
- [ ] **Indexing Requests:** Click **Request Indexing** for the priority URLs above *(note: requesting indexing does not guarantee immediate indexing or ranking)*.
- [ ] **Bing Webmaster Tools:** Import from GSC (or verify via DNS/meta) and submit `https://shredhruti.com/sitemap.xml`.
- [ ] **Search Appearance & Indexing Monitoring:** Watch GSC → Indexing → Pages for `Crawled - currently not indexed`, canonical mismatches, or accidental 404s.

---

## 3. External Validation Tools

1. **Google PageSpeed Insights (`https://pagespeed.web.dev/`):** Test `/`, `/services/brand-activations`, `/campaigns`, and `/contact` on both **Mobile** and **Desktop**.
2. **Chrome DevTools Lighthouse:** Run in Incognito (Production URL, Navigation mode) for **Performance**, **Accessibility**, **Best Practices**, and **SEO**. *(Remember: a 100 Lighthouse SEO score checks technical hygiene, not search ranking performance.)*
3. **Google Rich Results Test (`https://search.google.com/test/rich-results`):** Test `/`, `/services/brand-activations`, `/faq`, `/founder`, and `/insights/how-to-plan-brand-activation-in-india`.
4. **Schema.org Validator (`https://validator.schema.org/`):** Validate `Organization`, `WebSite`, `Service`, `BreadcrumbList`, `Person`, `Article`, and `FAQPage` output.
5. **GA4 DebugView:** After setting `NEXT_PUBLIC_GA_MEASUREMENT_ID`, accept analytics cookies and verify `page_view`, `generate_lead`, `contact_form_submit`, `whatsapp_click`, `phone_click`, and separate `careers_application_submit` events without PII (see [SEO-ANALYTICS-SETUP.md](file:///D:/Projects/Shre%20Dhruti%20Agency/SEO-ANALYTICS-SETUP.md)).
6. **Cross-Device Browser QA:** Verify mobile (`360px–430px`) and desktop (`1280px–1920px`) rendering, forms, WhatsApp CTA, and cookie banner on live HTTPS.

---

## 4. Quality & Core Web Vitals Targets

- Zero unresolved critical technical SEO blockers, zero accidental `noindex` directives, zero broken internal links, zero conflicting canonicals, zero invalid sitemap entries, and zero fabricated structured data.
- **LCP:** ≤ `2.5s` (Mobile & Desktop)
- **INP:** ≤ `200ms`
- **CLS:** ≤ `0.1` (target `0` avoidable layout shifts)
- **Lighthouse Performance:** `> 90` wherever achievable

---

## 5. Actionable Launch-Day, First-Week & First-Month Checklist

### Launch Day (Day 0)
| Task | Owner | Status |
| :--- | :--- | :--- |
| Run `npm run lint`, `npm run typecheck`, `npm run build`, `npm run seo:check`, `npm run test` locally | Engineering / QA | **Completed Locally (`13/13` tests pass)** |
| Set production env vars (`NEXT_PUBLIC_SITE_URL=https://shredhruti.com`, `NEXT_PUBLIC_NOINDEX=false`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`) | Client / DevOps | **Pending** |
| Configure DNS `A` / `CNAME` / `TXT`, TLS certificate, HTTP→HTTPS & `www`→apex redirects | Client / DevOps | **Pending** |
| Run all `curl.exe` checks in Section 1 on live `https://shredhruti.com` | Engineering / QA | **Pending (domain not yet live)** |
| Verify Google Search Console Domain property & submit `https://shredhruti.com/sitemap.xml` | Client / SEO | **Pending** |
| Run URL Inspection + Live URL Test + Request Indexing on priority pages | Client / SEO | **Pending** |

### First Week (Days 1–7)
| Task | Owner | Status |
| :--- | :--- | :--- |
| Verify Bing Webmaster Tools & submit `sitemap.xml` | Client / SEO | **Pending** |
| Run PageSpeed Insights, Lighthouse, Rich Results Test, and Schema.org Validator on live URLs | Engineering / SEO | **Pending** |
| Verify GA4 DebugView events & mark business Key Events (`generate_lead`, `contact_form_submit`, `whatsapp_click`, `phone_click`) | Analytics / Client | **Pending** |
| Claim Google Business Profile, Bing Places, Justdial, and Clutch (Phase 1 of `SEO-BACKLINK-STRATEGY.md`) | Client / Marketing | **Pending** |

### First Month (Days 8–30)
| Task | Owner | Status |
| :--- | :--- | :--- |
| Review GSC Indexing coverage, Core Web Vitals, HTTPS, Manual Actions & Enhancements | SEO / Engineering | **Pending** |
| Record Day-30 baseline metrics (indexed pages, impressions, clicks, CTR, position, non-branded vs. branded, organic leads) | SEO / Analytics | **Pending** |
| Review & approve first P0 article drafts from `SEO-CONTENT-CALENDAR.md` (`status: 'draft'` → `'published'`) | Client (`Rekha Pandre`) | **Pending** |
| Request verified Google/Clutch reviews from 5–8 recent clients using `SEO-OUTREACH-TEMPLATES.md` | Client / Account Team | **Pending** |
