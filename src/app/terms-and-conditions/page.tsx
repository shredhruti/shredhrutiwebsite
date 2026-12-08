import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';

export const metadata = createPageMetadata({
  title: 'Terms and Conditions | Shre Dhruti Agency',
  description: 'Website usage and enquiry terms for Shre Dhruti Agency.',
  path: '/terms-and-conditions',
  noIndex: true,
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms and Conditions' }]}
        eyebrow="Draft — Legal Review Required"
        title="Terms and Conditions"
        description="Website usage and enquiry terms for Shre Dhruti Agency."
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-[15.5px] leading-[1.7] text-[#65736B]">
            <div className="rounded-[10px] border border-[#E4DFD4] bg-[#FAF8F2] p-5 text-sm text-[#65736B]">
              <strong className="font-semibold text-[#17231E]">Draft Notice:</strong> Confirm
              intellectual property permissions, applicable law, liability terms and business details
              with the client before publication.
            </div>

            <p>
              Website information is provided to introduce {siteConfig.brandName} and its services.
              An enquiry is not a confirmed booking, employment offer or service agreement. Scope,
              availability, pricing and responsibilities are subject to separate agreement.
            </p>
            <p>
              Campaign descriptions reflect supplied portfolio information; third-party marks
              belong to their respective owners.
            </p>
            <p>
              Contact the agency at{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#06452F] underline decoration-[#C6A13B]/60 underline-offset-4 hover:text-[#917221]"
              >
                {siteConfig.email}
              </a>{' '}
              or{' '}
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-[#06452F] underline decoration-[#C6A13B]/60 underline-offset-4 hover:text-[#917221]"
              >
                {siteConfig.phoneDisplay}
              </a>{' '}
              for clarification about services or website content.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
