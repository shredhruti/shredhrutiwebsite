import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { IndustryItem } from '@/types';

interface IndustryCardProps {
  industry: IndustryItem;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-6 transition-all duration-200 hover:border-[var(--brand-gold)] hover:shadow-[var(--shadow-md)]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-accent)]">
            {industry.hasDemonstratedWork ? 'Portfolio Experience' : 'Potential Application'}
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--brand-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
        <h3 className="mt-3 font-editorial text-xl font-medium text-[var(--text-heading)] group-hover:text-[var(--brand-secondary)]">
          {industry.title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {industry.overview}
        </p>
      </div>
      <p className="mt-5 border-t border-[var(--border-default)] pt-3.5 text-xs text-[var(--text-muted)]">
        Formats: {industry.possibilities.join(', ')}
      </p>
    </Link>
  );
}
