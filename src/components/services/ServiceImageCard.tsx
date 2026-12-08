import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export interface ServiceShowcaseItem {
  number: string;
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

interface ServiceImageCardProps {
  service: ServiceShowcaseItem;
  className?: string;
}

/**
 * Full-bleed photography-led service card with localized bottom scrim,
 * service index badge, circular arrow indicator, and accessible link semantics.
 */
export function ServiceImageCard({ service, className = '' }: ServiceImageCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative block h-[256px] overflow-hidden rounded-[12px] border border-[#E8E8E4] bg-[#FAF9F6] transition-shadow duration-500 ease-out hover:shadow-[0_14px_34px_-16px_rgba(23,35,30,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 md:h-[280px] lg:h-[304px] ${className}`}
    >
      <Image
        src={service.imageSrc}
        alt={service.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        style={{ objectPosition: service.objectPosition ?? '50% 25%' }}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Localized bottom gradient for WCAG AA text contrast without darkening the entire photograph */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 35%, rgba(15, 20, 25, 0.14) 52%, rgba(15, 20, 25, 0.84) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-[#17231E]/55 px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-white backdrop-blur-[2px]">
            {service.number}
          </span>

          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/45 bg-[#17231E]/40 text-white backdrop-blur-[2px] transition-all duration-300 ease-out group-hover:border-white group-hover:bg-white group-hover:text-[var(--brand-primary)]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div>
          <h3 className="font-editorial text-[22px] font-medium leading-[1.2] text-white sm:text-[24px] lg:text-[25px]">
            {service.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.45] text-white/90 sm:text-[14.5px]">
            {service.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
