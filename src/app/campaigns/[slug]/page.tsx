import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { campaignsData, getCampaignBySlug } from '@/data/campaigns';
import { getServiceBySlug } from '@/data/services';
import { getIndustryBySlug } from '@/data/industries';
import { createPageMetadata } from '@/lib/metadata';
import {
  buildBreadcrumbSchema,
  buildImageObjectSchema,
  buildWebPageSchema,
} from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Button } from '@/components/ui/Button';
import { CampaignCard } from '@/components/campaigns/CampaignCard';
import { CampaignGallery } from '@/components/campaigns/CampaignGallery';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

interface CampaignDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return campaignsData.map((campaign) => ({ slug: campaign.slug }));
}

export async function generateMetadata({ params }: CampaignDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);
  if (!campaign) return {};

  return createPageMetadata({
    title: campaign.seoTitle,
    description: campaign.seoDescription,
    path: `/campaigns/${campaign.slug}`,
    image: campaign.imageSrc,
  });
}

export default async function CampaignDetailPage({ params }: CampaignDetailProps) {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);

  if (!campaign) {
    notFound();
  }

  const relatedService = getServiceBySlug(campaign.relatedServiceSlug);
  const relatedIndustry = getIndustryBySlug(campaign.relatedIndustrySlug);
  const relatedCampaigns = campaignsData
    .filter((c) => c.slug !== campaign.slug && c.imageSrc)
    .slice(0, 3);

  const heroActions = (
    <>
      <Link
        href="/request-a-quote"
        className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6"
      >
        <span>{campaign.ctaLabel}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
      <Link
        href="/campaigns"
        className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span>All Campaigns</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </>
  );

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: `/campaigns/${campaign.slug}`,
            name: campaign.seoTitle,
            description: campaign.seoDescription,
          }),
          buildBreadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Campaigns', href: '/campaigns' },
            { label: campaign.brand },
          ]),
          ...(campaign.imageSrc
            ? [
                buildImageObjectSchema({
                  src: campaign.imageSrc,
                  alt: campaign.imageAlt ?? campaign.title,
                  pagePath: `/campaigns/${campaign.slug}`,
                }),
              ]
            : []),
        ]}
      />
      {campaign.imageSrc ? (
        <EditorialHero
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Campaigns', href: '/campaigns' },
            { label: campaign.brand },
          ]}
          eyebrow={campaign.category}
          title={campaign.headline}
          description={campaign.contribution}
          surface="emerald"
          image={{
            src: campaign.imageSrc,
            alt: campaign.imageAlt ?? campaign.title,
            objectPosition: campaign.imagePosition ?? '50% 25%',
          }}
        >
          {heroActions}
        </EditorialHero>
      ) : (
        <PageHero
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Campaigns', href: '/campaigns' },
            { label: campaign.brand },
          ]}
          eyebrow={campaign.category}
          title={campaign.headline}
          description={campaign.contribution}
          surface="emerald"
          rightSlot={
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
                Campaign Brief
              </p>
              <p className="mt-2 font-editorial text-[21px] font-medium leading-snug text-[#FAF8F2]">
                {campaign.objective}
              </p>
            </div>
          }
        >
          {heroActions}
        </PageHero>
      )}

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5E14]">
                  Campaign Objective
                </p>
                <p className="mt-2 font-editorial text-[22px] font-medium leading-snug text-[#17231E] sm:text-[24px]">
                  {campaign.objective}
                </p>
              </div>

              <div className="border-l-2 border-[#C6A13B] pl-4">
                <h2 className="font-editorial text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium text-[#17231E]">
                  Shre Dhruti Agency&apos;s Role &amp; Execution
                </h2>
                <p className="mt-2 text-[15.5px] leading-[1.65] text-[#2F3D36]">
                  {campaign.contribution}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#35443C]">
                  {campaign.executionNote}
                </p>
              </div>

              <div>
                <h2 className="font-editorial text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium text-[#17231E]">
                  Services Delivered
                </h2>
                <ul className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  {campaign.servicesDelivered.map((svc) => (
                    <li
                      key={svc}
                      className="flex items-center gap-2.5 rounded-xl border border-[#DFD8C6] bg-[#FAF9F5] px-4 py-3 text-[14.5px] font-medium text-[#17231E]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#06452F]"
                        aria-hidden="true"
                      />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {campaign.gallery && campaign.gallery.length > 0 ? (
                <div>
                  <h2 className="mb-3.5 font-editorial text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium text-[#17231E]">
                    Campaign Photo Gallery
                  </h2>
                  <CampaignGallery images={campaign.gallery} brand={campaign.brand} />
                </div>
              ) : null}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6 sm:p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A5E14]">
                  Campaign Summary
                </p>
                <dl className="mt-4 space-y-3.5 text-[14.5px]">
                  <div className="border-b border-[#E3E2DA] pb-3">
                    <dt className="text-[12.5px] font-medium text-[#43524A]">Brand / Event</dt>
                    <dd className="mt-0.5 font-semibold text-[#17231E]">{campaign.brand}</dd>
                  </div>
                  <div className="border-b border-[#E3E2DA] pb-3">
                    <dt className="text-[12.5px] font-medium text-[#43524A]">Category</dt>
                    <dd className="mt-0.5 font-semibold text-[#17231E]">{campaign.category}</dd>
                  </div>
                  {relatedService ? (
                    <div className="border-b border-[#E3E2DA] pb-3">
                      <dt className="text-[12.5px] font-medium text-[#43524A]">Primary Service</dt>
                      <dd className="mt-0.5">
                        <Link
                          href={`/services/${relatedService.slug}`}
                          className="font-semibold text-[#06452F] hover:text-[#7A5E14] hover:underline"
                        >
                          {relatedService.title} &rarr;
                        </Link>
                      </dd>
                    </div>
                  ) : null}
                  {relatedIndustry ? (
                    <div>
                      <dt className="text-[12.5px] font-medium text-[#43524A]">Sector</dt>
                      <dd className="mt-0.5">
                        <Link
                          href={`/industries/${relatedIndustry.slug}`}
                          className="font-semibold text-[#06452F] hover:text-[#7A5E14] hover:underline"
                        >
                          {relatedIndustry.title} &rarr;
                        </Link>
                      </dd>
                    </div>
                  ) : null}
                </dl>
                <div className="mt-5">
                  <Button href="/request-a-quote" variant="primary" className="w-full">
                    {campaign.ctaLabel}
                  </Button>
                </div>
              </div>

              <Link
                href="/campaigns"
                className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#06452F] transition-colors hover:text-[#7A5E14]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Campaigns</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {relatedCampaigns.length > 0 ? (
        <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
          <Container>
            <SectionEyebrow>More Selected Work</SectionEyebrow>
            <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
              Explore related campaigns
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCampaigns.map((item) => (
                <CampaignCard key={item.slug} campaign={item} variant="editorial" />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCtaSection />
    </>
  );
}
