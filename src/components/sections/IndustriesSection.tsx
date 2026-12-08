import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { IndustryGrid } from '@/components/industries/IndustryGrid';

/**
 * "Industry Ecosystem" homepage showcase: unified architectural grid across all
 * 12 industry categories on a bright warm-ivory surface.
 */
export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industry-ecosystem-heading"
      className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-8 sm:py-11 lg:py-14"
    >
      <Container>
        <div className="max-w-2xl">
          <SectionEyebrow>INDUSTRIES WE SERVE</SectionEyebrow>

          <h2
            id="industry-ecosystem-heading"
            className="mt-2.5 font-editorial text-[clamp(1.9rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
          >
            Across industries.
            <br />
            <em className="font-normal italic text-[#06452F]">Beyond expectations.</em>
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-[#65736B] sm:text-[16.5px]">
            Different markets. Diverse audiences. One people-first approach.
          </p>
        </div>

        <div className="mt-6 sm:mt-7 lg:mt-8">
          <IndustryGrid />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 sm:mt-6">
          <p className="text-[14px] text-[#65736B] sm:text-[15px]">
            Tailored promotional solutions across 12 industry categories.
          </p>

          <Link
            href="/industries"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>Explore All Industries</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
