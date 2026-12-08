import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ServicesEditorialGrid } from '@/components/services/ServicesEditorialGrid';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Brand Activation & Promotional Staffing Services | Shre Dhruti Agency',
  description:
    'Discover our promotional campaigns, event staffing, retail sampling, launches and community activation services.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="Our Expertise"
        title="The right people for every brand experience."
        description="Explore staffing and coordination solutions across nine promotional disciplines. Tell us about your objectives so we can discuss a suitable approach."
      >
        <Button href="/request-a-quote" variant="primary">
          Request a Quote
        </Button>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <ServicesEditorialGrid />
        </Container>
      </section>

      <ProcessSection />

      <FinalCtaSection />
    </>
  );
}
