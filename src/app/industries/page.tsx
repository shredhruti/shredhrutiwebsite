import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { IndustryGrid } from '@/components/industries/IndustryGrid';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Industries We Serve | Shre Dhruti Agency',
  description:
    'Explore promotional staffing and activation formats across retail, consumer goods, education and other sectors.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Industries We Serve' }]}
        eyebrow="Industries We Serve"
        title="Different industries. One people-first approach."
        description="Every audience is different. Explore how promotional staffing can support your sector, distinguishing demonstrated portfolio experience from potential sector applications."
      />

      <section className="bg-[#FAF9F5] py-10 sm:py-12 lg:py-16">
        <Container>
          <IndustryGrid />

          <p className="mt-6 text-[13.5px] leading-relaxed text-[#65736B]">
            Select any industry above to view potential promotional formats and, where available,
            verified campaign case studies in that sector.
          </p>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
