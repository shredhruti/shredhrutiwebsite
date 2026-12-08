'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { LeadershipValues } from '@/components/sections/LeadershipValues';

/**
 * Founder introduction copy, leadership values strip, and CTA link.
 */
export function FounderIntroduction() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 sm:space-y-5"
    >
      <p className="max-w-[58ch] text-[16px] leading-[1.68] text-[#17231E] sm:text-[17px]">
        Under the leadership of Rekha Pandre, Shre Dhruti Agency brings together the right people,
        thoughtful coordination and a commitment to quality to create meaningful brand experiences.
      </p>

      <p className="max-w-[58ch] text-[15.5px] leading-[1.68] text-[#65736B] sm:text-[16.5px]">
        With a people-first approach, the agency focuses on understanding every campaign&apos;s
        requirements, sourcing suitable personnel and coordinating on-ground activities with
        reliability and professionalism.
      </p>

      <div className="pt-1">
        <LeadershipValues />
      </div>

      <div className="pt-1">
        <Link
          href="/founder"
          className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>Discover Her Story</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.div>
  );
}
