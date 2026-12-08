import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { FounderPortrait } from '@/components/sections/FounderPortrait';
import { FounderIntroduction } from '@/components/sections/FounderIntroduction';

/**
 * "The Founder Editorial" homepage section.
 * Asymmetric luxury magazine spread featuring a natural-colour portrait with
 * deep-emerald signature nameplate on the left, and an editorial pull-quote,
 * value tiles, and dual CTAs on the right.
 */
export function FounderSection() {
  return (
    <section
      aria-labelledby="founder-editorial-heading"
      className="relative overflow-hidden border-b border-[#E3E2DA] bg-white py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle warm radial glow behind the portrait stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.08)_0%,transparent_70%)]"
      />

      <Container className="relative z-10 px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-14 lg:gap-y-0 xl:gap-x-16">
          {/* Header Block: Row 1 on mobile, Top-Right on desktop */}
          <div className="order-1 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">
            <SectionEyebrow>MEET OUR FOUNDER</SectionEyebrow>

            <h2
              id="founder-editorial-heading"
              className="mt-2.5 font-editorial text-[clamp(2rem,3.3vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
            >
              Driven by people.
              <br />
              <em className="font-normal italic text-[#917221]">Defined by purpose.</em>
            </h2>

            <div className="mt-4 h-[1.5px] w-12 bg-[#C6A13B]" aria-hidden="true" />
          </div>

          {/* Portrait Block: Row 2 on mobile, Full Left Column on desktop */}
          <div className="order-2 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
            <FounderPortrait />
          </div>

          {/* Introduction + Values + CTA Block: Row 3 on mobile, Bottom-Right on desktop */}
          <div className="order-3 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start lg:pt-6">
            <FounderIntroduction />
          </div>
        </div>
      </Container>
    </section>
  );
}
