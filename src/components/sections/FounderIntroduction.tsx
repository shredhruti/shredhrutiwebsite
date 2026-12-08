'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { founderData } from '@/data/founder';
import { LeadershipValues } from '@/components/sections/LeadershipValues';

interface FounderIntroductionProps {
  showStoryLink?: boolean;
}

/**
 * Founder introduction pull-quote, leadership narrative, and value strip.
 */
export function FounderIntroduction({ showStoryLink = true }: FounderIntroductionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-3 sm:space-y-3.5"
    >
      {/* Editorial Pull-Quote Highlight */}
      <blockquote className="relative rounded-2xl border border-[#E2DCCB] bg-[#FAF9F5] p-4 sm:p-4.5">
        <Quote
          className="mb-1.5 h-4 w-4 text-[#7A5E14] sm:h-5 sm:w-5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <p className="font-editorial text-[18.5px] font-medium leading-[1.42] text-[#17231E] sm:text-[21px]">
          &ldquo;{founderData.summary}&rdquo;
        </p>
      </blockquote>

      <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[#2F3D36] sm:text-[16.5px]">
        Under the leadership of Rekha Pandre, Shre Dhruti Agency focuses on understanding every
        campaign&apos;s requirements, sourcing suitable personnel, and coordinating on-ground
        activities with reliability, thoughtful preparation, and professionalism.
      </p>

      <LeadershipValues />

      {showStoryLink ? (
        <div className="pt-0.5">
          <Link
            href="/founder"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#06452F] px-6 text-[14px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>Discover Her Story</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#C6A13B] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      ) : null}
    </motion.div>
  );
}
