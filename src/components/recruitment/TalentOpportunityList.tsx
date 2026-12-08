import { recruitmentData } from '@/data/recruitment';
import { TalentOpportunityRow } from '@/components/recruitment/TalentOpportunityRow';

/**
 * Stack of four potential opportunity areas aligned with Shre Dhruti Agency's services.
 */
export function TalentOpportunityList() {
  return (
    <div className="space-y-2.5 sm:space-y-3">
      {recruitmentData.opportunities.map((opportunity) => (
        <TalentOpportunityRow key={opportunity.id} opportunity={opportunity} />
      ))}
    </div>
  );
}
