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
      'Trained promotional teams executing targeted, high-impact brand campaigns.',
    imageSrc: '/images/services/promotional-campaigns.webp',
    imageAlt: 'Promotional team engaging customers and sharing campaign products in a commercial space',
    objectPosition: '55% 22%',
  },
  {
    number: '03',
    slug: 'event-staffing',
    title: 'Event Staffing',
    description:
      'Professional hosts, promoters, and support personnel for corporate and live events.',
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
      'Memorable launch experiences for new products, flagships, and store openings.',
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
      'Creative, targeted on-ground promotional activities in high-footfall zones.',
    imageSrc: '/images/services/outdoor-promotions.webp',
    imageAlt: 'Outdoor promotional team engaging visitors at an open-air brand canopy',
    objectPosition: '50% 25%',
  },
  {
    number: '08',
    slug: 'exhibitions-events',
    title: 'Exhibitions & Event Support',
    description:
      'Dedicated booth personnel for exhibitions, trade shows, and conventions.',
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

/**
 * Asymmetric Editorial Bento Photography Grid:
 * Card 01 spans 2 columns on desktop as the flagship visual anchor, followed by
 * crisp, untruncated photography-led service tiles.
 */
export function ServicesEditorialGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {homeServices.map((service, index) => {
        const isFeatured = index === 0;
        return (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={cn(
              'group relative block overflow-hidden rounded-2xl border border-[#E5E0D3] bg-[#06452F] shadow-[0_6px_22px_rgba(6,69,47,0.06)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C6A13B]/65 hover:shadow-[0_18px_40px_rgba(6,69,47,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4',
              isFeatured
                ? 'h-[290px] sm:h-[320px] md:col-span-2 lg:h-[340px]'
                : 'h-[260px] sm:h-[280px] lg:h-[340px]',
              index === homeServices.length - 1 && 'md:col-span-2 lg:col-span-2'
            )}
          >
            <Image
              src={service.imageSrc}
              alt={service.imageAlt}
              fill
              sizes={
                isFeatured || index === homeServices.length - 1
                  ? '(max-width: 767px) 100vw, 66vw'
                  : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'
              }
              style={{ objectPosition: service.objectPosition ?? '50% 24%' }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />

            {/* Clean localized bottom scrim */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6, 69, 47, 0.08) 0%, rgba(12, 22, 18, 0.14) 45%, rgba(6, 30, 22, 0.88) 100%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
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
                    'font-editorial font-medium leading-[1.18] text-[#FAF8F2]',
                    isFeatured
                      ? 'text-[25px] sm:text-[28px] lg:text-[30px]'
                      : 'text-[22px] sm:text-[24px]'
                  )}
                >
                  {service.title}
                </h3>
                <p className="mt-1.5 max-w-[46ch] text-[13.5px] leading-[1.5] text-[#FAF8F2]/90 sm:text-[14.5px]">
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
