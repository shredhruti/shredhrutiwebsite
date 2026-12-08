import { campaignCategories, campaignsData } from '@/data/campaigns';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { CampaignPortfolioClient } from '@/components/campaigns/CampaignPortfolioClient';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Campaign Portfolio | Shre Dhruti Agency',
  description:
    'Explore our supplied campaign highlights across retail, community, outdoor promotions and events.',
  path: '/campaigns',
});

export default function CampaignsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Campaign Portfolio' }]}
        eyebrow="Selected Work"
        title="Real campaigns. Meaningful experiences."
        description="Explore our promotional staffing, retail activations, automotive showcases, community outreach and live events."
      >
        <Button href="/request-a-quote" variant="primary">
          Request a Quote
        </Button>
      </PageHero>

      <Section surface="white">
        <Container>
          <CampaignPortfolioClient
            campaigns={campaignsData}
            categories={campaignCategories}
          />
        </Container>
      </Section>

      <FinalCtaSection />
    </>
  );
}
