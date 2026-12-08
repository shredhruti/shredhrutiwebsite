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
  compact: 'h-6 sm:h-7 lg:h-8',
  standard: 'h-7 sm:h-8 lg:h-9',
  tall: 'h-8 sm:h-9 lg:h-10',
};

const rowOneBrands = clientLogoMarks.slice(0, 7);
const rowTwoBrands = clientLogoMarks.slice(7);

function BrandPlaqueContent({ brand }: { brand: ClientLogoMark }) {
  return (
    <>
      <div className="flex h-10 items-center justify-center sm:h-11">
        <Image
          src={brand.logoSrc}
          alt={brand.name}
          width={220}
          height={84}
          className={cn(
            'w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:max-w-[168px]',
            opticalHeightClasses[brand.opticalSize]
          )}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#F1EDE4] pt-2.5 text-[10.5px]">
        <span className="truncate font-medium tracking-[0.03em] text-[#65736B]">
          {brand.sector}
        </span>

        {brand.campaignSlug ? (
          <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-[#06452F] transition-colors group-hover:text-[#917221]">
            <span>Case Study</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A13B]/60 transition-colors group-hover:bg-[#C6A13B]"
          />
        )}
      </div>
    </>
  );
}

function BrandLogoItem({
  brand,
  isDuplicate = false,
}: {
  brand: ClientLogoMark;
  isDuplicate?: boolean;
}) {
  const baseClass =
    'group flex w-[196px] shrink-0 flex-col justify-between rounded-2xl border border-[#E6E1D5] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(6,69,47,0.03)] transition-all duration-300 ease-out sm:w-[220px] lg:w-[238px]';

  if (isDuplicate) {
    return (
      <div className={baseClass}>
        <div className="flex h-10 items-center justify-center sm:h-11">
          <Image
            src={brand.logoSrc}
            alt=""
            width={220}
            height={84}
            className={cn(
              'w-auto max-w-[150px] object-contain sm:max-w-[168px]',
              opticalHeightClasses[brand.opticalSize]
            )}
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#F1EDE4] pt-2.5 text-[10.5px]">
          <span className="truncate font-medium tracking-[0.03em] text-[#65736B]">
            {brand.sector}
          </span>
          {brand.campaignSlug ? (
            <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-[#06452F]">
              <span>Case Study</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A13B]/60"
            />
          )}
        </div>
      </div>
    );
  }

  if (brand.campaignSlug) {
    return (
      <Link
        href={`/campaigns/${brand.campaignSlug}`}
        aria-label={`${brand.name} — View campaign case study`}
        className={cn(
          baseClass,
          'hover:-translate-y-0.5 hover:border-[#C6A13B]/65 hover:shadow-[0_12px_28px_rgba(6,69,47,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4'
        )}
      >
        <BrandPlaqueContent brand={brand} />
      </Link>
    );
  }

  return (
    <div
      className={cn(
        baseClass,
        'hover:-translate-y-0.5 hover:border-[#C6A13B]/45 hover:shadow-[0_10px_24px_rgba(6,69,47,0.06)]'
      )}
    >
      <BrandPlaqueContent brand={brand} />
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
  const [durationSeconds, setDurationSeconds] = useState(34);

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
      setDurationSeconds(Math.max(20, Math.round(width / speedPxPerSec)));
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
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>BRANDS IN OUR PORTFOLIO</SectionEyebrow>

              <h2 className="mt-2.5 font-editorial text-[clamp(1.75rem,3.1vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#17231E]">
                Great Brands.{' '}
                <em className="font-normal italic text-[#917221]">Meaningful Connections.</em>
              </h2>

              <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-[1.6] text-[#65736B] sm:text-[15.5px]">
                Trusted by leading consumer, retail, and enterprise brands for coordinated
                on-ground activations across India.
              </p>
            </div>

            {showFooterCta ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  aria-label={userPaused ? 'Resume brand logo marquee' : 'Pause brand logo marquee'}
                  aria-pressed={userPaused}
                  onClick={() => setUserPaused((prev) => !prev)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E1DDD2] bg-white px-4 text-xs font-medium text-[#65736B] transition-colors hover:border-[#C6A13B]/60 hover:text-[#06452F]"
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
                  className="group inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#06452F] px-5 text-[13px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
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

      {/* Dual-Row Counter-Flowing Brand Gallery */}
      <div
        className={cn('space-y-4 sm:space-y-5', showSectionIntro ? 'mt-7 sm:mt-9' : 'py-1')}
        aria-label="Brands featured in our promotional portfolio"
      >
        {/* Row 1 — Gliding Left */}
        <div className="marquee-container marquee-mask relative overflow-hidden py-1">
          <div
            className="marquee-track"
            data-paused={isPaused}
            style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
          >
            <div
              ref={primaryGroupRef}
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
            >
              {rowOneBrands.map((brand) => (
                <BrandLogoItem key={`row1-primary-${brand.name}`} brand={brand} />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="marquee-duplicate flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
            >
              {rowOneBrands.map((brand) => (
                <BrandLogoItem key={`row1-dup-${brand.name}`} brand={brand} isDuplicate />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 — Counter-Gliding Right */}
        <div className="marquee-container marquee-mask relative overflow-hidden py-1">
          <div
            className="marquee-track marquee-track-reverse"
            data-paused={isPaused}
            style={{ '--marquee-duration': `${durationSeconds + 4}s` } as React.CSSProperties}
          >
            <div className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6">
              {rowTwoBrands.map((brand) => (
                <BrandLogoItem key={`row2-primary-${brand.name}`} brand={brand} />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="marquee-duplicate flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
            >
              {rowTwoBrands.map((brand) => (
                <BrandLogoItem key={`row2-dup-${brand.name}`} brand={brand} isDuplicate />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
