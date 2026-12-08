import Image from 'next/image';
import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/types';
import { Container } from './Container';
import { Breadcrumbs } from './Breadcrumbs';

interface EditorialHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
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
  image,
  rightSlot,
  children,
}: EditorialHeroProps) {
  return (
    <section className="border-b border-[#E3E2DA] bg-[#FAF8F2] py-8 sm:py-10 lg:py-12">
      <Container>
        <Breadcrumbs items={breadcrumbs} />
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            {eyebrow ? (
              <div className="mb-2.5 flex items-center gap-3">
                <span className="h-[1.5px] w-7 shrink-0 bg-[#C6A13B]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#85681C] sm:text-[12px]">
                  {eyebrow}
                </p>
              </div>
            ) : null}
            <h1 className="font-editorial text-[clamp(1.9rem,3.5vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]">
              {title}
            </h1>
            {description ? (
              <p className="mt-3.5 max-w-[58ch] text-[15.5px] leading-[1.65] text-[#65736B] sm:text-[17px]">
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-6 flex flex-wrap gap-3.5">{children}</div> : null}
          </div>

          {image ? (
            <div className="lg:col-span-5">
              <div className="relative pb-2.5 pr-2.5">
                <div
                  className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[10px] border border-[#C6A13B]/55"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-[#E3E2DA] bg-white">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    style={{ objectPosition: image.objectPosition ?? '50% 25%' }}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ) : rightSlot ? (
            <div className="lg:col-span-5">{rightSlot}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
