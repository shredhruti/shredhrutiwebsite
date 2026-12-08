'use client';

import { motion, useReducedMotion } from 'motion/react';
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

interface ProcessStepProps {
  step: ProcessStepData;
  index: number;
  isLast: boolean;
}

/**
 * Individual stage node in the Connected Campaign Journey.
 * Renders as a left-aligned vertical timeline on mobile/tablet and a
 * centered horizontal timeline column on desktop.
 */
export function ProcessStep({ step, index, isLast }: ProcessStepProps) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = stepIconMap[step.stepNumber] ?? MessagesSquare;

  return (
    <motion.li
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.48,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex items-start gap-4 pb-8 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
    >
      {/* Mobile/tablet vertical champagne-gold connector line */}
      {!isLast ? (
        <span
          className="absolute bottom-0 left-8 top-16 w-px -translate-x-1/2 bg-[#D7C79B] lg:hidden"
          aria-hidden="true"
        />
      ) : null}

      {/* Circular Process Node */}
      <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#D7C79B] bg-[#F7F3E8] text-[#917221] transition-colors duration-300 group-hover:border-[#C6A13B] group-hover:bg-[#F2E8D0] group-hover:text-[#06452F] lg:h-[68px] lg:w-[68px]">
        <Icon className="h-6 w-6 lg:h-[26px] lg:w-[26px]" strokeWidth={1.6} aria-hidden="true" />
      </div>

      {/* Step Content */}
      <div className="min-w-0 flex-1 pt-0.5 lg:mt-5 lg:px-2 lg:pt-0">
        <p className="font-editorial text-[20px] font-medium leading-none tracking-[0.04em] text-[#917221] lg:text-[22px]">
          {step.stepNumber}
        </p>
        <h3 className="mt-1.5 font-editorial text-[20px] font-medium leading-snug text-[#17231E] lg:mt-2 lg:text-[22px]">
          {step.title}
        </h3>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#65736B] lg:text-[15px]">
          {step.description}
        </p>
      </div>
    </motion.li>
  );
}
