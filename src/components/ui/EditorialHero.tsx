import Image from 'next/image';
import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/types';
import { Container } from './Container';
import { Breadcrumbs } from './Breadcrumbs';
import { cn } from '@/lib/utils';

interface EditorialHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
  surface?: 'warm' | 'emerald';
  image?: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  rightSlot?: ReactNode;
  children?: ReactNode;
}

/**
 * Asymmetric split internal hero pairing editorial typography on the left with a
 * clean photographic showcase or custom brand graphic on the right.
 */
export function EditorialHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  surface = 'warm',
  image,
  rightSlot,
  children,
}: EditorialHeroProps) {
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
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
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
                  'mt-3 max-w-[56ch] text-[15.5px] leading-[1.65] sm:text-[16.5px]',
                  isEmerald ? 'text-[#FAF8F2]/90' : 'text-[#2F3D36]'
                )}
              >
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-5 flex flex-wrap gap-3">{children}</div> : null}
          </div>

          {image ? (
            <div className="lg:col-span-6">
              <div
                className={cn(
                  'relative aspect-[16/10] overflow-hidden rounded-2xl border',
                  isEmerald
                    ? 'border-[#C6A13B]/35 bg-[#042D20] shadow-[0_24px_60px_rgba(0,0,0,0.28)]'
                    : 'border-[#E3E2DA] bg-white shadow-[0_14px_34px_rgba(6,69,47,0.08)]'
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  style={{ objectPosition: image.objectPosition ?? '50% 22%' }}
                  className="object-cover"
                />
              </div>
            </div>
          ) : rightSlot ? (
            <div className="lg:col-span-6">{rightSlot}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
