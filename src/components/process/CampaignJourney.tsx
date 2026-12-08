import { companyData } from '@/data/company';
import { ProcessTimeline } from '@/components/process/ProcessTimeline';

/**
 * Connected Campaign Journey data wrapper binding the structured five-stage workflow.
 */
export function CampaignJourney() {
  return <ProcessTimeline steps={companyData.homeProcess.steps} />;
}
