import { Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { founderData } from '@/data/founder';
import { createPageMetadata } from '@/lib/metadata';
import { buildFounderSchema, buildWebPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Button } from '@/components/ui/Button';
import { FounderPortrait } from '@/components/sections/FounderPortrait';
import { LeadershipValues } from '@/components/sections/LeadershipValues';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: founderData.seoTitle,
  description: founderData.seoDescription,
  path: '/founder',
  image: '/images/founder/rekha-pandre.webp',
});

export default function FounderPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: '/founder',
            name: founderData.seoTitle,
            description: founderData.seoDescription,
          }),
          buildFounderSchema(),
        ]}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
          { label: 'Meet the Founder' },
        ]}
        eyebrow={`${founderData.name} — ${founderData.role}`}
        title={founderData.headline}
        description={founderData.summary}
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <FounderPortrait priority />
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <SectionEyebrow>Agency Leadership</SectionEyebrow>
                <h2 className="mt-2.5 font-editorial text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.15] text-[#17231E]">
                  {founderData.sectionTitle}
                </h2>
                <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.68] text-[#17231E] sm:text-[17px]">
                  {founderData.homeSummary}
                </p>
                <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.68] text-[#65736B] sm:text-[16.5px]">
                  {founderData.sectionBody}
                </p>
              </div>

              <LeadershipValues />

              <div className="rounded-[12px] border border-[#E3E2DA] bg-[#FAF9F5] p-6 sm:p-8">
                <h3 className="font-editorial text-[22px] font-medium text-[#17231E]">
                  {founderData.connectTitle}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#65736B]">
                  {founderData.connectBody}
                </p>
                <div className="mt-5 flex flex-wrap gap-5 text-sm">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
                  >
                    <Phone className="h-4 w-4 text-[#917221]" aria-hidden="true" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
                  >
                    <Mail className="h-4 w-4 text-[#917221]" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
                <div className="mt-5">
                  <Button href="/contact" variant="primary">
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
