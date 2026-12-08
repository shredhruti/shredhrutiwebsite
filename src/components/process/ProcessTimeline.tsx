import {
  ChartNoAxesCombined,
  ClipboardCheck,
  Flag,
  MessagesSquare,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import type { ProcessStep as ProcessStepData } from '@/types';

const stepIconMap: Record<string, LucideIcon> = {
  '01': MessagesSquare,
  '02': UsersRound,
  '03': ClipboardCheck,
  '04': Flag,
  '05': ChartNoAxesCombined,
};

interface ProcessTimelineProps {
  steps: readonly ProcessStepData[];
}

/**
 * Clean, scannable 5-column architectural workflow strip on deep emerald.
 * Shows all five stages at a glance with champagne-gold numerals and hairline dividers.
 */
export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <ol
      aria-label="Campaign workflow stages"
      className="grid grid-cols-1 divide-y divide-white/12 border-y border-white/12 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5"
    >
      {steps.map((step) => {
        const Icon = stepIconMap[step.stepNumber] ?? MessagesSquare;

        return (
          <li
            key={step.stepNumber}
            className="group flex flex-col justify-between py-5 transition-colors duration-200 hover:bg-white/[0.03] sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-editorial text-[26px] font-medium leading-none tracking-[0.04em] text-[#DFC47B] transition-colors group-hover:text-[#FAF8F2]">
                  {step.stepNumber}
                </span>
                <Icon
                  className="h-[18px] w-[18px] text-[#DFC47B]/80 transition-colors group-hover:text-[#DFC47B]"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 font-editorial text-[21px] font-medium leading-snug text-[#FAF8F2]">
                {step.title}
              </h3>

              <p className="mt-2 text-[14px] leading-[1.6] text-[#FAF8F2]/75">
                {step.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
