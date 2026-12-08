import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { BrandConnectionGraphic } from '@/components/sections/BrandConnectionGraphic';
import { BrandPillars } from '@/components/sections/BrandPillars';

/**
 * Signature editorial "The Human Connection" About section on the homepage.
 * Uses a bright warm-ivory surface, asymmetric 55/45 composition, bespoke lotus
 * SVG illustration, and a cardless three-pillar principles strip.
 */
export function AboutSection() {
  return (
    <section
      aria-labelledby="human-connection-heading"
      className="border-b border-[#E1DDD2] bg-[#FAF9F5] py-8 sm:py-12 lg:py-16"
    >
      <Container className="px-5 sm:px-6 lg:px-10">
        <MotionReveal>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Content Area (~55%) */}
            <div className="lg:col-span-7">
              <SectionEyebrow>THE SHRE DHRUTI DIFFERENCE</SectionEyebrow>

              <h2
                id="human-connection-heading"
                className="mt-3 font-editorial text-[clamp(2rem,3.6vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
              >
                Great experiences begin with{' '}
                <em className="font-normal italic text-[#917221]">the right people.</em>
              </h2>

              <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-[#17231E] sm:mt-5 sm:text-[17px]">
                At Shre Dhruti Agency, we bring brands and people together through professional
                promotional staffing, meaningful brand activations and dependable on-ground
                execution.
              </p>

              <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[#65736B] sm:text-[16px]">
                From retail promotions and product launches to community campaigns and live events,
                we help turn campaign objectives into meaningful real-world experiences.
              </p>

              <div className="mt-5 sm:mt-6">
                <Link
                  href="/about"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Discover Our Story</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Bespoke Lotus Visual (~45%) */}
            <div className="lg:col-span-5">
              <BrandConnectionGraphic />
            </div>
          </div>

          <BrandPillars />
        </MotionReveal>
      </Container>
    </section>
  );
}
