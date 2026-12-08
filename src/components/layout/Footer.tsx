import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { FooterBrand } from '@/components/layout/FooterBrand';
import { FooterNavigation } from '@/components/layout/FooterNavigation';
import { FooterBottomBar } from '@/components/layout/FooterBottomBar';

/**
 * Global deep-emerald signature footer with inverse SVG logo, 4-column desktop
 * grid (32% / 22% / 26% / 20%), mobile accordions, and subtle lotus watermark.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#073D2D] text-[#FAF8F2]">
      {/* Subtle decorative lotus watermark cleanly framed in bottom-right (desktop/tablet only) */}
      <div
        className="pointer-events-none absolute bottom-5 right-6 hidden select-none md:block lg:bottom-8 lg:right-12"
        aria-hidden="true"
      >
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.12)_0%,transparent_70%)] blur-xl" />
          <Image
            src="/brand/shre-dhruti-lotus-watermark.svg"
            alt=""
            width={848}
            height={570}
            className="relative h-auto w-[190px] opacity-[0.06] drop-shadow-[0_0_18px_rgba(198,161,59,0.18)] lg:w-[230px]"
          />
        </div>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-0 pb-4 pt-8 md:grid-cols-2 md:gap-10 md:py-12 lg:grid-cols-[32fr_22fr_26fr_20fr] lg:gap-10 lg:py-14">
          <FooterBrand />
          <FooterNavigation />
        </div>

        <FooterBottomBar />
      </Container>
    </footer>
  );
}
