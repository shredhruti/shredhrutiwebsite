# Deployment Guide (Vercel — Frontend Only)

## Prerequisites

- Confirm production domain and set environment variable:
  - `NEXT_PUBLIC_SITE_URL=https://<confirmed-domain>`
- For preview/staging deployments, Vercel automatically sets `VERCEL_ENV=preview`, which causes `src/config/site.ts` and `src/app/robots.ts` to emit `noindex, nofollow` and `Disallow: /`.

## Build & Deploy Settings

- **Framework Preset:** Next.js
- **Root Directory:** `.` (`D:\Projects\Shre Dhruti Agency`)
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output:** Standard Next.js static/SSG output (`.next`)

## Pre-Publish Checklist

1. Replace placeholder `BrandLogo.tsx` SVG with client-approved logo SVG and add favicon/OG image.
2. Add approved founder portrait and campaign photographs to `public/images/` and wire them into `/founder`, `/campaigns`, and `/campaigns/[slug]`.
3. Obtain client sign-off on `docs/CONTENT-REVIEW.md` (proposed copy, client claims, legal pages).
4. Set `NEXT_PUBLIC_SITE_URL` in Vercel Production environment variables and redeploy.
