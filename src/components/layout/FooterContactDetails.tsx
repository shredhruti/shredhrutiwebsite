import { Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

/**
 * Clickable email and phone contact links for the global footer.
 */
export function FooterContactDetails() {
  return (
    <div className="mt-5 space-y-2 text-[14.5px]">
      <a
        href={`mailto:${siteConfig.email}`}
        className="inline-flex min-h-[44px] items-center gap-2.5 text-[#FAF8F2]/90 transition-colors duration-200 hover:text-[#DFC57B] focus-visible:outline-2 focus-visible:outline-offset-4 md:min-h-[32px]"
      >
        <Mail className="h-4 w-4 shrink-0 text-[#C6A13B]" strokeWidth={1.7} aria-hidden="true" />
        <span>{siteConfig.email}</span>
      </a>
      <div>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[#FAF8F2]/90 transition-colors duration-200 hover:text-[#DFC57B] focus-visible:outline-2 focus-visible:outline-offset-4 md:min-h-[32px]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#C6A13B]" strokeWidth={1.7} aria-hidden="true" />
          <span>{siteConfig.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
