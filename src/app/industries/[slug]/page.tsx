import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getIndustryBySlug, industriesData } from '@/data/industries';
import { getCampaignBySlug } from '@/data/campaigns';
import { createPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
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
      <JsonLd
        data={[
          buildWebPageSchema({
            path: `/industries/${industry.slug}`,
            name: industry.seoTitle,
            description: industry.seoDescription,
          }),
          buildBreadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Industries', href: '/industries' },
            { label: industry.title },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
          { label: industry.title },
        ]}
        eyebrow={industry.hasDemonstratedWork ? 'Demonstrated Sector' : 'Sector Capability'}
        title={industry.headline}
        description={industry.overview}
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Sector Snapshot
            </p>
            <dl className="mt-3.5 space-y-2.5 text-[14px]">
              <div className="border-b border-white/10 pb-2.5">
                <dt className="text-[12px] text-[#FAF8F2]/75">Sector Focus</dt>
                <dd className="mt-0.5 font-semibold text-[#FAF8F2]">{industry.title}</dd>
              </div>
              <div className="border-b border-white/10 pb-2.5">
                <dt className="text-[12px] text-[#FAF8F2]/75">Experience Type</dt>
                <dd className="mt-0.5 font-semibold text-[#DFC47B]">
                  {industry.hasDemonstratedWork
                    ? 'Demonstrated Portfolio Sector'
                    : 'Custom Sector Application'}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#FAF8F2]/75">Deployment Scope</dt>
                <dd className="mt-0.5 font-semibold text-[#FAF8F2]">
                  Screened Promoters, Hosts &amp; Field Supervisors
                </dd>
              </div>
            </dl>
          </div>
        }
      >
        <Link
          href="/request-a-quote"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6"
        >
          <span>{industry.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/industries"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>All Industries</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <SectionEyebrow>Sector Capabilities</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.18] text-[#17231E]">
                  Campaign possibilities
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {industry.possibilities.map((item, idx) => {
                    const isOddLast =
                      industry.possibilities.length % 2 === 1 &&
                      idx === industry.possibilities.length - 1;
                    return (
                      <li
                        key={item}
                        className={`flex items-center gap-3 rounded-xl border border-[#DFD8C6] bg-[#FAF9F5] px-4 py-3.5 text-[15px] font-medium text-[#17231E] ${
                          isOddLast ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#06452F]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5DFCF] border-l-4 border-l-[#C6A13B] bg-[#FAF9F5] p-5 sm:p-6">
                <h2 className="font-editorial text-[clamp(1.45rem,2.3vw,1.85rem)] font-medium text-[#17231E]">
                  Portfolio context
                </h2>
                <p className="mt-2 text-[15.5px] leading-[1.68] text-[#2F3D36]">
                  {industry.portfolioContext}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6 sm:p-7">
                <SectionEyebrow>Planning Your Activity</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[24px] font-medium text-[#17231E] sm:text-[26px]">
                  Discuss your sector brief
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#2F3D36]">
                  {industry.planningNote}
                </p>
                <div className="mt-5">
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
        <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
          <Container>
            <SectionEyebrow>Related Portfolio Context</SectionEyebrow>
            <h2 className="mt-2 font-editorial text-[clamp(1.7rem,2.7vw,2.3rem)] font-medium leading-[1.15] text-[#17231E]">
              {industry.hasDemonstratedWork
                ? 'Campaign highlights in this sector'
                : 'Comparable community outreach examples'}
            </h2>
            <div
              className={`mt-5 grid gap-6 ${
                relatedCampaigns.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
              }`}
            >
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
