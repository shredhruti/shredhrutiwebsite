import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { campaignsData, getCampaignBySlug } from '@/data/campaigns';
import { getServiceBySlug } from '@/data/services';
import { getIndustryBySlug } from '@/data/industries';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Heading } from '@/components/ui/Heading';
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

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Campaigns', href: '/campaigns' },
          { label: campaign.brand },
        ]}
        eyebrow={campaign.category}
        title={campaign.headline}
        description={campaign.contribution}
      >
        <Button href="/request-a-quote" variant="primary">
          <span>{campaign.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </PageHero>

      <Section surface="white">
        <Container>
          {campaign.imageSrc ? (
            <div className="mb-10 overflow-hidden rounded-[12px] border border-[var(--border-default)] bg-[var(--background-warm)]">
              <div className="relative aspect-[16/9] max-h-[540px] w-full">
                <Image
                  src={campaign.imageSrc}
                  alt={campaign.imageAlt ?? campaign.title}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  style={{ objectPosition: campaign.imagePosition ?? '50% 25%' }}
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--background-warm)] p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-accent)]">
                  Campaign Objective
                </p>
                <p className="mt-2.5 font-editorial text-2xl font-medium text-[var(--text-heading)]">
                  {campaign.objective}
                </p>
              </div>

              <div>
                <h2 className="font-editorial text-h3 text-[var(--text-heading)]">
                  Shre Dhruti Agency’s Role &amp; Execution
                </h2>
                <p className="mt-3 text-lead text-[var(--text-secondary)]">
                  {campaign.contribution}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {campaign.executionNote}
                </p>
              </div>

              <div>
                <h2 className="font-editorial text-h3 text-[var(--text-heading)]">
                  Services Delivered
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {campaign.servicesDelivered.map((svc) => (
                    <li
                      key={svc}
                      className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--background-warm)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                        aria-hidden="true"
                      />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {campaign.gallery && campaign.gallery.length > 0 ? (
                <div>
                  <h2 className="mb-4 font-editorial text-h3 text-[var(--text-heading)]">
                    Campaign Photo Gallery
                  </h2>
                  <CampaignGallery images={campaign.gallery} brand={campaign.brand} />
                </div>
              ) : null}
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[12px] border border-[#E3E2DA] bg-[#FAF8F2] p-6 sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85681C]">
                  Campaign Summary
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="border-b border-[#E3E2DA] pb-3">
                    <dt className="text-[#65736B]">Brand / Event</dt>
                    <dd className="mt-1 font-semibold text-[#17231E]">{campaign.brand}</dd>
                  </div>
                  <div className="border-b border-[#E3E2DA] pb-3">
                    <dt className="text-[#65736B]">Category</dt>
                    <dd className="mt-1 font-semibold text-[#17231E]">{campaign.category}</dd>
                  </div>
                  {relatedService ? (
                    <div className="border-b border-[#E3E2DA] pb-3">
                      <dt className="text-[#65736B]">Primary Service</dt>
                      <dd className="mt-1">
                        <Link
                          href={`/services/${relatedService.slug}`}
                          className="font-semibold text-[#06452F] hover:text-[#917221] hover:underline"
                        >
                          {relatedService.title} →
                        </Link>
                      </dd>
                    </div>
                  ) : null}
                  {relatedIndustry ? (
                    <div>
                      <dt className="text-[#65736B]">Sector</dt>
                      <dd className="mt-1">
                        <Link
                          href={`/industries/${relatedIndustry.slug}`}
                          className="font-semibold text-[#06452F] hover:text-[#917221] hover:underline"
                        >
                          {relatedIndustry.title} →
                        </Link>
                      </dd>
                    </div>
                  ) : null}
                </dl>
                <div className="mt-6">
                  <Button href="/request-a-quote" variant="primary" className="w-full">
                    {campaign.ctaLabel}
                  </Button>
                </div>
              </div>

              <Link
                href="/campaigns"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Campaigns</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {relatedCampaigns.length > 0 ? (
        <Section surface="warm">
          <Container>
            <Heading
              eyebrow="More Selected Work"
              title="Explore related campaigns"
            />
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCampaigns.map((item) => (
                <CampaignCard key={item.slug} campaign={item} variant="editorial" />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <FinalCtaSection />
    </>
  );
}
