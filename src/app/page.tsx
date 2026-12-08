import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { companyData } from '@/data/company';
import { campaignsData } from '@/data/campaigns';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Heading } from '@/components/ui/Heading';
import { ServicesEditorialGrid } from '@/components/services/ServicesEditorialGrid';
import { AboutSection } from '@/components/sections/AboutSection';
import { CampaignMarquee } from '@/components/sections/CampaignMarquee';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ClientLogoMarquee } from '@/components/sections/ClientLogoMarquee';
import { CinematicHero } from '@/components/sections/CinematicHero';
import { FounderSection } from '@/components/sections/FounderSection';
import { JoinOurTeamSection } from '@/components/sections/JoinOurTeamSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: siteConfig.defaultSeoTitle,
  description: siteConfig.defaultSeoDescription,
  path: '/',
});

export default function HomePage() {
  const carouselCampaigns = campaignsData.filter((c) => Boolean(c.imageSrc));

  return (
    <>
      {/* 1. Full-Width Cinematic Background Hero */}
      <CinematicHero />

      {/* 2. Client Brand Portfolio Showcase */}
      <section className="border-b border-[#E1DDD2] bg-gradient-to-b from-white via-[#FCFBF8] to-[#FAF9F5] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px]">
          <ClientLogoMarquee showSectionIntro showFooterCta />
        </div>
      </section>

      {/* 3. Signature Editorial "The Human Connection" About Section */}
      <AboutSection />

      {/* 4. The Founder Editorial (Elevated higher for immediate trust) */}
      <FounderSection />

      {/* 5. Photography-Led Services Showcase */}
      <section className="border-b border-[#E8E8E4] bg-[#FAF9F5] py-9 sm:py-12 lg:py-16">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[var(--brand-gold)]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-accent)]">
                  OUR EXPERTISE
                </p>
              </div>
              <h2 className="mt-2 font-editorial text-[28px] font-medium leading-[1.15] text-[var(--brand-primary)] sm:text-[34px] lg:text-[42px]">
                Bringing brands to life.
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
                From engaging brand activations to professional event staffing, we connect
                businesses with people through meaningful on-ground experiences.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/services"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-secondary)]"
              >
                <span>Explore All Services</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="mt-7 sm:mt-8 lg:mt-9">
            <ServicesEditorialGrid />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E4] pt-5">
            <p className="text-[15px] font-medium text-[var(--text-heading)]">
              Have a campaign in mind?
            </p>
            <Link
              href="/request-a-quote"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-secondary)]"
            >
              <span>Discuss Your Campaign</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </section>

      {/* 5. Cinematic Campaign Marquee */}
      <CampaignMarquee campaigns={carouselCampaigns} />

      {/* 6. Industry Ecosystem Showcase */}
      <IndustriesSection />

      {/* 7. Why Us (Emerald Statement Band) */}
      <Section surface="emerald">
        <Container>
          <Heading
            eyebrow={companyData.homeWhyUs.eyebrow}
            title={companyData.homeWhyUs.headline}
            inverse
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {companyData.homeWhyUs.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-[var(--radius-lg)] border border-white/15 bg-white/5 p-6"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-[var(--brand-gold-light)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-editorial text-xl font-medium text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. Connected Campaign Journey */}
      <ProcessSection />

      {/* 9. People. Passion. Possibilities. — Join Our Team */}
      <JoinOurTeamSection />

      {/* 11. Editorial FAQ & Client Assistance */}
      <FAQSection />

      {/* 12. Final CTA */}
      <FinalCtaSection />
    </>
  );
}
