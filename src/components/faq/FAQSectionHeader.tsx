import { SectionEyebrow } from '@/components/ui/SectionEyebrow';

/**
 * Editorial header for the homepage FAQ & client assistance section.
 */
export function FAQSectionHeader() {
  return (
    <div>
      <SectionEyebrow>YOUR QUESTIONS, ANSWERED</SectionEyebrow>

      <h2
        id="faq-section-heading"
        className="mt-2.5 font-editorial text-[clamp(1.875rem,3.1vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
      >
        Clarity before{' '}
        <em className="font-normal italic text-[#06452F]">we connect.</em>
      </h2>

      <p className="mt-3 max-w-[44ch] text-[15.5px] leading-[1.65] text-[#65736B] sm:text-[16.5px]">
        Everything you need to know about our services, promotional staffing, campaign execution
        and opportunities.
      </p>
    </div>
  );
}
