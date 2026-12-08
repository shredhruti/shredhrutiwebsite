import type { ProcessStep as ProcessStepData } from '@/types';
import { ProcessConnector } from '@/components/process/ProcessConnector';
import { ProcessStep } from '@/components/process/ProcessStep';

interface ProcessTimelineProps {
  steps: readonly ProcessStepData[];
}

/**
 * Connected five-stage timeline container switching cleanly from a vertical
 * mobile/tablet timeline to a horizontal 5-column desktop progression.
 */
export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="relative">
      <ProcessConnector />
      <ol className="relative grid grid-cols-1 lg:grid-cols-5 lg:gap-4 xl:gap-6">
        {steps.map((step, index) => (
          <ProcessStep
            key={step.stepNumber}
            step={step}
            index={index}
            isLast={index === steps.length - 1}
          />
        ))}
      </ol>
    </div>
  );
}
