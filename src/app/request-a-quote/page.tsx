import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { QuoteForm } from '@/components/forms/QuoteForm';

export const metadata = createPageMetadata({
  title: 'Request a Campaign Quote | Shre Dhruti Agency',
  description:
    'Share your promotional campaign and staffing requirements to request a quotation via WhatsApp.',
  path: '/request-a-quote',
});

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Request a Quote' }]}
        eyebrow="Request a Quote"
        title="Tell us what you have in mind."
        description="Every campaign is different. Share your objectives, location, timeline and personnel requirements so we can discuss a suitable approach directly on WhatsApp."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Direct WhatsApp Quotation
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#FAF8F2]/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>Fast quote turnaround for promoters, hosts &amp; field crew</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>Instant WhatsApp handoff to {siteConfig.phoneDisplay}</span>
              </li>
            </ul>
          </div>
        }
      />

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-10">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6 sm:p-7">
                <SectionEyebrow>How Quote Enquiries Work</SectionEyebrow>
                <ol className="mt-4 space-y-3.5 text-[14.5px] leading-relaxed text-[#2F3D36]">
                  <li>
                    <strong className="font-semibold text-[#17231E]">1. Complete your brief:</strong>{' '}
                    Share required fields and any optional campaign details.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#17231E]">2. Formatted automatically:</strong>{' '}
                    Your brief is structured cleanly into a WhatsApp enquiry message.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#17231E]">3. Send on WhatsApp:</strong>{' '}
                    Submitting opens WhatsApp directly to{' '}
                    <span className="font-semibold text-[#06452F]">{siteConfig.phoneDisplay}</span>.
                  </li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
