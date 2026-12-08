'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { founderData } from '@/data/founder';
import { LeadershipValues } from '@/components/sections/LeadershipValues';

/**
 * Founder introduction pull-quote, leadership narrative, value tiles, and dual CTAs.
 */
export function FounderIntroduction() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 sm:space-y-5"
    >
      {/* Editorial Pull-Quote Highlight */}
      <blockquote className="relative rounded-2xl border border-[#EAE5D7] bg-[#FAF9F5] p-4 sm:p-5">
        <Quote
          className="mb-2 h-4 w-4 text-[#C6A13B] sm:h-5 sm:w-5"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <p className="font-editorial text-[17.5px] font-medium leading-[1.45] text-[#17231E] sm:text-[20px]">
          &ldquo;{founderData.summary}&rdquo;
        </p>
      </blockquote>

      <p className="max-w-[60ch] text-[15.5px] leading-[1.7] text-[#65736B] sm:text-[16px]">
        Under the leadership of Rekha Pandre, Shre Dhruti Agency focuses on understanding every
        campaign&apos;s requirements, sourcing suitable personnel, and coordinating on-ground
        activities with reliability, thoughtful preparation, and professionalism.
      </p>

      <LeadershipValues />

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Link
          href="/founder"
          className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#06452F] px-6 text-[14px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>Discover Her Story</span>
          <ArrowUpRight
            className="h-4 w-4 text-[#C6A13B] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/request-a-quote"
          className="group inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#D9D3C4] bg-white px-5 text-[14px] font-semibold text-[#06452F] transition-all duration-200 hover:border-[#C6A13B]/70 hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>Discuss a Campaign</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.div>
  );
}
