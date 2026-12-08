'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { founderData } from '@/data/founder';

interface FounderPortraitProps {
  priority?: boolean;
}

/**
 * Editorial portrait frame for the agency founder.
 * Preserves natural colours with zero dark/green overlays, pairs with an offset
 * champagne-gold hairline frame, and anchors with an emerald signature nameplate.
 */
export function FounderPortrait({ priority = false }: FounderPortraitProps) {
  const shouldReduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <figure className="mx-auto w-full max-w-[340px] sm:max-w-[370px] lg:mx-0 lg:max-w-[400px]">
      <div className="relative pb-3 pr-3">
        {/* Subtle offset champagne-gold frame */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease }}
          className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-[#C6A13B]/65 sm:translate-x-3 sm:translate-y-3"
          aria-hidden="true"
        />

        {/* Natural, un-tinted portrait frame */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E3E2DA] bg-[#FAF9F5] shadow-[0_18px_44px_rgba(6,69,47,0.10)]"
        >
          <Image
            src={founderData.portraitSrc}
            alt={founderData.portraitAlt}
            width={793}
            height={1024}
            priority={priority}
            sizes="(max-width: 639px) 340px, (max-width: 1023px) 370px, 400px"
            className="h-full w-full object-cover object-[50%_12%]"
          />
        </motion.div>
      </div>

      {/* Deep-Emerald & Gold Architectural Signature Nameplate */}
      <figcaption className="mt-4 rounded-2xl border border-[#C6A13B]/30 bg-gradient-to-r from-[#06452F] to-[#073D2D] px-5 py-4 text-[#FAF8F2] shadow-[0_14px_32px_rgba(6,69,47,0.14)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-editorial text-[24px] font-medium leading-tight text-[#FAF8F2] sm:text-[26px]">
              {founderData.name}
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFC47B] sm:text-[11.5px]">
              {founderData.role}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="h-8 w-[2px] shrink-0 rounded-full bg-gradient-to-b from-[#C6A13B] to-[#C6A13B]/20"
          />
        </div>
      </figcaption>
    </figure>
  );
}
