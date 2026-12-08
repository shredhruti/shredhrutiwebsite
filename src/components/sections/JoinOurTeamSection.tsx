import { recruitmentData } from '@/data/recruitment';
import { Container } from '@/components/ui/Container';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { TalentOpportunityList } from '@/components/recruitment/TalentOpportunityList';
import { TeamValues } from '@/components/recruitment/TeamValues';
import { RecruitmentCTA } from '@/components/recruitment/RecruitmentCTA';

/**
 * "People. Passion. Possibilities." Join Our Team homepage section.
 */
export function JoinOurTeamSection() {
  return (
    <section
      aria-labelledby="join-our-team-heading"
      className="border-b border-[#E4DFD4] bg-[#FAF8F2] py-8 sm:py-11 lg:py-14"
    >
      <Container>
        <MotionReveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0 xl:gap-x-16">
            {/* Heading & Description: Row 1 on mobile, Top-Left on desktop */}
            <div className="order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
              <SectionEyebrow>{recruitmentData.eyebrow}</SectionEyebrow>

              <h2
                id="join-our-team-heading"
                className="mt-2.5 font-editorial text-[clamp(1.9rem,3.3vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]"
              >
                {recruitmentData.headlinePrefix}
                <span className="text-[#06452F]">{recruitmentData.headlineHighlight}</span>
              </h2>

              <p className="mt-3.5 max-w-[54ch] text-[16px] leading-[1.65] text-[#65736B] sm:text-[17px]">
                {recruitmentData.description}
              </p>
            </div>

            {/* Opportunity Rows: Row 2 on mobile, Right Column on desktop */}
            <div className="order-2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
              <TalentOpportunityList />
            </div>

            {/* Supporting Brand Values: Row 3 on mobile, Bottom Full-Width Strip on desktop */}
            <div className="order-3 lg:col-span-12 lg:row-start-3">
              <TeamValues />
            </div>

            {/* Primary CTA: Row 4 on mobile, Bottom-Left on desktop */}
            <div className="order-4 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-6">
              <RecruitmentCTA />
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
