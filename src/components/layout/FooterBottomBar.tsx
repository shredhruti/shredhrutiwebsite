import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { getCurrentYear } from '@/lib/utils';

/**
 * Compact footer bottom bar with dynamic copyright year and founder link.
 */
export function FooterBottomBar() {
  const year = getCurrentYear();

  return (
    <div className="flex flex-col justify-between gap-3 border-t border-white/15 py-5 text-[12.5px] text-[#FAF8F2]/70 sm:flex-row sm:items-center sm:py-6">
      <p>
        © {year} {siteConfig.brandName}. All rights reserved.
      </p>
      <p>
        <Link
          href="/founder"
          className="transition-colors duration-200 hover:text-[#DFC57B] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {siteConfig.founderName} — {siteConfig.founderTitle}
        </Link>
      </p>
    </div>
  );
}
