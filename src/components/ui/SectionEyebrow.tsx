import type { ReactNode } from 'react';

interface SectionEyebrowProps {
  children: ReactNode;
  className?: string;
}

/**
 * Editorial section eyebrow with a refined champagne-gold hairline accent.
 */
export function SectionEyebrow({ children, className = '' }: SectionEyebrowProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="h-[1.5px] w-7 shrink-0 bg-[#C6A13B]" aria-hidden="true" />
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#85681C] sm:text-[12px]">
        {children}
      </p>
    </div>
  );
}
