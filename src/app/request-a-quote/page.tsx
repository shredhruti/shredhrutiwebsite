import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { QuoteForm } from '@/components/forms/QuoteForm';

export const metadata = createPageMetadata({
  title: 'Request a Campaign Quote | Shre Dhruti Agency',
  description:
    'Share your promotional campaign and staffing requirements to request a quotation.',
  path: '/request-a-quote',
});

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Request a Quote' }]}
        eyebrow="Request a Quote"
        title="Tell us what you have in mind."
        description="Every campaign is different. Share your objectives, location, timeline and personnel requirements so we can discuss a suitable approach. You do not need to have every detail finalised."
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-[12px] border border-[#E4DFD4] bg-[#FAF8F2] p-6 sm:p-7">
                <SectionEyebrow>How Quote Enquiries Work</SectionEyebrow>
                <ol className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-[#65736B]">
                  <li>
                    <strong className="font-semibold text-[#17231E]">1. Complete your brief:</strong>{' '}
                    Share required fields and any optional campaign details.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#17231E]">2. Review locally:</strong>{' '}
                    Your details are formatted into a clear enquiry email in your browser.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#17231E]">3. Send directly:</strong>{' '}
                    Open your email app or copy the message to send to{' '}
                    <span className="font-semibold text-[#06452F]">{siteConfig.email}</span>.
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
