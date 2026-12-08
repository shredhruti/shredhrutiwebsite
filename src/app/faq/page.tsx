import { faqsData } from '@/data/faqs';
import { createPageMetadata } from '@/lib/metadata';
import { buildFaqSchema, buildWebPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Accordion } from '@/components/ui/Accordion';
import { ClientAssistancePanel } from '@/components/faq/ClientAssistancePanel';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Frequently Asked Questions | Shre Dhruti Agency',
  description:
    'Learn about promotional staffing, brand activations, quote enquiries and joining our team.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: '/faq',
            name: 'Frequently Asked Questions | Shre Dhruti Agency',
            description:
              'Learn about promotional staffing, brand activations, quote enquiries and joining our team.',
          }),
          buildFaqSchema(faqsData),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        eyebrow="Frequently Asked Questions"
        title="Your questions, answered."
        description="Everything you need to know about our promotional staffing, brand activations, quote process and team opportunities."
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Accordion items={faqsData} />
            <div className="mt-10">
              <ClientAssistancePanel />
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
