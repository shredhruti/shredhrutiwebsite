import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getServiceBySlug, servicesData } from '@/data/services';
import { getIndustryBySlug } from '@/data/industries';
import { serviceImageMap } from '@/data/serviceImages';
import { getCampaignBySlug } from '@/data/campaigns';
import { faqsData } from '@/data/faqs';
import { createPageMetadata } from '@/lib/metadata';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildWebPageSchema,
} from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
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
    image: serviceImageMap[service.slug]?.src,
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

  const relevantIndustries = service.relevantIndustrySlugs
    .map((iSlug) => getIndustryBySlug(iSlug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const relevantFaqs = faqsData.slice(0, 4);
  const serviceImage = serviceImageMap[service.slug];

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: `/services/${service.slug}`,
            name: service.seoTitle,
            description: service.seoDescription,
          }),
          buildServiceSchema({
            name: service.title,
            description: service.seoDescription,
            path: `/services/${service.slug}`,
          }),
          buildBreadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]),
        ]}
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
        surface="emerald"
        image={serviceImage}
      >
        <Link
          href={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6"
        >
          <span>{service.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/services"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>All Services</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </EditorialHero>

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <SectionEyebrow>Scope &amp; Formats</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.18] text-[#17231E]">
                  Potential campaign formats
                </h2>
                <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2F3D36]">
                  Formats are tailored to each project&apos;s brief, venue and audience requirements.
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.formats.map((format, idx) => {
                    const isOddLast =
                      service.formats.length % 2 === 1 && idx === service.formats.length - 1;
                    return (
                      <li
                        key={format}
                        className={`flex items-center gap-3 rounded-xl border border-[#DFD8C6] bg-[#FAF9F5] px-4 py-3.5 text-[15px] font-medium text-[#17231E] ${
                          isOddLast ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#06452F]"
                          aria-hidden="true"
                        />
                        <span>{format}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5DFCF] border-l-4 border-l-[#C6A13B] bg-[#FAF9F5] p-5 sm:p-6">
                <h2 className="font-editorial text-[clamp(1.45rem,2.3vw,1.85rem)] font-medium text-[#17231E]">
                  Why it matters
                </h2>
                <p className="mt-2 text-[15.5px] leading-[1.68] text-[#2F3D36]">
                  {service.whyItMatters}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6 sm:p-7">
                <SectionEyebrow>Our Approach</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[24px] font-medium text-[#17231E] sm:text-[26px]">
                  Tailored to your brief
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#2F3D36]">
                  {service.ourApproach}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E5DFCF] pt-4 text-[14px] font-medium text-[#17231E]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5E14]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Button
                    href={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
                    variant="primary"
                    className="w-full"
                  >
                    {service.ctaLabel}
                  </Button>
                </div>

                <p className="mt-3.5 text-center text-[13px] font-medium text-[#35443C]">
                  Coordinated across{' '}
                  <Link
                    href="/service-areas/hyderabad-telangana"
                    className="font-semibold text-[#06452F] underline-offset-2 hover:underline"
                  >
                    Hyderabad &amp; Telangana
                  </Link>{' '}
                  and major Indian cities ·{' '}
                  <Link
                    href="/service-areas"
                    className="font-semibold text-[#06452F] underline-offset-2 hover:underline"
                  >
                    Pan-India Coverage
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Business Challenges & 4-Step Execution Process */}
          <div className="mt-8 grid gap-6 border-t border-[#E3E2DA] pt-7 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>Challenges Solved</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium text-[#17231E]">
                Business problems we address
              </h2>
              <ul className="mt-4 space-y-3">
                {service.challengesAddressed.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2.5 rounded-xl border border-[#DFD8C6] bg-[#FAF9F5] px-4 py-3 text-[14.5px] leading-relaxed text-[#2F3D36]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5E14]"
                      aria-hidden="true"
                    />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>

              {relevantIndustries.length > 0 ? (
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5E14]">
                    Relevant Industries
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {relevantIndustries.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[#DCD4BE] bg-[#FAF8F2] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#17231E] transition-colors hover:border-[#06452F] hover:text-[#06452F]"
                      >
                        <span>{ind.title}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-7">
              <SectionEyebrow>Campaign Execution</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium text-[#17231E]">
                How we coordinate {service.shortTitle.toLowerCase()}
              </h2>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.executionSteps.map((st, idx) => (
                  <li
                    key={st.step}
                    className="rounded-xl border border-[#DFD8C6] bg-[#FAF9F5] p-4"
                  >
                    <p className="font-editorial text-[15px] font-semibold text-[#7A5E14]">
                      0{idx + 1}. {st.step}
                    </p>
                    <p className="mt-1 text-[14px] leading-relaxed text-[#2F3D36]">{st.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Work */}
      {relatedCampaigns.length > 0 ? (
        <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
          <Container>
            <SectionEyebrow>Related Work</SectionEyebrow>
            <h2 className="mt-2 font-editorial text-[clamp(1.7rem,2.7vw,2.3rem)] font-medium leading-[1.15] text-[#17231E]">
              Campaigns in this discipline
            </h2>
            <p className="mt-1.5 text-[15.5px] text-[#2F3D36]">
              Supplied portfolio highlights demonstrating on-ground execution.
            </p>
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

      {/* Related Services + FAQs */}
      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>Related Services</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.6rem,2.5vw,2.1rem)] font-medium leading-[1.15] text-[#17231E]">
                Explore complementary disciplines
              </h2>
              <ul className="mt-4 divide-y divide-[#E3E2DA] overflow-hidden rounded-xl border border-[#DFD8C6]">
                {relatedServices.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/services/${rel.slug}`}
                      className="group flex min-h-[52px] items-center justify-between bg-[#FAF9F5] px-4 py-3.5 text-[15px] font-semibold text-[#17231E] transition-colors hover:bg-white hover:text-[#06452F]"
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

              <div className="mt-4 rounded-xl border border-[#06452F]/20 bg-[#06452F] p-5 text-[#FAF8F2]">
                <p className="text-[14.5px] font-semibold text-[#FAF8F2]">
                  Need a combined campaign &amp; staffing plan?
                </p>
                <p className="mt-1 text-[13.5px] leading-snug text-[#FAF8F2]/85">
                  We coordinate promoters, hosts, and on-ground activations under one team.
                </p>
                <Link
                  href={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
                  className="group mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#DFC47B] transition-colors hover:text-white"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionEyebrow>Service FAQs</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.6rem,2.5vw,2.1rem)] font-medium leading-[1.15] text-[#17231E]">
                Common questions
              </h2>
              <div className="mt-4">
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
