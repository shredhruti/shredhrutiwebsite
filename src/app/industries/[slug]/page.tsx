import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getIndustryBySlug, industriesData } from '@/data/industries';
import { getCampaignBySlug } from '@/data/campaigns';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Button } from '@/components/ui/Button';
import { CampaignCard } from '@/components/campaigns/CampaignCard';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

interface IndustryDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industriesData.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: IndustryDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return createPageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryDetailProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relatedCampaigns = industry.relatedCampaignSlugs
    .map((cSlug) => getCampaignBySlug(cSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
          { label: industry.title },
        ]}
        eyebrow={industry.hasDemonstratedWork ? 'Demonstrated Sector' : 'Potential Sector Application'}
        title={industry.headline}
        description={industry.overview}
      >
        <Button href="/request-a-quote" variant="primary">
          <span>{industry.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <SectionEyebrow>Sector Capabilities</SectionEyebrow>
                <h2 className="mt-2.5 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.18] text-[#17231E]">
                  Campaign possibilities
                </h2>
                <div className="mt-5 overflow-hidden rounded-[10px] border border-[#E3E2DA] bg-[#E3E2DA]">
                  <ul className="grid grid-cols-1 gap-px sm:grid-cols-2">
                    {industry.possibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 bg-[#FAF9F5] px-4 py-3.5 text-[15px] font-medium text-[#17231E]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#06452F]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#E3E2DA] pt-7">
                <h2 className="font-editorial text-[clamp(1.5rem,2.4vw,2rem)] font-medium text-[#17231E]">
                  Portfolio context
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.68] text-[#65736B]">
                  {industry.portfolioContext}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#E3E2DA] bg-[#FAF8F2] p-6 sm:p-8">
                <SectionEyebrow>Planning Your Activity</SectionEyebrow>
                <h2 className="mt-2.5 font-editorial text-[24px] font-medium text-[#17231E] sm:text-[26px]">
                  Discuss your sector brief
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#65736B]">
                  {industry.planningNote}
                </p>
                <div className="mt-6">
                  <Button href="/request-a-quote" variant="primary" className="w-full">
                    {industry.ctaLabel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {relatedCampaigns.length > 0 ? (
        <section className="bg-[#FAF9F5] py-10 sm:py-12 lg:py-14">
          <Container>
            <SectionEyebrow>Related Portfolio Context</SectionEyebrow>
            <h2 className="mt-2.5 font-editorial text-[clamp(1.75rem,2.8vw,2.4rem)] font-medium leading-[1.15] text-[#17231E]">
              {industry.hasDemonstratedWork
                ? 'Campaign highlights in this sector'
                : 'Comparable community outreach examples'}
            </h2>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {relatedCampaigns.map((campaign) => (
                <CampaignCard key={campaign.slug} campaign={campaign} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCtaSection />
    </>
  );
}
