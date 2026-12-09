import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'default' | 'inverse';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * Renders the official Shre Dhruti Agency SVG artwork, using the warm-white &
 * champagne-gold inverse SVG directly on dark emerald surfaces without any white box.
 */
export function BrandLogo({ variant = 'default', className }: BrandLogoProps) {
  const isInverse = variant === 'inverse';

  return (
    <Link
      href="/"
      aria-label="Shre Dhruti Agency — Brand Promotions, Campaigns, Event Staffing"
      className={cn(
        'group relative inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4',
        className
      )}
    >
      {isInverse && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-5 -inset-y-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(198,161,59,0.16)_0%,rgba(198,161,59,0.04)_48%,transparent_75%)] opacity-75 blur-sm transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
        />
      )}
      <Image
        src={
          isInverse
            ? '/brand/shre-dhruti-clean-inverse.svg'
            : '/brand/shre-dhruti-clean-vector.svg'
        }
        alt="Shre Dhruti Agency"
        width={1280}
        height={330}
        sizes="(max-width: 639px) 220px, (max-width: 1023px) 270px, 326px"
        loading="eager"
        priority={!isInverse}
        className={cn(
          'relative h-14 w-auto object-contain min-[375px]:h-[64px] sm:h-[68px] lg:h-[78px] xl:h-[84px]',
          isInverse &&
            'lg:h-[86px] transition-all duration-300 ease-out group-hover:scale-[1.02] group-hover:brightness-110 group-hover:drop-shadow-[0_0_14px_rgba(198,161,59,0.35)] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
        )}
      />
    </Link>
  );
}
