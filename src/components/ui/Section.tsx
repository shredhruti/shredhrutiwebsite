import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type SectionSurface = 'white' | 'warm' | 'soft' | 'emerald' | 'charcoal';

interface SectionProps {
  children: ReactNode;
  surface?: SectionSurface;
  className?: string;
  id?: string;
  compact?: boolean;
}

const surfaceClasses: Record<SectionSurface, string> = {
  white: 'bg-[var(--background)] text-[var(--text-primary)]',
  warm: 'bg-[var(--background-warm)] text-[var(--text-primary)]',
  soft: 'bg-[var(--background-soft)] text-[var(--text-primary)]',
  emerald: 'bg-[var(--brand-primary)] text-[var(--text-inverse)]',
  charcoal: 'bg-[var(--background-charcoal)] text-[var(--text-inverse)]',
};

export function Section({
  children,
  surface = 'white',
  className,
  id,
  compact = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        surfaceClasses[surface],
        compact ? 'py-12 md:py-16' : 'py-14 md:py-20 lg:py-24',
        className
      )}
    >
      {children}
    </section>
  );
}
