# Production Deployment & Infrastructure Guide — Shre Dhruti Agency

**Official Production Domain:** `https://shredhruti.com`  
**Preferred Canonical Origin:** `https://shredhruti.com` (non-www, HTTPS, no trailing slash)  
**Framework:** Next.js `16.5.1` (`npm run build` / `npm run start` or Vercel Managed Hosting)

---

## 1. Domain & Legacy Migration Audit Findings

### Domain Reference Audit (Verified Locally)
- Full-repo scan across `src/`, `next.config.ts`, and `.env.example` confirmed **zero** references to `.in` domains, `localhost`, `vercel.app`, or insecure `http://` asset/page links.
- [src/lib/seo.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/seo.ts) and [src/config/site.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/config/site.ts) enforce `https://shredhruti.com` as `OFFICIAL_PRODUCTION_DOMAIN` and actively reject `localhost`, `127.0.0.1`, `.in`, `.vercel.app`, and `example.com`.
- [src/app/sitemap.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/sitemap.ts) and [src/app/robots.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/robots.ts) both emit `https://shredhruti.com` URLs exclusively.

### Legacy Website / WordPress Audit
- Web search (`site:shredhruti.com OR site:shredhruti.in "Shre Dhruti"`) returned **zero indexed legacy URLs** and **no existing WordPress installation**.
- Per technical SEO best practice, **no speculative WordPress redirect rules** (`/wp-content/*`, `/wp-admin/*`, etc.) were added. Unknown paths cleanly return the branded 404 page (`/_not-found`, HTTP `404`).

---

## 2. DNS, Hosting, HTTPS & Redirect Configuration

### A. Recommended Hosting: Vercel (or Reverse-Proxy Node Host)
1. **Attach Domains in Hosting Dashboard:**
   - Primary (Production): `shredhruti.com`
   - Secondary (Redirect): `www.shredhruti.com` → **308/301 Permanent Redirect to `https://shredhruti.com`** (single-hop edge redirect).
2. **DNS Records at Domain Registrar / Cloudflare:**
   - **Apex (`@` / `shredhruti.com`):** `A` record → `76.76.21.21` *(for Vercel; or hosting provider's IP/ALIAS/CNAME flattening target)*.
   - **WWW (`www`):** `CNAME` record → `cname.vercel-dns.com` *(or hosting provider's CNAME target)*.
   - **Google Search Console Verification:** `TXT` record on `@` → `google-site-verification=<TOKEN_FROM_GSC>`.
   - **Email (if using custom domain email later):** Preserve existing `MX`, `SPF`, `DKIM`, and `DMARC` records untouched.
3. **HTTPS, TLS & Redirect Chain Prevention:**
   - Enable automatic Let's Encrypt / Edge TLS certificate provisioning for both `shredhruti.com` and `www.shredhruti.com`.
   - Enforce **Always Use HTTPS** at the edge/host so `http://shredhruti.com` and `http://www.shredhruti.com` redirect to `https://shredhruti.com` without intermediate hops or loops.
   - [next.config.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/next.config.ts) also includes a host-matched `permanent: true` redirect (`www.shredhruti.com` → `https://shredhruti.com/:path*`) as a fallback for self-hosted Node deployments.

---

## 3. Environment Variables & Preview Deployment Protection

### Production Environment Variables
Configure the following in the hosting provider's **Production** environment (never commit `.env` / `.env.local` to Git; [.gitignore](file:///D:/Projects/Shre%20Dhruti%20Agency/.gitignore) ignores `.env*` except `.env.example`):

| Variable | Production Value | Preview / Staging Value | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://shredhruti.com` | `https://shredhruti.com` (or omit) | Canonical origin & sitemap base URL |
| `NEXT_PUBLIC_NOINDEX` | `false` | `true` | Prevents preview URLs from indexing |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` (real ID) | *(blank)* | Enables GA4 only in production |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | *(optional if using DNS TXT)* | *(blank)* | Optional fallback HTML verification |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | *(optional if using GSC import)* | *(blank)* | Optional Bing Webmaster verification |

### Preview Deployment Safeguards
- [src/config/site.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/config/site.ts) sets `isPreviewDeployment` to `true` whenever `VERCEL_ENV === 'preview'` or `NEXT_PUBLIC_NOINDEX === 'true'`.
- When `isPreviewDeployment` is `true`, [src/app/robots.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/robots.ts) emits `Disallow: /` and page metadata emits `noindex, nofollow`, preventing staging/preview deployments from competing with `https://shredhruti.com`.

---

## 4. Security & Dependency Audit Summary

- **Security Headers ([next.config.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/next.config.ts)):** `Content-Security-Policy`, `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin` are configured and verified by Playwright security header checks.
- **Production Dependencies (`npm audit --omit=dev`):** **0 vulnerabilities** found.
- **Git Hygiene ([.gitignore](file:///D:/Projects/Shre%20Dhruti%20Agency/.gitignore)):** `.env*`, `.next/`, `out/`, `.vercel`, `*.pem`, `/node_modules`, and test artifacts are excluded from version control.

---

## 5. Verification Status: Local vs. Pending Live Steps

### Verified Locally (Completed)
- Production build (`npm run build`), linting (`npm run lint`), TypeScript (`npm run typecheck`), and full Playwright suite (`npm run test`, `10/10` passing).
- Security headers, `/robots.txt`, `/sitemap.xml`, canonical tags, zero broken images, and responsive layout across `320px–2560px`.
- `npm audit --omit=dev` (`0 vulnerabilities`).

### Pending External / Live Deployment Checks (Requires Client Registrar & Hosting Access)
- [ ] Confirm `shredhruti.com` domain ownership and DNS `A` / `CNAME` / `TXT` records are active at the registrar.
- [ ] Verify DNS propagation (`dig shredhruti.com` / `nslookup shredhruti.com`).
- [ ] Confirm live TLS certificate validity on `https://shredhruti.com` and `https://www.shredhruti.com`.
- [ ] Verify single-hop redirects in production:
  - `http://shredhruti.com` → `https://shredhruti.com`
  - `http://www.shredhruti.com` → `https://shredhruti.com`
  - `https://www.shredhruti.com` → `https://shredhruti.com`
- [ ] Confirm `https://shredhruti.com/robots.txt` and `https://shredhruti.com/sitemap.xml` return HTTP `200` on the live domain.
