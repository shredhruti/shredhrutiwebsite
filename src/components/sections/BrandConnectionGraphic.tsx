'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Official Shre Dhruti Agency lotus emblem framed by a subtle architectural
 * champagne-gold halo, soft ambient lighting, and refined hover illumination.
 */
export function BrandConnectionGraphic() {
  const shouldReduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease }}
      className="group relative mx-auto flex w-full max-w-[300px] items-center justify-center py-4 sm:max-w-[360px] lg:max-w-[420px]"
    >
      {/* Ambient warm champagne-gold lighting aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.16)_0%,rgba(198,161,59,0.05)_48%,transparent_72%)] opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
      />

      {/* Subtle architectural concentric orbital rings */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="180"
          cy="180"
          r="164"
          stroke="#E1DDD2"
          strokeWidth="1"
          className="transition-colors duration-500 group-hover:stroke-[#C6A13B]/45 motion-reduce:transition-none"
        />
        <circle
          cx="180"
          cy="180"
          r="138"
          stroke="#C6A13B"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        {/* Cardinal gold accent ticks */}
        <circle cx="180" cy="16" r="2.5" fill="#C6A13B" fillOpacity="0.7" />
        <circle cx="180" cy="344" r="2.5" fill="#C6A13B" fillOpacity="0.7" />
        <circle cx="16" cy="180" r="2" fill="#06452F" fillOpacity="0.45" />
        <circle cx="344" cy="180" r="2" fill="#06452F" fillOpacity="0.45" />
      </svg>

      {/* Official Shre Dhruti Agency SD Lotus Emblem */}
      <div className="relative z-10 w-[72%] sm:w-[74%]">
        <Image
          src="/brand/shre-dhruti-lotus-emblem.svg"
          alt="Shre Dhruti Agency lotus emblem"
          width={1120}
          height={875}
          className="h-auto w-full object-contain transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-105 group-hover:drop-shadow-[0_10px_24px_rgba(198,161,59,0.28)] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </motion.div>
  );
}
