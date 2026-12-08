import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { recruitmentData } from '@/data/recruitment';

/**
 * Primary recruitment CTA linking to /join-our-team, full-width on narrow mobile
 * and compact on tablet/desktop.
 */
export function RecruitmentCTA() {
  return (
    <Link
      href={recruitmentData.cta.href}
      className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#06452F] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#08593D] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto"
    >
      <span>{recruitmentData.cta.label}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
