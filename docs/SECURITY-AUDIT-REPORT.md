# Security Audit Report — Shre Dhruti Agency

**Date:** 2026-12-08  
**Scope:** Full codebase, Next.js configuration, HTTP headers, JSON-LD serialization, form handling, dependencies, and environment configuration.

---

## 1. Security Posture Summary

- **Application Model:** Static / SSG frontend-only Next.js App Router application. No database, authentication, file upload, or server-side API endpoints.
- **Dependency Audit:** `npm audit` and `npm audit --omit=dev` both returned **0 vulnerabilities**.

## 2. Remediations Implemented

1. **HTTP Security Headers ([next.config.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/next.config.ts)):**
   - Added `async headers()` for `/:path*` emitting:
     - `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`
     - `X-Content-Type-Options: nosniff`
     - `X-Frame-Options: DENY`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
     - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
     - `Cross-Origin-Opener-Policy: same-origin`
   - Confirmed `poweredByHeader: false` removes `X-Powered-By`.
2. **JSON-LD Script Hardening ([metadata.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/metadata.ts)):**
   - Added `serializeJsonLd()` escaping `<` as `\u003c` and applied it in [layout.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/layout.tsx) and [services/[slug]/page.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/app/services/[slug]/page.tsx).
3. **Environment & `.gitignore` Hygiene ([.env.example](file:///D:/Projects/Shre%20Dhruti%20Agency/.env.example), [.gitignore](file:///D:/Projects/Shre%20Dhruti%20Agency/.gitignore)):**
   - Documented `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_NOINDEX` in `.env.example`.
   - Updated `.gitignore` to keep `!.env.example` tracked while excluding `/artifacts/qa/`, `*.log`, and `Thumbs.db`.
4. **Automated Verification ([site.spec.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/tests/site.spec.ts)):**
   - Verified security headers on the running `next start` production server via Playwright (`Test 9`).
