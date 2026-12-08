import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { IndustryGrid } from '@/components/industries/IndustryGrid';

/**
 * "Industry Ecosystem" homepage showcase: asymmetric editorial header paired
 * with an interactive spotlight + sector index across all 12 industry categories.
 */
export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industry-ecosystem-heading"
      className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-12 sm:py-16 lg:py-20"
    >
      <Container className="px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>INDUSTRIES WE SERVE</SectionEyebrow>

            <h2
              id="industry-ecosystem-heading"
              className="mt-2.5 font-editorial text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
            >
              Across industries.{' '}
              <em className="font-normal italic text-[#917221]">Beyond expectations.</em>
            </h2>

            <p className="mt-2.5 text-[15px] leading-relaxed text-[#65736B] sm:text-[16.5px]">
              Different markets. Diverse audiences. One people-first approach across 12 sectors.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/industries"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#06452F] px-5 text-[13.5px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>Explore All Industries</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#C6A13B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <IndustryGrid />
        </div>
      </Container>
    </section>
  );
}
