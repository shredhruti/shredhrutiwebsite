import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getInsightBySlug, insightsData } from '@/data/insights';
import { getServiceBySlug } from '@/data/services';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata, serializeJsonLd } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

interface InsightDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insightsData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return createPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightDetailPage({ params }: InsightDetailProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedServices = article.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: article.title },
  ]);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    author: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/insights/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights', href: '/insights' },
          { label: article.category },
        ]}
        eyebrow={`${article.category} · ${article.readTime}`}
        title={article.title}
        description={article.summary}
        surface="emerald"
      />

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-10">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <article className="space-y-6 lg:col-span-8">
              {article.sections.map((section) => (
                <div
                  key={section.heading}
                  className="rounded-2xl border border-[#E5DFCF] bg-[#FAF9F5] p-6"
                >
                  <h2 className="font-editorial text-[22px] font-medium text-[#17231E] sm:text-[25px]">
                    {section.heading}
                  </h2>
                  <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#2F3D36]">
                    {section.body}
                  </p>
                  {section.bullets ? (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#17231E]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#06452F]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}

              <Link
                href="/insights"
                className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#06452F] hover:text-[#7A5E14]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Guides</span>
              </Link>
            </article>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6">
                <SectionEyebrow>Related Services</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[22px] font-medium text-[#17231E]">
                  Explore capabilities
                </h2>
                <ul className="mt-4 divide-y divide-[#E3E2DA] overflow-hidden rounded-xl border border-[#DFD8C6]">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/services/${rel.slug}`}
                        className="group flex min-h-[48px] items-center justify-between bg-white px-4 py-3 text-[14.5px] font-semibold text-[#17231E] hover:bg-[#FAF9F5] hover:text-[#06452F]"
                      >
                        <span>{rel.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#06452F]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#06452F]/20 bg-[#06452F] p-6 text-[#FAF8F2]">
                <p className="text-[15.5px] font-semibold text-[#FAF8F2]">
                  Planning a campaign across India?
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#FAF8F2]/85">
                  Review our Pan-India operational coverage or request a tailored staffing brief.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/request-a-quote"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] hover:bg-[#D5B24C]"
                  >
                    Request a Quote
                  </Link>
                  <Link
                    href="/service-areas"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-white/25 px-5 text-[13px] font-semibold text-[#FAF8F2] hover:border-[#C6A13B]"
                  >
                    View Service Areas
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
