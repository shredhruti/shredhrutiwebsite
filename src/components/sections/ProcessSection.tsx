import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { companyData } from '@/data/company';
import { Container } from '@/components/ui/Container';
import { CampaignJourney } from '@/components/process/CampaignJourney';

/**
 * "Connected Campaign Journey" homepage process section.
 * Deep-emerald architectural band with interactive 5-stage selector and
 * spotlight breakdown, breaking up the light sections above and below.
 */
export function ProcessSection() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="relative overflow-hidden border-b border-[#0A4E37] bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] py-10 text-[#FAF8F2] sm:py-12 lg:py-14"
    >
      {/* Subtle champagne-gold radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.14)_0%,transparent_70%)]"
      />

      <Container className="relative z-10 px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#C6A13B]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC47B]">
                {companyData.homeProcess.eyebrow}
              </p>
            </div>

            <h2
              id="how-we-work-heading"
              className="mt-2.5 font-editorial text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#FAF8F2]"
            >
              From your vision to{' '}
              <em className="font-normal italic text-[#DFC47B]">real-world impact.</em>
            </h2>

            <p className="mt-2.5 text-[15px] leading-relaxed text-[#FAF8F2]/80 sm:text-[16.5px]">
              {companyData.homeProcess.note}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/request-a-quote"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C6A13B] px-6 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>Discuss Your Campaign</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <CampaignJourney />
        </div>
      </Container>
    </section>
  );
}
