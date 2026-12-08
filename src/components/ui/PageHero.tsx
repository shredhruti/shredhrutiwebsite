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
  rightSlot?: ReactNode;
  children?: ReactNode;
}

/**
 * Compact internal page hero with breadcrumb navigation, champagne-gold hairline
 * accent, editorial serif H1, and optional asymmetric right-hand showcase slot.
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  surface = 'warm',
  rightSlot,
  children,
}: PageHeroProps) {
  const isEmerald = surface === 'emerald';

  return (
    <section
      className={cn(
        'relative overflow-hidden border-b py-6 sm:py-7 lg:py-8',
        isEmerald
          ? 'border-[#0A4E37] bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] text-[#FAF8F2]'
          : 'border-[#E3E2DA] bg-[#FAF8F2] text-[#17231E]'
      )}
    >
      {isEmerald ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.16)_0%,transparent_70%)]"
        />
      ) : null}

      <Container className="relative z-10">
        <Breadcrumbs items={breadcrumbs} inverse={isEmerald} />
        <div
          className={cn(
            rightSlot ? 'grid items-center gap-6 lg:grid-cols-12 lg:gap-10' : 'max-w-3xl'
          )}
        >
          <div className={cn(rightSlot ? 'lg:col-span-7' : undefined)}>
            {eyebrow ? (
              <div className="mb-2.5 flex items-center gap-3">
                <span className="h-[1.5px] w-7 shrink-0 bg-[#C6A13B]" aria-hidden="true" />
                <p
                  className={cn(
                    'text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-[12px]',
                    isEmerald ? 'text-[#DFC47B]' : 'text-[#7A5E14]'
                  )}
                >
                  {eyebrow}
                </p>
              </div>
            ) : null}
            <h1
              className={cn(
                'font-editorial text-[clamp(1.95rem,3.4vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.015em]',
                isEmerald ? 'text-[#FAF8F2]' : 'text-[#17231E]'
              )}
            >
              {title}
            </h1>
            {description ? (
              <p
                className={cn(
                  'mt-3 max-w-[58ch] text-[15.5px] leading-[1.65] sm:text-[16.5px]',
                  isEmerald ? 'text-[#FAF8F2]/90' : 'text-[#2F3D36]'
                )}
              >
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-5 flex flex-wrap gap-3">{children}</div> : null}
          </div>

          {rightSlot ? <div className="lg:col-span-5">{rightSlot}</div> : null}
        </div>
      </Container>
    </section>
  );
}
