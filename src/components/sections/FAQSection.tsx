import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { homeFaqsData } from '@/data/faqs';
import { Container } from '@/components/ui/Container';
import { FAQSectionHeader } from '@/components/faq/FAQSectionHeader';
import { FAQAccordion } from '@/components/faq/FAQAccordion';
import { ClientAssistancePanel } from '@/components/faq/ClientAssistancePanel';

/**
 * Editorial FAQ & Client Assistance homepage section.
 * Mobile stacks Header -> Accordion + Explore All FAQs -> Client Assistance Panel.
 * Desktop uses a balanced 35:65 asymmetric composition.
 */
export function FAQSection() {
  return (
    <section
      aria-labelledby="faq-section-heading"
      className="border-b border-[#E4E4DF] bg-[#FAF9F6] py-8 sm:py-11 lg:py-14"
    >
      <Container>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0 xl:gap-x-16">
          {/* Header: Row 1 on mobile, Top-Left (~35%) on desktop */}
          <div className="order-1 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-end">
            <FAQSectionHeader />
          </div>

          {/* Accordion + Explore All FAQs: Row 2 on mobile, Right (~65%) on desktop */}
          <div className="order-2 lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:self-start">
            <FAQAccordion items={homeFaqsData} />

            <div className="mt-4 flex justify-start sm:mt-5">
              <Link
                href="/faq"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span>Explore All FAQs</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Client Assistance Panel: Row 3 on mobile, Bottom-Left on desktop */}
          <div className="order-3 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-7">
            <ClientAssistancePanel />
          </div>
        </div>
      </Container>
    </section>
  );
}
