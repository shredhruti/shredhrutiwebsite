import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/types';
import { Container } from './Container';
import { Breadcrumbs } from './Breadcrumbs';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
  surface?: 'warm' | 'emerald';
  children?: ReactNode;
}

/**
 * Compact internal page hero (300–440px desktop, natural mobile height) with
 * breadcrumb navigation, champagne-gold hairline accent, and editorial serif H1.
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  surface = 'warm',
  children,
}: PageHeroProps) {
  const isEmerald = surface === 'emerald';

  return (
    <section
      className={cn(
        'relative border-b py-8 sm:py-10 lg:py-12',
        isEmerald
          ? 'border-white/15 bg-[var(--brand-primary)] text-white'
          : 'border-[#E3E2DA] bg-[#FAF8F2] text-[#17231E]'
      )}
    >
      <Container>
        <Breadcrumbs items={breadcrumbs} inverse={isEmerald} />
        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-[1.5px] w-7 shrink-0 bg-[#C6A13B]" aria-hidden="true" />
              <p
                className={cn(
                  'text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-[12px]',
                  isEmerald ? 'text-[var(--brand-gold-light)]' : 'text-[#85681C]'
                )}
              >
                {eyebrow}
              </p>
            </div>
          ) : null}
          <h1
            className={cn(
              'font-editorial text-[clamp(1.9rem,3.5vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.015em]',
              isEmerald ? 'text-white' : 'text-[#17231E]'
            )}
          >
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                'mt-3.5 max-w-[60ch] text-[15.5px] leading-[1.65] sm:text-[17px]',
                isEmerald ? 'text-white/85' : 'text-[#65736B]'
              )}
            >
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-6 flex flex-wrap gap-3.5">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
