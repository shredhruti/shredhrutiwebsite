'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { clientLogoMarks, type ClientLogoMark } from '@/data/clients';
import { cn } from '@/lib/utils';

interface ClientLogoMarqueeProps {
  className?: string;
  showSectionIntro?: boolean;
  showFooterCta?: boolean;
}

const opticalHeightClasses: Record<ClientLogoMark['opticalSize'], string> = {
  compact: 'h-6 sm:h-7',
  standard: 'h-7 sm:h-8',
  tall: 'h-8 sm:h-9',
};

function BrandLogoItem({
  brand,
  isDuplicate = false,
}: {
  brand: ClientLogoMark;
  isDuplicate?: boolean;
}) {
  const pillClass =
    'group inline-flex h-14 min-w-[148px] shrink-0 items-center justify-center rounded-xl border border-[#EAE6DA] bg-white px-6 shadow-[0_1px_4px_rgba(6,69,47,0.03)] transition-all duration-300 ease-out sm:h-16 sm:min-w-[168px] sm:px-7';

  const img = (
    <Image
      src={brand.logoSrc}
      alt={isDuplicate ? '' : brand.name}
      width={220}
      height={84}
      className={cn(
        'w-auto max-w-[116px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05] sm:max-w-[132px]',
        opticalHeightClasses[brand.opticalSize]
      )}
    />
  );

  if (isDuplicate) {
    return <div className={pillClass}>{img}</div>;
  }

  if (brand.campaignSlug) {
    return (
      <Link
        href={`/campaigns/${brand.campaignSlug}`}
        aria-label={`${brand.name} — View campaign case study`}
        className={cn(
          pillClass,
          'hover:-translate-y-0.5 hover:border-[#C6A13B]/60 hover:shadow-[0_8px_20px_rgba(6,69,47,0.07)] focus-visible:outline-2 focus-visible:outline-offset-4'
        )}
      >
        {img}
      </Link>
    );
  }

  return (
    <div
      className={cn(
        pillClass,
        'hover:-translate-y-0.5 hover:border-[#C6A13B]/45 hover:shadow-[0_6px_16px_rgba(6,69,47,0.05)]'
      )}
    >
      {img}
    </div>
  );
}

export function ClientLogoMarquee({
  className,
  showSectionIntro = false,
  showFooterCta = false,
}: ClientLogoMarqueeProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const primaryGroupRef = useRef<HTMLDivElement>(null);

  const [userPaused, setUserPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInViewport, setIsInViewport] = useState(true);
  const [durationSeconds, setDurationSeconds] = useState(38);

  // Measure actual track width and compute duration for ~30px/s desktop, ~24px/s mobile
  useEffect(() => {
    const groupEl = primaryGroupRef.current;
    if (!groupEl) return;

    function updateDuration() {
      if (!groupEl) return;
      const width = groupEl.getBoundingClientRect().width;
      if (width <= 0) return;
      const isMobile = window.innerWidth < 768;
      const speedPxPerSec = isMobile ? 24 : 30;
      setDurationSeconds(Math.max(18, Math.round(width / speedPxPerSec)));
    }

    updateDuration();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateDuration);
    observer.observe(groupEl);
    return () => observer.disconnect();
  }, []);

  // Pause when tab is inactive
  useEffect(() => {
    function handleVisibility() {
      setIsTabVisible(document.visibilityState === 'visible');
    }
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pause when marquee scrolls outside viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isPaused = userPaused || Boolean(shouldReduceMotion) || !isTabVisible || !isInViewport;

  return (
    <div ref={containerRef} className={cn('w-full', className)}>
      {showSectionIntro ? (
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C6A13B] sm:w-8" />
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#917221] sm:text-[11px]">
                Brands in Our Portfolio
              </p>
              <span aria-hidden="true" className="h-px w-6 bg-[#C6A13B] sm:w-8" />
            </div>

            <h2 className="mt-1.5 font-editorial text-[22px] font-medium leading-[1.18] tracking-[-0.015em] text-[#17231E] sm:text-[30px] lg:text-[36px]">
              Great Brands.{' '}
              <em className="font-normal italic text-[#917221]">Meaningful Connections.</em>
            </h2>
          </div>
        </Container>
      ) : null}

      {/* Sleek Single-Row Logo Ribbon */}
      <div
        className={cn(
          'marquee-container marquee-mask relative overflow-hidden border-y border-[#EFECE3] bg-[#FCFBF8] py-3 sm:py-4',
          showSectionIntro ? 'mt-3.5 sm:mt-5' : 'py-2'
        )}
        aria-label="Brands featured in our promotional portfolio"
      >
        <div
          className="marquee-track"
          data-paused={isPaused}
          style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
        >
          <div
            ref={primaryGroupRef}
            className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
          >
            {clientLogoMarks.map((brand) => (
              <BrandLogoItem key={`primary-${brand.name}`} brand={brand} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="marquee-duplicate flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
          >
            {clientLogoMarks.map((brand) => (
              <BrandLogoItem key={`dup-${brand.name}`} brand={brand} isDuplicate />
            ))}
          </div>
        </div>
      </div>

      {/* Balanced Centered Controls */}
      {showFooterCta ? (
        <div className="mt-4 flex items-center justify-center gap-3 px-5">
          <Link
            href="/clients"
            className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#06452F] px-5 text-[13px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>Explore Our Clients</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#C6A13B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            aria-label={userPaused ? 'Resume brand logo marquee' : 'Pause brand logo marquee'}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E1DDD2] bg-white px-4 text-xs font-medium text-[#65736B] transition-colors hover:border-[#C6A13B]/60 hover:text-[#06452F]"
          >
            {userPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#06452F]" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#06452F]" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
}
