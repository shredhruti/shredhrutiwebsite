'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

/**
 * Desktop horizontal champagne-gold connecting line with subtle directional
 * progression markers between the five campaign journey nodes.
 */
export function ProcessConnector() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-x-[10%] top-[34px] z-0 hidden items-center lg:flex"
      aria-hidden="true"
    >
      <motion.div
        initial={shouldReduceMotion ? undefined : { scaleX: 0 }}
        whileInView={shouldReduceMotion ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-px w-full origin-left bg-[#D7C79B]"
      />
      <div className="absolute inset-0 flex items-center justify-evenly">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF9F5] text-[#C6A13B]"
          >
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        ))}
      </div>
    </div>
  );
}
