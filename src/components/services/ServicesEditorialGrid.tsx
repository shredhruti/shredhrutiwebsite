'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { type ServiceShowcaseItem } from '@/components/services/ServiceImageCard';
import { cn } from '@/lib/utils';

const homeServices: ServiceShowcaseItem[] = [
  {
    number: '01',
    slug: 'brand-activations',
    title: 'Brand Activations',
    description:
      'Create meaningful connections between brands and audiences through engaging real-world experiences.',
    imageSrc: '/images/services/brand-activations.webp',
    imageAlt: 'Brand ambassador presenting products at an experiential mall activation booth',
    objectPosition: '50% 24%',
  },
  {
    number: '02',
    slug: 'promotional-campaigns',
    title: 'Promotional Campaigns',
    description:
      'Bring marketing campaigns to life with professional promotional teams and targeted audience engagement.',
    imageSrc: '/images/services/promotional-campaigns.webp',
    imageAlt: 'Promotional team engaging customers and sharing campaign products in a commercial space',
    objectPosition: '55% 22%',
  },
  {
    number: '03',
    slug: 'event-staffing',
    title: 'Event Staffing',
    description:
      'Professional hosts, promoters and support personnel for corporate and live events.',
    imageSrc: '/images/services/event-staffing.webp',
    imageAlt: 'Uniformed corporate event hosts welcoming guests at a reception desk',
    objectPosition: '55% 20%',
  },
  {
    number: '04',
    slug: 'retail-promotions',
    title: 'Retail & In-store Promotions',
    description:
      'Engage shoppers through product sampling, demonstrations and promotional interactions.',
    imageSrc: '/images/services/retail-promotions.webp',
    imageAlt: 'Promotional staff conducting in-store product sampling with a shopper',
    objectPosition: '50% 20%',
  },
  {
    number: '05',
    slug: 'product-launches',
    title: 'Product & Store Launches',
    description:
      'Make new product introductions and store launches engaging and memorable.',
    imageSrc: '/images/services/product-launches.webp',
    imageAlt: 'Brand presenter unveiling a new product collection before an applauding audience',
    objectPosition: '50% 22%',
  },
  {
    number: '06',
    slug: 'community-activations',
    title: 'Community Activations',
    description:
      'Connect with audiences through targeted residential and community campaigns.',
    imageSrc: '/images/services/community-activations.webp',
    imageAlt: 'Community outreach representative engaging a family inside a residential society',
    objectPosition: '50% 24%',
  },
  {
    number: '07',
    slug: 'btl-marketing',
    title: 'BTL & Outdoor Promotions',
    description:
      'Reach audiences through creative, targeted on-ground promotional activities.',
    imageSrc: '/images/services/outdoor-promotions.webp',
    imageAlt: 'Outdoor promotional team engaging visitors at an open-air brand canopy',
    objectPosition: '50% 25%',
  },
  {
    number: '08',
    slug: 'exhibitions-events',
    title: 'Exhibitions & Event Support',
    description:
      'Professional personnel for exhibitions, trade shows and special events.',
    imageSrc: '/images/services/exhibitions-event-support.webp',
    imageAlt: 'Event support personnel assisting visitors at an exhibition trade booth',
    objectPosition: '50% 25%',
  },
  {
    number: '09',
    slug: 'lead-generation',
    title: 'On-ground Lead Generation',
    description:
      'Support customer enquiries and campaign-focused interest capture with consent.',
    imageSrc: '/images/services/lead-generation.webp',
    imageAlt: 'Representative assisting a family with tablet-based enquiry registration',
    objectPosition: '50% 22%',
  },
];

/**
 * Interactive split-screen editorial services showcase:
 * Left: Large photography stage displaying the active service with full description and CTA.
 * Right: Clean 9-row architectural service index with hover/click selection.
 */
export function ServicesEditorialGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = homeServices[activeIndex] ?? homeServices[0];
  if (!activeService) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-10">
      {/* Left: Featured Service Photography Stage */}
      <div className="lg:col-span-6">
        <div className="group relative h-[380px] overflow-hidden rounded-3xl border border-[#E5E0D3] bg-[#06452F] shadow-[0_22px_54px_rgba(6,69,47,0.14)] sm:h-[440px] lg:h-full lg:min-h-[520px]">
          <Image
            key={activeService.slug}
            src={activeService.imageSrc}
            alt={activeService.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            style={{ objectPosition: activeService.objectPosition ?? '50% 24%' }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          {/* Localized bottom-to-top emerald-charcoal scrim for crisp WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6, 69, 47, 0.16) 0%, rgba(12, 22, 18, 0.12) 38%, rgba(6, 30, 22, 0.90) 100%)',
            }}
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-[#06452F]/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B] backdrop-blur-sm">
                Service {activeService.number} / 09
              </span>

              <Link
                href={`/services/${activeService.slug}`}
                aria-label={`Open ${activeService.title} service page`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-[#06452F]/55 text-white backdrop-blur-sm transition-all duration-200 hover:border-[#C6A13B] hover:bg-[#C6A13B] hover:text-[#06452F]"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div>
              <h3 className="font-editorial text-[26px] font-medium leading-[1.16] text-[#FAF8F2] sm:text-[32px]">
                {activeService.title}
              </h3>
              <p className="mt-2.5 max-w-[48ch] text-[14.5px] leading-[1.6] text-[#FAF8F2]/90 sm:text-[15.5px]">
                {activeService.description}
              </p>

              <div className="mt-5">
                <Link
                  href={`/services/${activeService.slug}`}
                  className="group/btn inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#C6A13B] px-5 text-[13px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Explore {activeService.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Architectural 9-Service Directory */}
      <div className="lg:col-span-6">
        <div
          role="listbox"
          aria-label="Select a service to preview"
          className="divide-y divide-[#E5E0D3] border-y border-[#E5E0D3]"
        >
          {homeServices.map((service, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={service.slug}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  'group flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-4 sm:py-4',
                  isActive
                    ? 'bg-white shadow-[0_6px_20px_rgba(6,69,47,0.05)]'
                    : 'bg-transparent hover:bg-white/70'
                )}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span
                    className={cn(
                      'font-editorial text-[18px] font-medium tabular-nums transition-colors sm:text-[20px]',
                      isActive ? 'text-[#917221]' : 'text-[#C6A13B]/75 group-hover:text-[#917221]'
                    )}
                  >
                    {service.number}
                  </span>

                  <div className="min-w-0">
                    <p
                      className={cn(
                        'truncate font-editorial text-[19px] font-medium leading-snug transition-colors sm:text-[21px]',
                        isActive ? 'text-[#06452F]' : 'text-[#17231E] group-hover:text-[#06452F]'
                      )}
                    >
                      {service.title}
                    </p>
                  </div>
                </div>

                <span
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.1em] transition-all duration-200',
                    isActive
                      ? 'text-[#06452F]'
                      : 'text-[#65736B]/60 group-hover:text-[#06452F]'
                  )}
                >
                  <span className="hidden sm:inline">{isActive ? 'Selected' : 'Preview'}</span>
                  <ArrowUpRight
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      isActive
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#917221]'
                        : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                    )}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
