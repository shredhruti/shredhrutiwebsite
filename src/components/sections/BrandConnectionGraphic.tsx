'use client';

import { motion, useReducedMotion } from 'motion/react';

/**
 * Bespoke lotus-inspired architectural SVG communicating the agency's three
 * interconnected pillars: People, Activation, and Execution.
 */
export function BrandConnectionGraphic() {
  const shouldReduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px]">
      <svg
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Abstract lotus-inspired illustration representing three interconnected pillars: People, Activation, and Execution"
        className="h-auto w-full overflow-visible"
      >
        {/* Delicate outer geometric halo arc */}
        <motion.path
          d="M 52 248 A 178 178 0 0 1 368 248"
          stroke="#E1DDD2"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease }}
        />

        {/* Subtle inner champagne dashed orbital curve */}
        <motion.path
          d="M 86 254 A 138 138 0 0 1 334 254"
          stroke="#C6A13B"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        />

        {/* Left Lotus Petal — People (Soft Sage) */}
        <motion.path
          d="M 210 278 C 138 264 78 212 72 134 C 136 138 188 188 210 278 Z"
          fill="#E5EDE6"
          stroke="#C6A13B"
          strokeWidth="1.25"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08, ease }}
        />

        {/* Right Lotus Petal — Execution (Warm Champagne) */}
        <motion.path
          d="M 210 278 C 282 264 342 212 348 134 C 284 138 232 188 210 278 Z"
          fill="#F2E8D0"
          stroke="#C6A13B"
          strokeWidth="1.25"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.16, ease }}
        />

        {/* Center Crown Lotus Petal — Activation (Pure Ivory with Refined Gold Outline) */}
        <motion.path
          d="M 210 278 C 160 218 158 122 210 54 C 262 122 260 218 210 278 Z"
          fill="#FFFFFF"
          stroke="#C6A13B"
          strokeWidth="1.5"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.22, ease }}
        />

        {/* Delicate center axis & foundation line */}
        <motion.line
          x1="210"
          y1="82"
          x2="210"
          y2="278"
          stroke="#C6A13B"
          strokeOpacity="0.45"
          strokeWidth="1"
          initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.28, ease }}
        />
        <line x1="94" y1="278" x2="326" y2="278" stroke="#E1DDD2" strokeWidth="1.25" />

        {/* Selective emerald focal nodes at the three pillar vertices */}
        <circle cx="116" cy="176" r="3.5" fill="#06452F" />
        <circle cx="210" cy="54" r="4" fill="#06452F" />
        <circle cx="304" cy="176" r="3.5" fill="#06452F" />
        <circle cx="210" cy="278" r="4.5" fill="#C6A13B" />

        {/* Subtle editorial pillar annotations */}
        <text
          x="116"
          y="302"
          textAnchor="middle"
          fill="#65736B"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.16em"
        >
          PEOPLE
        </text>
        <text
          x="210"
          y="32"
          textAnchor="middle"
          fill="#06452F"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.16em"
        >
          ACTIVATION
        </text>
        <text
          x="304"
          y="302"
          textAnchor="middle"
          fill="#65736B"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.16em"
        >
          EXECUTION
        </text>
      </svg>
    </div>
  );
}
