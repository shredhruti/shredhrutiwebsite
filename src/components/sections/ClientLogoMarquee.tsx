'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { clientLogoMarks, type ClientLogoMark } from '@/data/clients';
import { cn } from '@/lib/utils';

interface ClientLogoMarqueeProps {
  className?: string;
  showSectionIntro?: boolean;
  showFooterCta?: boolean;
}

const opticalHeightClasses: Record<ClientLogoMark['opticalSize'], string> = {
  compact: 'h-7 sm:h-8 md:h-9 lg:h-10',
  standard: 'h-8 sm:h-9 md:h-10 lg:h-11',
  tall: 'h-9 sm:h-10 md:h-11 lg:h-12',
};

function BrandLogoItem({
  brand,
  isDuplicate = false,
}: {
  brand: ClientLogoMark;
  isDuplicate?: boolean;
}) {
  const img = (
    <Image
      src={brand.logoSrc}
      alt={isDuplicate ? '' : brand.name}
      width={220}
      height={84}
      className={cn(
        'w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06]',
        opticalHeightClasses[brand.opticalSize]
      )}
    />
  );

  if (isDuplicate) {
    return (
      <div className="inline-flex shrink-0 items-center justify-center py-2 opacity-90">{img}</div>
    );
  }

  if (brand.campaignSlug) {
    return (
      <Link
        href={`/campaigns/${brand.campaignSlug}`}
        aria-label={`${brand.name} — View campaign case study`}
        className="group inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] py-2 opacity-90 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {img}
      </Link>
    );
  }

  return (
    <div className="group inline-flex shrink-0 items-center justify-center py-2 opacity-90 transition-opacity duration-200 hover:opacity-100">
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
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>BRANDS IN OUR PORTFOLIO</SectionEyebrow>

              <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.8vw,2.35rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#17231E]">
                Great Brands.{' '}
                <em className="font-normal italic text-[#917221]">Meaningful Connections.</em>
              </h2>

              <p className="mt-1.5 text-[14px] leading-relaxed text-[#65736B] sm:text-[15px]">
                Connecting brands with people across diverse industries.
              </p>
            </div>

            {showFooterCta ? (
              <div className="flex flex-wrap items-center gap-3">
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

                <Link
                  href="/clients"
                  className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#06452F] px-5 text-[13px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Explore Our Clients</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#C6A13B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ) : null}
          </div>
        </Container>
      ) : null}

      {/* Clean Single-Row Cardless Logo Marquee */}
      <div
        className={cn(
          'marquee-container marquee-mask relative overflow-hidden',
          showSectionIntro ? 'mt-6 sm:mt-7' : 'py-1'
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
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-12 sm:pr-12 md:gap-14 md:pr-14 lg:gap-16 lg:pr-16"
          >
            {clientLogoMarks.map((brand) => (
              <BrandLogoItem key={`primary-${brand.name}`} brand={brand} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="marquee-duplicate flex shrink-0 items-center gap-10 pr-10 sm:gap-12 sm:pr-12 md:gap-14 md:pr-14 lg:gap-16 lg:pr-16"
          >
            {clientLogoMarks.map((brand) => (
              <BrandLogoItem key={`dup-${brand.name}`} brand={brand} isDuplicate />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
