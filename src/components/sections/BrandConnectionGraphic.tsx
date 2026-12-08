'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

const capabilities = [
  'Promotional Staffing',
  'Brand Activations',
  'On-Ground Execution',
] as const;

/**
 * Deep-emerald architectural brand crest showcase featuring the official
 * Shre Dhruti Agency SD lotus emblem, subtle orbital hairlines, and warm
 * champagne-gold ambient illumination.
 */
export function BrandConnectionGraphic() {
  const shouldReduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease }}
      className="group relative overflow-hidden rounded-3xl border border-[#C6A13B]/30 bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] p-6 text-[#FAF8F2] shadow-[0_24px_60px_rgba(6,69,47,0.16)] sm:p-8 lg:p-9"
    >
      {/* Subtle radial gold spotlight behind the emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(198,161,59,0.16)_0%,rgba(198,161,59,0.04)_42%,transparent_72%)] transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
      />

      {/* Top Editorial Crest Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-4 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B] sm:text-[11px]">
        <span>Shre Dhruti Agency</span>
        <span className="inline-flex items-center gap-1.5 text-[#FAF8F2]/75">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C6A13B]" />
          Brand &amp; People
        </span>
      </div>

      {/* Centerpiece Emblem Stage */}
      <div className="relative z-10 mx-auto my-5 flex aspect-[16/10] w-full max-w-[340px] items-center justify-center sm:my-7 sm:max-w-[380px]">
        {/* Architectural concentric orbital rings */}
        <svg
          viewBox="0 0 380 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <circle
            cx="190"
            cy="130"
            r="122"
            stroke="#FAF8F2"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <circle
            cx="190"
            cy="130"
            r="98"
            stroke="#C6A13B"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <circle cx="190" cy="8" r="2.2" fill="#C6A13B" fillOpacity="0.75" />
          <circle cx="190" cy="252" r="2.2" fill="#C6A13B" fillOpacity="0.75" />
        </svg>

        {/* Official Inverse SD Lotus Emblem */}
        <div className="relative z-10 w-[64%] sm:w-[66%]">
          <Image
            src="/brand/shre-dhruti-lotus-watermark.svg"
            alt="Shre Dhruti Agency lotus emblem"
            width={848}
            height={570}
            className="h-auto w-full object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-110 group-hover:drop-shadow-[0_0_24px_rgba(198,161,59,0.38)] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>

      {/* Bottom Capabilities Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-center text-[11.5px] font-medium tracking-[0.04em] text-[#FAF8F2]/85 sm:justify-between sm:text-[12px]">
        {capabilities.map((item, idx) => (
          <span key={item} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <span
                aria-hidden="true"
                className="hidden h-1 w-1 rounded-full bg-[#C6A13B]/75 sm:inline-block"
              />
            )}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </motion.div>
  );
}
