import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { IndustryGrid } from '@/components/industries/IndustryGrid';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Industries We Serve | Shre Dhruti Agency',
  description:
    'Explore promotional staffing and activation formats across retail, consumer goods, education and other sectors.',
  path: '/industries',
});

const sectorHighlights = [
  { label: '12 Sectors', detail: 'FMCG, retail, automotive, healthcare, education & more' },
  { label: 'Portfolio Proven', detail: 'Active activations across malls, stores & communities' },
  { label: 'Tailored Briefing', detail: 'Sector-trained promoters matched to your audience' },
] as const;

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Industries We Serve' }]}
        eyebrow="Industries We Serve"
        title="Different industries. One people-first approach."
        description="Every audience is different. Explore how promotional staffing can support your sector, distinguishing demonstrated portfolio experience from potential sector applications."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Sector Staffing Matrix
            </p>
            <ul className="mt-3.5 divide-y divide-white/10">
              {sectorHighlights.map((item) => (
                <li key={item.label} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#FAF8F2]">{item.label}</p>
                    <p className="text-[13px] leading-snug text-[#FAF8F2]/80">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Link
          href="/request-a-quote"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6"
        >
          <span>Request a Quote</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/campaigns"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>Explore Our Work</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
        <Container>
          <IndustryGrid />

          <p className="mt-5 text-[14px] leading-relaxed text-[#2F3D36]">
            Select any industry above to view potential promotional formats and, where available,
            verified campaign case studies in that sector.
          </p>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
