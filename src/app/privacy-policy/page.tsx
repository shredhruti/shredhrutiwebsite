import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';

export const metadata = createPageMetadata({
  title: 'Privacy Policy | Shre Dhruti Agency',
  description: 'Information about enquiry handling and privacy on our website.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="Draft — Legal Review Required"
        title="Privacy Policy"
        description="Information about enquiry handling and privacy on our website."
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-[15.5px] leading-[1.7] text-[#65736B]">
            <div className="rounded-[10px] border border-[#E4DFD4] bg-[#FAF8F2] p-5 text-sm text-[#65736B]">
              <strong className="font-semibold text-[#17231E]">Draft Notice:</strong> Do not publish
              this draft as a complete legal policy without client and legal review. Confirm actual
              hosting, retention, analytics, cookies, rights and applicable legal obligations before
              publication.
            </div>

            <p>
              This website provides information about {siteConfig.brandName} and helps visitors
              prepare business or recruitment enquiries. Form details are processed locally in your
              browser to prepare a message; the website does not submit them to an agency database.
            </p>
            <p>
              If you choose to open your email application or send a message through another
              service, that service handles the transmission under its own terms. Information you
              send directly to the agency may be used to respond to your enquiry or discuss relevant
              opportunities.
            </p>
            <p>
              Hosting providers may process technical request information (such as standard server
              access logs) to deliver the website securely.
            </p>
            <p>
              For privacy questions, contact{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#06452F] underline decoration-[#C6A13B]/60 underline-offset-4 hover:text-[#917221]"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
