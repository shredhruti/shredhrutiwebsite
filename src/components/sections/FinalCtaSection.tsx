import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { CTAValueIndicators } from '@/components/sections/CTAValueIndicators';

interface FinalCtaSectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

const DEFAULT_DESCRIPTION =
  "Planning a product launch, promotional campaign or event? Let's bring your brand to life with the right people and coordinated on-ground support.";

/**
 * Warm-ivory Luxury Corporate Editorial Final CTA section with asymmetric
 * 55:45 layout, value indicators, and subtle botanical line artwork.
 */
export function FinalCtaSection({
  title,
  description = DEFAULT_DESCRIPTION,
  primaryLabel = 'Request a Quote',
  primaryHref = '/request-a-quote',
}: FinalCtaSectionProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-[#E4DFD4] bg-[#FAF8F2] py-8 sm:py-11 lg:py-14"
    >
      {/* Subtle low-opacity botanical line artwork in top-right */}
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -right-6 -top-4 hidden h-44 w-64 opacity-30 sm:block"
        aria-hidden="true"
      >
        <path
          d="M 40 0 C 90 55 150 95 260 115"
          stroke="#C6A13B"
          strokeWidth="1"
        />
        <path
          d="M 85 0 C 125 45 180 78 260 92"
          stroke="#C6A13B"
          strokeWidth="0.9"
        />
        <path
          d="M 135 0 C 165 34 208 58 260 68"
          stroke="#C6A13B"
          strokeWidth="0.8"
        />
      </svg>

      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (~55%) */}
          <div className="lg:col-span-7">
            <SectionEyebrow>START A CONVERSATION</SectionEyebrow>

            <h2
              id="final-cta-heading"
              className="mt-2.5 font-editorial text-[clamp(1.875rem,3.3vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
            >
              {title ? (
                title
              ) : (
                <>
                  Your next great campaign{' '}
                  <em className="font-normal italic text-[#06452F]">starts here.</em>
                </>
              )}
            </h2>

            <p className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.65] text-[#65736B] sm:text-[16.5px]">
              {description}
            </p>
          </div>

          {/* Right Column (~45%) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E3DFD3] lg:pl-10">
            <CTAValueIndicators />

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
              <Link
                href={primaryHref}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#06452F] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#08593D] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[10px] border border-[#06452F] bg-transparent px-6 py-3 text-[15px] font-semibold text-[#06452F] transition-colors duration-200 hover:bg-[#06452F]/5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
