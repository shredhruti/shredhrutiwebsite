# Search Engine Onboarding & Search Console Setup — Shre Dhruti Agency

**Official Production Domain:** `https://shredhruti.com`  
**Status:** Website-level technical prerequisites are implemented in code; **DNS TXT verification, Search Console property creation, and sitemap submission have NOT been executed yet and require external client domain/account access.**

---

## 1. Completed Website-Level Technical Prerequisites

The following search-engine onboarding foundations are already implemented in the Next.js codebase:

- **Canonical HTTPS Host & URL Rules ([src/lib/seo.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/seo.ts)):** All canonical URLs resolve to `https://shredhruti.com` without trailing slashes, rejecting `localhost`, `.in`, or preview hosts.
- **Dynamic XML Sitemap ([src/app/sitemap.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/sitemap.ts)):** Serves `https://shredhruti.com/sitemap.xml` containing canonical static routes, all service pages, industry pages, service-area pages, campaign pages, and `publishedInsights` (excluding drafts, `/api/`, and non-canonical URLs).
- **Crawl Directives ([src/app/robots.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/robots.ts)):** Serves `https://shredhruti.com/robots.txt`, allowing `/`, `/_next/static/`, `/images/`, `/brand/`, and `/clients/`, blocking `/api/`, and declaring `Sitemap: https://shredhruti.com/sitemap.xml`. Preview deployments emit `Disallow: /` when `NEXT_PUBLIC_NOINDEX=true`.
- **Structured Data ([src/lib/schema.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/schema.ts)):** Server-rendered JSON-LD (`Organization`, `WebSite`, `WebPage`, `Service`, `BreadcrumbList`, `Person`, `Article`, `FAQPage`) ready for Rich Results & Search Console enhancement monitoring.
- **Security Headers & CSP ([next.config.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/next.config.ts)):** Enforces `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and GA4-compatible `Content-Security-Policy`.
- **Optional Meta Verification Support ([src/app/layout.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/layout.tsx)):** Supports `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` environment variables if URL-prefix/meta verification is ever needed alongside DNS TXT.

---

## 2. Google Search Console Onboarding (Requires External Client Access)

### Step 1: Create a Domain Property
1. Sign in to `https://search.google.com/search-console` with the client's official Google account.
2. Click **Add property → Domain** (not URL-prefix alone, so `http`, `https`, `www`, and apex `shredhruti.com` are consolidated).
3. Enter `shredhruti.com` and click **Continue**.

### Step 2: DNS TXT Verification
1. Copy the `google-site-verification=...` TXT record provided by Google Search Console.
2. Log in to the client's domain registrar / DNS provider (e.g., Cloudflare, GoDaddy, Namecheap, Route 53).
3. Add a `TXT` record on `@` (root domain `shredhruti.com`) with TTL `Auto` or `300` seconds.
4. Wait for DNS propagation (usually 5–30 minutes) and click **Verify** in Google Search Console.
5. Keep the TXT record permanently in DNS so verification never drops.
*(Optional: Also add an `https://shredhruti.com/` URL-prefix property if legacy tools or third-party integrations require URL-prefix access.)*

### Step 3: Sitemap Submission
1. In the verified `shredhruti.com` property, open **Indexing → Sitemaps**.
2. Submit `https://shredhruti.com/sitemap.xml`.
3. Confirm status updates to **Success** and verify the discovered URL count matches the live production sitemap (~75+ canonical pages).

### Step 4: URL Inspection, Live URL Testing & Prioritised Indexing Requests
Use **URL Inspection** in Search Console and run **Test Live URL** before clicking **Request Indexing** for the highest-priority commercial & trust pages:

1. **Homepage & Core Trust:**
   - `https://shredhruti.com/`
   - `https://shredhruti.com/about`
   - `https://shredhruti.com/founder`
   - `https://shredhruti.com/contact`
   - `https://shredhruti.com/request-a-quote`
2. **Primary Services Hub & Core Commercial Pages:**
   - `https://shredhruti.com/services`
   - `https://shredhruti.com/services/brand-activations`
   - `https://shredhruti.com/services/promotional-campaigns`
   - `https://shredhruti.com/services/event-staffing`
   - *(Follow with remaining `/services/*` pages over Days 2–4)*
3. **Service-Area Hub & Priority Regional Page:**
   - `https://shredhruti.com/service-areas`
   - `https://shredhruti.com/service-areas/hyderabad-telangana`
4. **Portfolio, Clients & Insights:**
   - `https://shredhruti.com/campaigns`
   - `https://shredhruti.com/clients`
   - `https://shredhruti.com/industries`
   - `https://shredhruti.com/insights`

