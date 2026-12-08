# Shre Dhruti Agency — Official Corporate Website

Frontend-only corporate website for **Shre Dhruti Agency** (*Brand Promotions | Campaigns | Event Staffing*), built with Next.js App Router, React, TypeScript (strict), Tailwind CSS v4, and Playwright.

## Technology Stack

- **Framework:** Next.js `16.5.1` (App Router, Static Site Generation — 62 pre-rendered routes)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `6.0.3` (strict mode, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS `4.3.5` + centralized CSS design tokens (`src/styles/tokens.css`)
- **Typography:** `Playfair Display` & `Manrope` via `next/font/google`
- **Icons & Motion:** `lucide-react` `1.88.0`, `motion` `15.0.1`
- **Forms & Validation:** `react-hook-form` `7.93.0`, `zod` `4.6.7`, local `mailto:` / clipboard handoff
- **Testing:** Playwright `1.65.2`

## Project Structure

- `src/app/` — App Router pages (58 content/static routes + `not-found`, `error`, `loading`, `sitemap.xml`, `robots.txt`)
- `src/components/` — Reusable UI, layout, navigation, form, service, industry, process, recruitment, FAQ, and campaign components
- `src/data/` — Strongly typed local business content sourced from `WEBSITE-CONTENT.md`
- `src/config/site.ts` — Site identity, contact details, and preview/canonical configuration
- `src/lib/` — Metadata/JSON-LD helpers, Zod validation schemas, and `mailto:` enquiry builders
- `src/styles/tokens.css` — Centralized Royal Emerald & Champagne Gold design tokens
- `tests/` — Playwright end-to-end, security header, responsive, and screenshot verification suite
- `docs/` — Production readiness, security, performance, QA, deployment, and asset documentation

## Prerequisites & Setup

- Node.js `>= 20` and `npm`
- Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL` before deploying to production:

```bash
cp .env.example .env.local
npm install
```

## Scripts

```bash
npm run dev        # Start local Next.js dev server
npm run lint       # Run ESLint across src and tests
npm run typecheck  # Run strict TypeScript type checking
npm run build      # Create optimized production build
npm run start      # Start production server
npm run test       # Run Playwright E2E, responsive, and security header suite
```

## Security & Architecture Notes

- **Frontend-Only Architecture:** No backend, database, authentication, or server-side form submission. All enquiry forms validate locally in the browser and prepare an encoded `mailto:Shredhruti@gmail.com` draft or copyable plain-text message.
- **Security Headers:** Configured in `next.config.ts` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `poweredByHeader: false`).
- **Troubleshooting:** If port `3000` is occupied locally, run `npx next start -p 3099` (Playwright tests use port `3099`).
