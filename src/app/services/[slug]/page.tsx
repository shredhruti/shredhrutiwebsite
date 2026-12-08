import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getServiceBySlug, servicesData } from '@/data/services';
import { serviceImageMap } from '@/data/serviceImages';
import { getCampaignBySlug } from '@/data/campaigns';
import { faqsData } from '@/data/faqs';
import { buildServiceJsonLd, createPageMetadata, serializeJsonLd } from '@/lib/metadata';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { CampaignCard } from '@/components/campaigns/CampaignCard';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedCampaigns = service.relatedCampaignSlugs
    .map((cSlug) => getCampaignBySlug(cSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const relatedServices = service.relatedServiceSlugs
    .map((sSlug) => getServiceBySlug(sSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relevantFaqs = faqsData.slice(0, 4);
  const serviceImage = serviceImageMap[service.slug];
  const serviceJsonLd = buildServiceJsonLd(
    service.title,
    service.seoDescription,
    `/services/${service.slug}`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />

      <EditorialHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
        eyebrow={service.title}
        title={service.headline}
        description={service.overview}
        image={serviceImage}
      >
        <Button href={`/request-a-quote?service=${encodeURIComponent(service.title)}`} variant="primary">
          <span>{service.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </EditorialHero>

      <section className="border-b border-[#E3E2DA] bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <SectionEyebrow>Scope &amp; Formats</SectionEyebrow>
                <h2 className="mt-2.5 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.18] text-[#17231E]">
                  Potential campaign formats
                </h2>
                <p className="mt-2 text-[15px] text-[#65736B]">
                  Formats are tailored to each project&apos;s brief, venue and audience requirements.
                </p>

                <div className="mt-5 overflow-hidden rounded-[10px] border border-[#E3E2DA] bg-[#E3E2DA]">
                  <ul className="grid grid-cols-1 gap-px sm:grid-cols-2">
                    {service.formats.map((format) => (
                      <li
                        key={format}
                        className="flex items-center gap-3 bg-[#FAF9F5] px-4 py-3.5 text-[15px] font-medium text-[#17231E]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#06452F]"
                          aria-hidden="true"
                        />
                        <span>{format}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#E3E2DA] pt-7">
                <h2 className="font-editorial text-[clamp(1.5rem,2.4vw,2rem)] font-medium text-[#17231E]">
                  Why it matters
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.68] text-[#65736B]">
                  {service.whyItMatters}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#E3E2DA] bg-[#FAF8F2] p-6 sm:p-8">
                <SectionEyebrow>Our Approach</SectionEyebrow>
                <h2 className="mt-2.5 font-editorial text-[24px] font-medium text-[#17231E] sm:text-[26px]">
                  Tailored to your brief
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#65736B]">
                  {service.ourApproach}
                </p>
                <div className="mt-6">
                  <Button
                    href={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
                    variant="primary"
                    className="w-full"
                  >
                    {service.ctaLabel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Work */}
      {relatedCampaigns.length > 0 ? (
        <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-10 sm:py-12 lg:py-14">
          <Container>
            <SectionEyebrow>Related Work</SectionEyebrow>
            <h2 className="mt-2.5 font-editorial text-[clamp(1.75rem,2.8vw,2.4rem)] font-medium leading-[1.15] text-[#17231E]">
              Campaigns in this discipline
            </h2>
            <p className="mt-2 text-[15.5px] text-[#65736B]">
              Supplied portfolio highlights demonstrating on-ground execution.
            </p>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {relatedCampaigns.map((campaign) => (
                <CampaignCard key={campaign.slug} campaign={campaign} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Related Services + FAQs */}
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionEyebrow>Related Services</SectionEyebrow>
              <h2 className="mt-2.5 font-editorial text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.15] text-[#17231E]">
                Explore complementary disciplines
              </h2>
              <ul className="mt-5 divide-y divide-[#E3E2DA] overflow-hidden rounded-[10px] border border-[#E3E2DA]">
                {relatedServices.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/services/${rel.slug}`}
                      className="group flex min-h-[52px] items-center justify-between bg-[#FAF9F5] px-4 py-3.5 text-[15px] font-medium text-[#17231E] transition-colors hover:bg-white hover:text-[#06452F]"
                    >
                      <span>{rel.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#06452F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <SectionEyebrow>Service FAQs</SectionEyebrow>
              <h2 className="mt-2.5 font-editorial text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.15] text-[#17231E]">
                Common questions
              </h2>
              <div className="mt-5">
                <Accordion items={relevantFaqs} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
