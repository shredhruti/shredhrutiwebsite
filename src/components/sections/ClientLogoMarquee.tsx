'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { clientLogoMarks, type ClientLogoMark } from '@/data/clients';
import { cn } from '@/lib/utils';

interface ClientLogoMarqueeProps {
  className?: string;
  showSectionIntro?: boolean;
  showFooterCta?: boolean;
}

const opticalHeightClasses: Record<ClientLogoMark['opticalSize'], string> = {
  compact: 'h-6 sm:h-7 md:h-8 lg:h-9',
  standard: 'h-7 sm:h-8 md:h-10 lg:h-11',
  tall: 'h-8 sm:h-9 md:h-11 lg:h-12',
};

function BrandLogoItem({ brand }: { brand: ClientLogoMark }) {
  const img = (
    <Image
      src={brand.logoSrc}
      alt={brand.name}
      width={220}
      height={84}
      className={cn(
        'w-auto object-contain transition-opacity duration-200',
        opticalHeightClasses[brand.opticalSize]
      )}
    />
  );

  if (brand.campaignSlug) {
    return (
      <Link
        href={`/campaigns/${brand.campaignSlug}`}
        aria-label={`${brand.name} — View campaign case study`}
        className="inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] py-1 opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {img}
      </Link>
    );
  }

  return (
    <div className="inline-flex shrink-0 items-center justify-center py-1">{img}</div>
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
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
          <div className="inline-flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[var(--brand-gold)] sm:w-9"
            />
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-accent)] sm:text-[11px] md:text-xs">
              Brands in Our Portfolio
            </p>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[var(--brand-gold)] sm:w-9"
            />
          </div>

          <h2 className="mt-2.5 font-editorial text-[24px] font-medium leading-[1.2] text-[var(--brand-primary)] sm:text-[30px] lg:text-[36px]">
            Great Brands. Meaningful Connections.
          </h2>

          <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)] sm:text-[15px] lg:text-base">
            Connecting brands with people across diverse industries.
          </p>
        </div>
      ) : null}

      {/* Cardless Continuous Horizontal Marquee */}
      <div
        className={cn(
          'marquee-container marquee-mask relative overflow-hidden',
          showSectionIntro ? 'mt-6 sm:mt-8' : 'py-1'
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
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-11 sm:pr-11 md:gap-14 md:pr-14 lg:gap-16 lg:pr-16"
          >
            {clientLogoMarks.map((brand) => (
              <BrandLogoItem key={`primary-${brand.name}`} brand={brand} />
            ))}
          </div>

          {/* Duplicate set for seamless infinite loop (hidden from screen readers & tab order) */}
          <div
            aria-hidden="true"
            className="marquee-duplicate flex shrink-0 items-center gap-8 pr-8 sm:gap-11 sm:pr-11 md:gap-14 md:pr-14 lg:gap-16 lg:pr-16"
          >
            {clientLogoMarks.map((brand) => (
              <div
                key={`dup-${brand.name}`}
                className="inline-flex shrink-0 items-center justify-center py-1"
              >
                <Image
                  src={brand.logoSrc}
                  alt=""
                  width={220}
                  height={84}
                  className={cn(
                    'w-auto object-contain',
                    opticalHeightClasses[brand.opticalSize]
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Editorial CTA & Accessible Marquee Control */}
      {showFooterCta ? (
        <div className="mt-5 flex items-center justify-center gap-4 px-5 sm:mt-7">
          <Link
            href="/clients"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-secondary)] sm:text-[15px]"
          >
            <span>Explore Our Clients</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <span aria-hidden="true" className="h-4 w-px bg-[var(--border-default)]" />

          <button
            type="button"
            aria-label={userPaused ? 'Resume brand logo marquee' : 'Pause brand logo marquee'}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)]"
          >
            {userPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
}
