import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';
import { buildBreadcrumbJsonLd } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/schema';
import { cn } from '@/lib/utils';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  inverse?: boolean;
  className?: string;
}

export function Breadcrumbs({ items, inverse = false, className }: BreadcrumbsProps) {
  const jsonLd = buildBreadcrumbJsonLd(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={cn('mb-6', className)}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 ? (
                  <ChevronRight
                    aria-hidden="true"
                    className={cn(
                      'h-3.5 w-3.5 shrink-0',
                      inverse ? 'text-white/50' : 'text-[var(--text-muted)]'
                    )}
                  />
                ) : null}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={cn(
                      'underline-offset-4 hover:underline',
                      inverse
                        ? 'text-white/80 hover:text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--brand-primary)]'
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={cn(
                      'font-medium',
                      inverse ? 'text-[var(--brand-gold-light)]' : 'text-[var(--brand-primary)]'
                    )}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
