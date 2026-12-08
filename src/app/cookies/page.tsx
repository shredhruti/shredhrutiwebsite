import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { CookieConsentManager } from '@/components/cookies/CookieConsentManager';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Cookie Policy & Consent Settings | Shre Dhruti Agency',
  description:
    'Manage your real-time cookie preferences and learn how Shre Dhruti Agency uses essential and optional cookies.',
  path: '/cookies',
  noIndex: true,
});

export default function CookiesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cookie Settings' }]}
        eyebrow="Privacy & Transparency"
        title="Cookie policy & consent settings."
        description="Manage your cookie preferences in real time. Your selections are saved immediately to your browser."
      />

      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-10 sm:py-12 lg:py-14">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <CookieConsentManager />
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
