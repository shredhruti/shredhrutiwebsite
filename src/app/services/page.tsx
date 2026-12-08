import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { ServicesEditorialGrid } from '@/components/services/ServicesEditorialGrid';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Brand Activation & Promotional Staffing Services | Shre Dhruti Agency',
  description:
    'Discover our promotional campaigns, event staffing, retail sampling, launches and community activation services.',
  path: '/services',
});

const serviceHighlights = [
  { label: '09', detail: 'Core promotional & staffing disciplines' },
  { label: 'Trained Crew', detail: 'Brand-aligned promoters, hosts & field teams' },
  { label: 'Pan-India', detail: 'Coordinated multi-city & retail execution' },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="Our Expertise"
        title="The right people for every brand experience."
        description="Explore staffing, promotional manpower, and on-ground coordination across nine core disciplines tailored to your campaign objectives."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Service &amp; Manpower Coverage
            </p>
            <ul className="mt-3.5 divide-y divide-white/10">
              {serviceHighlights.map((item) => (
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
            <div className="mt-3 border-t border-white/10 pt-3 text-[12.5px] text-[#FAF8F2]/85">
              Active across{' '}
              <Link
                href="/service-areas/hyderabad-telangana"
                className="font-semibold text-[#DFC47B] underline-offset-2 hover:underline"
              >
                Hyderabad &amp; Telangana
              </Link>{' '}
              and{' '}
              <Link
                href="/service-areas"
                className="font-semibold text-[#DFC47B] underline-offset-2 hover:underline"
              >
                Pan-India markets
              </Link>
              .
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/request-a-quote"
            className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6 sm:text-[13.5px]"
          >
            <span>Request a Quote</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/campaigns"
            className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-[13.5px]"
          >
            <span>Explore Our Work</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-5 sm:py-6 lg:py-7">
        <Container className="px-5 sm:px-6 lg:px-10">
          <ServicesEditorialGrid />
        </Container>
      </section>

      <ProcessSection />

      <FinalCtaSection />
    </>
  );
}
