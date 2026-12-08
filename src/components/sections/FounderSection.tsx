import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { FounderPortrait } from '@/components/sections/FounderPortrait';
import { FounderIntroduction } from '@/components/sections/FounderIntroduction';

/**
 * "The Founder Editorial" homepage section.
 * Uses CSS grid placement so mobile stacks Eyebrow -> Headline -> Portrait ->
 * Introduction -> Values -> CTA, while desktop forms an asymmetric 38:62 layout.
 */
export function FounderSection() {
  return (
    <section
      aria-labelledby="founder-editorial-heading"
      className="border-b border-[#E3E2DA] bg-white py-10 sm:py-12 lg:py-16"
    >
      <Container className="px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-x-14 lg:gap-y-0">
          {/* Header Block: Row 1 on mobile, Top-Right on desktop */}
          <div className="order-1 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">
            <SectionEyebrow>MEET OUR FOUNDER</SectionEyebrow>

            <h2
              id="founder-editorial-heading"
              className="mt-2.5 font-editorial text-[clamp(1.9rem,3.5vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
            >
              Driven by people.
              <br />
              <span className="text-[#06452F]">Defined by purpose.</span>
            </h2>

            <div className="mt-4 h-[1.5px] w-10 bg-[#C6A13B]" aria-hidden="true" />
          </div>

          {/* Portrait Block: Row 2 on mobile, Full Left Column on desktop */}
          <div className="order-2 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
            <FounderPortrait />
          </div>

          {/* Introduction + Values + CTA Block: Row 3 on mobile, Bottom-Right on desktop */}
          <div className="order-3 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start lg:pt-5">
            <FounderIntroduction />
          </div>
        </div>
      </Container>
    </section>
  );
}
