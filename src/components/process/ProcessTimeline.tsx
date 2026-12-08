'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  ClipboardCheck,
  Flag,
  MessagesSquare,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import type { ProcessStep as ProcessStepData } from '@/types';
import { cn } from '@/lib/utils';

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
 * Interactive 5-stage architectural workflow showcase on deep emerald.
 * Combines a 5-tab progression rail with a detailed active-stage spotlight.
 */
export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];
  if (!activeStep) return null;

  const ActiveIcon = stepIconMap[activeStep.stepNumber] ?? MessagesSquare;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Interactive 5-Stage Selector Rail */}
      <ol
        aria-label="Campaign workflow stages"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3"
      >
        {steps.map((step, index) => {
          const Icon = stepIconMap[step.stepNumber] ?? MessagesSquare;
          const isActive = index === activeIndex;

          return (
            <li key={step.stepNumber}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  'group relative flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 lg:flex-col lg:items-start lg:gap-3 lg:p-5',
                  isActive
                    ? 'border-[#C6A13B]/75 bg-white/[0.10] shadow-[0_14px_32px_rgba(0,0,0,0.20)]'
                    : 'border-white/12 bg-white/[0.03] hover:border-[#C6A13B]/40 hover:bg-white/[0.06]'
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200',
                      isActive
                        ? 'border-[#C6A13B] bg-[#C6A13B] text-[#06452F]'
                        : 'border-white/15 bg-white/[0.06] text-[#DFC47B] group-hover:border-[#C6A13B]/50'
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                  </span>

                  <span
                    className={cn(
                      'font-editorial text-[20px] font-medium tracking-[0.04em] transition-colors',
                      isActive ? 'text-[#DFC47B]' : 'text-[#FAF8F2]/45 group-hover:text-[#DFC47B]'
                    )}
                  >
                    {step.stepNumber}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="font-editorial text-[19px] font-medium leading-snug text-[#FAF8F2] sm:text-[20px]">
                    {step.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[#FAF8F2]/70 lg:hidden">
                    {step.description}
                  </p>
                </div>

                {/* Active gold bottom indicator */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-[#C6A13B] transition-opacity duration-200',
                    isActive ? 'opacity-100' : 'opacity-0'
                  )}
                />
              </button>
            </li>
          );
        })}
      </ol>

      {/* Unified Active Stage Detail Spotlight */}
      <div className="relative overflow-hidden rounded-2xl border border-[#C6A13B]/30 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6A13B]/45 bg-[#C6A13B]/15 text-[#DFC47B] sm:inline-flex">
              <ActiveIcon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
            </div>

            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B]">
                Stage {activeStep.stepNumber} of {String(steps.length).padStart(2, '0')}
              </p>
              <h3 className="mt-1 font-editorial text-[24px] font-medium leading-snug text-[#FAF8F2] sm:text-[28px]">
                {activeStep.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#FAF8F2]/85 sm:text-[16px]">
                {activeStep.description}
              </p>
            </div>
          </div>

          {/* Stage Navigation Controls */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous workflow stage"
              onClick={() => setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next workflow stage"
              onClick={() => setActiveIndex((prev) => (prev + 1) % steps.length)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C6A13B]/50 bg-[#C6A13B]/15 px-4 text-[13px] font-semibold text-[#DFC47B] transition-colors hover:bg-[#C6A13B] hover:text-[#06452F] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span>Next Stage</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