> [!NOTE]
> **Important Expectation & Policy Notes:**
> - **Requesting indexing does NOT guarantee immediate indexing or search ranking.** Google crawls, evaluates quality/canonical signals, and schedules indexing based on its own crawl budget and relevance algorithms.
> - **Do NOT use Google's Indexing API** for ordinary service pages, location pages, or blog articles. Google restricts the Indexing API strictly to `JobPosting` and `BroadcastEvent` (live video) structured data; unsupported automated indexing techniques can trigger quota blocks or trust issues.

---

## 3. Ongoing Google Search Console Monitoring Checklist

| GSC Report | What to Monitor | Target / Action Trigger | Cadence |
| :--- | :--- | :--- | :--- |
| **Indexing → Pages** | Indexed vs. Excluded (`Crawled - currently not indexed`, `404`, `Soft 404`, `Duplicate without user-selected canonical`) | Investigate any unexpected `noindex`, `404`, or canonical mismatch on sitemap URLs | Weekly (Month 1), then Monthly |
| **Performance → Search results** | Clicks, Impressions, CTR, Average Position across Web & Image search | Track branded vs. non-branded query growth and CTR opportunities | Weekly / Monthly |
| **Experience → Core Web Vitals** | Mobile & Desktop `LCP` (≤2.5s), `INP` (≤200ms), `CLS` (≤0.1) | Fix any URL group flagged `Needs improvement` or `Poor` | Monthly |
| **Experience → HTTPS** | Confirm 100% HTTPS URLs served without mixed content or TLS warnings | Immediate fix if any non-HTTPS URL appears | Monthly |
| **Security & Manual Actions** | Manual Actions & Security Issues tabs | Must both show **No issues detected**; investigate immediately if flagged | Monthly + Email Alerts On |
| **Enhancements (Structured Data)** | `Breadcrumbs`, `FAQ`, `Review/Organization` parsing status | Fix any schema warnings/errors reported by Google | Monthly |

---

## 4. Bing Webmaster Tools & Secondary Discovery

1. **Bing Webmaster Tools (`https://www.bing.com/webmasters`):**
   - Sign in with the client's Microsoft account.
   - **Recommended:** Use **Import from Google Search Console** once GSC is verified for instant verification, OR verify via DNS CNAME/TXT or `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
   - Submit `https://shredhruti.com/sitemap.xml` under **Sitemaps**.
   - **Bonus:** Bing powers organic results for **DuckDuckGo**, **Yahoo India**, and **Microsoft Copilot/Edge**, making Bing verification high-leverage for B2B corporate desktop traffic.
2. **Other Discovery Opportunities:**
   - **Google Business Profile & Bing Places** (covered in [SEO-BUSINESS-CITATIONS.csv](file:///D:/Projects/Shre%20Dhruti%20Agency/SEO-BUSINESS-CITATIONS.csv)) for local map-pack discovery.
   - **Do NOT** use unsupported third-party "ping/auto-submitter" services or mass link-indexing tools.

---

## 5. Baseline SEO & Organic Conversion Reporting Framework

Record Day-0 baseline values immediately after GSC + GA4 verification, then review every 30 days:

| Metric | Data Source | Baseline (Day 0) | 30-Day Target Focus |
| :--- | :--- | :--- | :--- |
| **Indexed Pages** | GSC → Indexing → Pages | *Pending GSC verification* | Confirm sitemap URLs indexed cleanly (`75+` canonical URLs) |
| **Total Organic Impressions** | GSC → Performance | *Pending* | Establish baseline discovery across Hyderabad & Pan-India queries |
| **Total Organic Clicks** | GSC → Performance | *Pending* | Track initial branded + service-page clicks |
| **Average CTR (%)** | GSC → Performance | *Pending* | Identify high-impression / low-CTR titles to refine |
| **Average Position** | GSC → Performance | *Pending* | Track movement for core service + city clusters |
| **Branded Keyword Visibility** | GSC Query Filter (`shre dhruti` / `shredhruti`) | *Pending* | Protect #1 branded rank + sitelinks |
| **Non-Branded Keyword Visibility** | GSC Query Filter (`-shre -dhruti`) | *Pending* | Grow rankings for `brand activation agency`, `event staffing`, `promotional manpower` |
| **Service-Specific Performance** | GSC Page Filter (`/services/*`) | *Pending* | Compare impressions/clicks per service landing page |
| **Organic Business Enquiries** | GA4 (`Organic Search` segment + Key Events: `generate_lead`, `contact_form_submit`, `whatsapp_click`, `phone_click`) | *Pending GA4 ID* | Measure real B2B leads separately from `careers_application_submit` |
