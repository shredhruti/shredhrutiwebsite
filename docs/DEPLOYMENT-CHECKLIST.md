# Deployment Checklist — Shre Dhruti Agency

## Pre-Deployment Configuration

1. Set environment variables in your hosting provider (e.g., Vercel / Node host):
   - `NEXT_PUBLIC_SITE_URL=https://<your-production-domain>` (no trailing slash)
   - `NEXT_PUBLIC_NOINDEX=false` (set `true` on preview/staging branches)
2. Confirm client sign-off on:
   - `/privacy-policy` and `/terms-and-conditions` (remove draft notices once approved)
   - `/clients` brand attribution & logo permissions
   - `/about` Mission & Vision statements
   - `/join-our-team` potential role categories

## Build & Verification Commands

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm run test
```

## Production Start

```bash
npm run start
```

## Rollback Procedure

- On Vercel or containerized hosts, redeploy/promote the previous immutable build artifact or revert to the prior Git release commit and re-run `npm ci && npm run build`.
