import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { BrandConnectionGraphic } from '@/components/sections/BrandConnectionGraphic';
import { BrandPillars } from '@/components/sections/BrandPillars';

/**
 * Signature editorial "The Shre Dhruti Difference" About section on the homepage.
 * Pairs an editorial narrative + founder link on warm ivory with a deep-emerald
 * architectural brand crest showcase and interactive three-pillar cards.
 */
export function AboutSection() {
  return (
    <section
      aria-labelledby="human-connection-heading"
      className="relative overflow-hidden border-b border-[#E1DDD2] bg-[#FAF9F5] py-10 sm:py-14 lg:py-20"
    >
      {/* Subtle top-right warm radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.08)_0%,transparent_70%)]"
      />

      <Container className="relative z-10 px-5 sm:px-6 lg:px-10">
        <MotionReveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left Editorial Narrative (~52%) */}
            <div className="lg:col-span-6">
              <SectionEyebrow>THE SHRE DHRUTI DIFFERENCE</SectionEyebrow>

              <h2
                id="human-connection-heading"
                className="mt-3 font-editorial text-[clamp(2rem,3.6vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#17231E]"
              >
                Great experiences begin with{' '}
                <em className="font-normal italic text-[#917221]">the right people.</em>
              </h2>

              <p className="mt-5 max-w-[54ch] border-l-2 border-[#C6A13B]/70 pl-4 text-[16px] font-medium leading-[1.65] text-[#17231E] sm:mt-6 sm:pl-5 sm:text-[17.5px]">
                At Shre Dhruti Agency, we bring brands and people together through professional
                promotional staffing, meaningful brand activations and dependable on-ground
                execution.
              </p>

              <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.7] text-[#65736B] sm:text-[16px]">
                From retail promotions and product launches to community campaigns and live events,
                we help turn campaign objectives into meaningful real-world experiences.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
                <Link
                  href="/about"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#06452F] px-6 text-[14px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Discover Our Story</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#C6A13B] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/founder"
                  className="group inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#D9D3C4] bg-white/80 px-5 text-[14px] font-semibold text-[#06452F] transition-all duration-200 hover:border-[#C6A13B]/70 hover:bg-white hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Meet the Founder</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Deep-Emerald Architectural Brand Crest (~48%) */}
            <div className="lg:col-span-6">
              <BrandConnectionGraphic />
            </div>
          </div>

          <BrandPillars />
        </MotionReveal>
      </Container>
    </section>
  );
}
