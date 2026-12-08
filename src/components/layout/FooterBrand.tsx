import { BrandLogo } from '@/components/ui/BrandLogo';
import { FooterContactDetails } from '@/components/layout/FooterContactDetails';

/**
 * Footer Column 1: official inverse SVG logo, brand description, and clickable contact details.
 */
export function FooterBrand() {
  return (
    <div className="border-b border-white/10 pb-6 md:border-b-0 md:pb-0">
      <BrandLogo variant="inverse" />

      <p className="mt-4 max-w-sm text-[14px] leading-[1.65] text-[#FAF8F2]/78 sm:text-[14.5px]">
        Connecting brands with the right people through professional promotional staffing, brand
        activations and on-ground campaign coordination.
      </p>

      <FooterContactDetails />
    </div>
  );
}
