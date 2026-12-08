import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { Container } from '@/components/ui/Container';
import { RecruitmentForm } from '@/components/forms/RecruitmentForm';
import { serviceImageMap } from '@/data/serviceImages';

export const metadata = createPageMetadata({
  title: 'Join Our Promotional Team | Shre Dhruti Agency',
  description:
    'Express interest in promotional staffing, retail activations and event support opportunities.',
  path: '/join-our-team',
});

const roles = [
  'Brand promoters',
  'Hosts & anchors',
  'Retail & sampling promoters',
  'Lookwalkers',
  'Event support personnel',
];

export default function JoinOurTeamPage() {
  return (
    <>
      <EditorialHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Join Our Team' }]}
        eyebrow="Careers & Staffing Opportunities"
        title="Be part of the experience."
        description="Enjoy interacting with people? Express your interest in promotional and event staffing opportunities directly via WhatsApp."
        surface="emerald"
        image={serviceImageMap['promotional-campaigns']}
      />

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-10">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6 sm:p-7">
                <h2 className="font-editorial text-2xl font-medium text-[#17231E]">
                  How to express interest
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#2F3D36]">
                  Share your contact details, preferred role, experience and availability. Submitting
                  opens WhatsApp directly to{' '}
                  <span className="font-semibold text-[#06452F]">{siteConfig.phoneDisplay}</span>.
                </p>

                <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5E14]">
                  Potential Roles
                </h3>
                <ul className="mt-3 space-y-2 text-[14.5px] font-medium text-[#17231E]">
                  {roles.map((role) => (
                    <li key={role} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A13B]"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-[#E4DFD4] pt-4 text-[13px] leading-relaxed text-[#35443C]">
                  Opportunities depend on campaign requirements; submitting an enquiry does not
                  guarantee employment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <RecruitmentForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
