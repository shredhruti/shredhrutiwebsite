'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { founderData } from '@/data/founder';

interface FounderPortraitProps {
  priority?: boolean;
}

/**
 * Editorial portrait frame for the agency founder.
 * Preserves natural colours with zero dark/green overlays, adds a subtle offset
 * champagne-gold outline, and renders the founder caption cleanly underneath.
 */
export function FounderPortrait({ priority = false }: FounderPortraitProps) {
  const shouldReduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <figure className="mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:mx-0 lg:max-w-[390px]">
      <div className="relative pb-3 pr-3">
        {/* Subtle offset champagne-gold frame */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease }}
          className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[10px] border border-[#C6A13B]/65 sm:translate-x-3 sm:translate-y-3"
          aria-hidden="true"
        />

        {/* Natural, un-tinted portrait frame */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease }}
          className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-[#E3E2DA] bg-[#FAF9F5]"
        >
          <Image
            src={founderData.portraitSrc}
            alt={founderData.portraitAlt}
            width={793}
            height={1024}
            priority={priority}
            sizes="(max-width: 639px) 330px, (max-width: 1023px) 360px, 390px"
            className="h-full w-full object-cover object-[50%_12%]"
          />
        </motion.div>
      </div>

      <figcaption className="mt-4 border-l-2 border-[#C6A13B] pl-3.5">
        <p className="font-editorial text-[24px] font-medium leading-tight text-[#17231E] sm:text-[26px] lg:text-[28px]">
          {founderData.name}
        </p>
        <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#917221] sm:text-[13px]">
          {founderData.role}
        </p>
      </figcaption>
    </figure>
  );
}
