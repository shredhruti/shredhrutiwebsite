import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { companyData } from '@/data/company';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { CampaignJourney } from '@/components/process/CampaignJourney';

/**
 * "Connected Campaign Journey" homepage process section.
 */
export function ProcessSection() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-8 sm:py-11 lg:py-14"
    >
      <Container>
        <div className="max-w-2xl">
          <SectionEyebrow>{companyData.homeProcess.eyebrow}</SectionEyebrow>

          <h2
            id="how-we-work-heading"
            className="mt-2.5 font-editorial text-[clamp(1.9rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
          >
            From your vision to{' '}
            <span className="text-[#06452F]">real-world impact.</span>
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-[#65736B] sm:text-[16.5px]">
            {companyData.homeProcess.note}
          </p>
        </div>

        <div className="mt-7 sm:mt-8 lg:mt-9">
          <CampaignJourney />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E2DA] pt-5 sm:mt-8">
          <p className="text-[15px] font-medium text-[#17231E]">
            Let&apos;s discuss your next campaign.
          </p>

          <Link
            href="/request-a-quote"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>Discuss Your Campaign</span>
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
