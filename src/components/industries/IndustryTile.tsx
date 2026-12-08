import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { IndustryIcon } from '@/components/industries/IndustryIcon';

interface IndustryTileProps {
  slug: string;
  title: string;
  supportingText: string;
}

/**
 * Architectural industry tile with shared hairline border, subtle champagne hover
 * transition, and a thin top gold accent line reveal.
 */
export function IndustryTile({ slug, title, supportingText }: IndustryTileProps) {
  return (
    <Link
      href={`/industries/${slug}`}
      className="group relative flex flex-col justify-between bg-white p-4 transition-colors duration-300 ease-out hover:bg-[#F8F5ED] focus-visible:z-10 focus-visible:bg-[#F8F5ED] focus-visible:outline-2 focus-visible:outline-offset-[-2px] motion-reduce:transition-none sm:p-5 lg:p-6"
    >
      {/* Thin gold accent line revealed on hover/focus */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C6A13B] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3">
        <IndustryIcon slug={slug} />
        <ArrowUpRight
          className="mt-0.5 h-4 w-4 shrink-0 text-[#65736B] transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06452F] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          aria-hidden="true"
        />
      </div>

      <div className="mt-4">
        <h3 className="font-sans text-[17px] font-semibold leading-snug text-[#17231E] transition-colors duration-200 group-hover:text-[#06452F] sm:text-[18px] lg:text-[19px]">
          {title}
        </h3>
        <p className="mt-1 text-[13.5px] leading-relaxed text-[#65736B] sm:text-[14.5px]">
          {supportingText}
        </p>
      </div>
    </Link>
  );
}
