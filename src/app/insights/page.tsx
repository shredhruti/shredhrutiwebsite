import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { publishedInsights } from '@/data/insights';
import { createPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'B2B Activation & Staffing Insights | Shre Dhruti Agency',
  description:
    'Practical guides on planning brand activations, retail product sampling, exhibition staffing, and outdoor BTL campaigns in India.',
  path: '/insights',
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: '/insights',
            name: 'B2B Activation & Staffing Insights | Shre Dhruti Agency',
            description:
              'Practical guides on planning brand activations, retail product sampling, exhibition staffing, and outdoor BTL campaigns in India.',
          }),
          buildBreadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Insights & Guides' },
          ]),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Insights & Guides' }]}
        eyebrow="B2B Resources"
        title="Practical guides for on-ground campaigns."
        description="Structured checklists and planning insights for brand managers, marketing agencies, and event teams running promotional campaigns in India."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Topic Coverage
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#FAF8F2]/90">
              Activation briefing frameworks, retail sampling standards, exhibition booth readiness,
              and BTL outdoor coordination.
            </p>
          </div>
        }
      >
        <Link
          href="/services"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] sm:px-6"
        >
          <span>Explore Services</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-10">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {publishedInsights.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFD8C6] bg-[#FAF9F5] p-6 transition-colors duration-200 hover:border-[#C6A13B] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A5E14]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{article.category}</span>
                    </span>
                    <span className="text-[12px] font-medium text-[#43524A]">
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 font-editorial text-[22px] font-medium leading-snug text-[#17231E] group-hover:text-[#06452F]">
                    {article.title}
                  </h2>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#2F3D36]">
                    {article.summary}
                  </p>
                  <p className="mt-3 text-[12px] font-medium text-[#43524A]">
                    By {article.authorName} ·{' '}
                    <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                  </p>
                </div>

                <p className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E3E2DA] pt-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#06452F]">
                  <span>Read Guide</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
