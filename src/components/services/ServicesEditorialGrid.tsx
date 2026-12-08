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
      'Meaningful real-world experiences that connect your brand directly with audiences.',
    imageSrc: '/images/services/brand-activations.webp',
    imageAlt: 'Brand ambassador presenting products at an experiential mall activation booth',
    objectPosition: '50% 24%',
  },
  {
    number: '02',
    slug: 'promotional-campaigns',
    title: 'Promotional Campaigns',
    description:
      'Trained promotional teams executing targeted, high-impact campaigns.',
    imageSrc: '/images/services/promotional-campaigns.webp',
    imageAlt: 'Promotional team engaging customers and sharing campaign products in a commercial space',
    objectPosition: '55% 22%',
  },
  {
    number: '03',
    slug: 'event-staffing',
    title: 'Event Staffing',
    description:
      'Professional hosts, promoters, and support staff for live events.',
    imageSrc: '/images/services/event-staffing.webp',
    imageAlt: 'Uniformed corporate event hosts welcoming guests at a reception desk',
    objectPosition: '55% 20%',
  },
  {
    number: '04',
    slug: 'retail-promotions',
    title: 'Retail & In-store Promotions',
    description:
      'In-store sampling, live product demos, and shopper engagement.',
    imageSrc: '/images/services/retail-promotions.webp',
    imageAlt: 'Promotional staff conducting in-store product sampling with a shopper',
    objectPosition: '50% 20%',
  },
  {
    number: '05',
    slug: 'product-launches',
    title: 'Product & Store Launches',
    description:
      'Memorable launch experiences for new products and flagships.',
    imageSrc: '/images/services/product-launches.webp',
    imageAlt: 'Brand presenter unveiling a new product collection before an applauding audience',
    objectPosition: '50% 22%',
  },
  {
    number: '06',
    slug: 'community-activations',
    title: 'Community Activations',
    description:
      'Targeted residential and gated-community outreach campaigns.',
    imageSrc: '/images/services/community-activations.webp',
    imageAlt: 'Community outreach representative engaging a family inside a residential society',
    objectPosition: '50% 24%',
  },
  {
    number: '07',
    slug: 'btl-marketing',
    title: 'BTL & Outdoor Promotions',
    description:
      'Creative on-ground promotional activities in high-footfall zones.',
    imageSrc: '/images/services/outdoor-promotions.webp',
    imageAlt: 'Outdoor promotional team engaging visitors at an open-air brand canopy',
    objectPosition: '50% 25%',
  },
  {
    number: '08',
    slug: 'exhibitions-events',
    title: 'Exhibitions & Event Support',
    description:
      'Dedicated booth personnel for exhibitions and trade shows.',
    imageSrc: '/images/services/exhibitions-event-support.webp',
    imageAlt: 'Event support personnel assisting visitors at an exhibition trade booth',
    objectPosition: '50% 25%',
  },
  {
    number: '09',
    slug: 'lead-generation',
    title: 'On-ground Lead Generation',
    description:
      'Consent-based enquiry capture and guided product interest registration.',
    imageSrc: '/images/services/lead-generation.webp',
    imageAlt: 'Representative assisting a family with tablet-based enquiry registration',
    objectPosition: '50% 22%',
  },
];

// Wide feature slots on desktop 4-column grid: 01 (row 1), 06 (row 2), 09 (row 3) -> 3 exact full rows, zero gaps
const desktopWideIndices = new Set([0, 5, 8]);

/**
 * Balanced 3-row Editorial Bento Photography Grid:
 * Zero orphan gaps on mobile (1-col), tablet (2-col), and desktop (4-col).
 */
export function ServicesEditorialGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {homeServices.map((service, index) => {
        const isWideDesktop = desktopWideIndices.has(index);
        const isFeatured = index === 0;

        return (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={cn(
              'group relative block h-[260px] overflow-hidden rounded-2xl border border-[#E5E0D3] bg-[#06452F] shadow-[0_6px_22px_rgba(6,69,47,0.06)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C6A13B]/75 hover:shadow-[0_18px_40px_rgba(6,69,47,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-[280px] lg:h-[296px]',
              isFeatured && 'md:col-span-2',
              isWideDesktop ? 'lg:col-span-2' : 'lg:col-span-1'
            )}
          >
            <Image
              src={service.imageSrc}
              alt={service.imageAlt}
              fill
              sizes={
                isWideDesktop
                  ? '(max-width: 767px) 100vw, 50vw'
                  : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw'
              }
              style={{ objectPosition: service.objectPosition ?? '50% 24%' }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />

            {/* Localized emerald-charcoal scrim for crisp WCAG AA contrast */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6, 69, 47, 0.08) 0%, rgba(12, 22, 18, 0.16) 42%, rgba(5, 28, 20, 0.92) 100%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-[#06452F]/80 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#DFC47B] backdrop-blur-sm">
                  {service.number}
                </span>

                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#06452F]/50 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-[#C6A13B] group-hover:bg-[#C6A13B] group-hover:text-[#06452F]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div>
                <h3
                  className={cn(
                    'font-editorial font-medium leading-[1.2] text-[#FAF8F2]',
                    isWideDesktop ? 'text-[23px] sm:text-[26px]' : 'text-[20px] sm:text-[22px]'
                  )}
                >
                  {service.title}
                </h3>
                <p className="mt-1.5 max-w-[44ch] text-[13px] leading-[1.5] text-[#FAF8F2]/90 sm:text-[13.5px]">
                  {service.description}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
