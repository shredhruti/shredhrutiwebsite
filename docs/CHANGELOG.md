# Changelog — Shre Dhruti Agency

## [2026-12-08] — Complete Website Transformation & Production Readiness Remediation

### Added
- **Homepage Sections:** Redesigned Hero (`CinematicHero`), Client Brand Marquee (`ClientLogoMarquee`), About (`AboutSection`, `BrandConnectionGraphic`, `BrandPillars`), Photography-Led Services (`ServiceImageCard`, `ServicesEditorialGrid`), Infinite Campaign Carousel (`CampaignMarquee`), Industry Ecosystem (`IndustriesSection`, `IndustryGrid`, `IndustryTile`, `IndustryIcon`), Connected Campaign Journey (`ProcessSection`, `CampaignJourney`, `ProcessTimeline`, `ProcessStep`, `ProcessConnector`), Founder Editorial (`FounderSection`, `FounderPortrait`, `FounderIntroduction`, `LeadershipValues`), Join Our Team (`JoinOurTeamSection`, `TalentOpportunityList`, `TalentOpportunityRow`, `TeamValues`, `RecruitmentCTA`), Editorial FAQ (`FAQSection`, `FAQAccordion`, `ClientAssistancePanel`), Final CTA (`FinalCtaSection`, `CTAValueIndicators`), and Global Footer (`Footer`, `FooterBrand`, `FooterNavigation`, `FooterNavigationGroup`, `FooterContactDetails`, `FooterBottomBar`).
- **Internal Pages:** Created `EditorialHero` and redesigned `/about`, `/founder`, `/join-our-team`, `/services`, `/services/[slug]`, `/industries`, `/industries/[slug]`, `/clients`, `/campaigns/[slug]`, `/contact`, `/request-a-quote` (including `?service=` preselection), `/faq`, `/privacy-policy`, `/terms-and-conditions`, `not-found.tsx`, and `error.tsx`.
- **Brand & Campaign Assets:** Added inverse SVG logo (`shre-dhruti-logo-inverse.svg`), lotus watermark (`shre-dhruti-lotus-watermark.svg`), founder portrait (`rekha-pandre.webp`), 9 service WebP visuals (`public/images/services/`), and updated campaign photography (`public/images/campaigns/`).
- **Security & Docs:** Added OWASP security headers in `next.config.ts`, `serializeJsonLd()` XSS escaping in `src/lib/metadata.ts`, `.env.example`, `.gitignore` rules, updated `README.md`, and audit reports in `docs/`.

### Fixed
- Added `data-scroll-behavior="smooth"` to `<html>` in `src/app/layout.tsx` and `loading="eager"` on the first marquee card to resolve Next.js browser console warnings.
- Updated Playwright test timeouts and added security header, SEO endpoint, asset HTTP 200, and TTFB checks in `tests/site.spec.ts`.
