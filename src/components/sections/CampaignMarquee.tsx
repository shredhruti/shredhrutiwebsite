'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import type { CampaignItem } from '@/types';

interface CampaignMarqueeProps {
  campaigns: CampaignItem[];
}

interface MarqueeCardProps {
  campaign: CampaignItem;
  isDuplicate?: boolean;
  eager?: boolean;
  onCardClickCapture: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

function MarqueeCard({
  campaign,
  isDuplicate = false,
  eager = false,
  onCardClickCapture,
}: MarqueeCardProps) {
  return (
    <Link
      href={`/campaigns/${campaign.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      aria-hidden={isDuplicate ? true : undefined}
      onClick={onCardClickCapture}
      draggable={false}
      className="group block w-[78vw] max-w-[330px] shrink-0 select-none rounded-2xl border border-[#E5E0D3] bg-white p-3 shadow-[0_4px_16px_rgba(6,69,47,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C6A13B]/65 hover:shadow-[0_18px_40px_rgba(6,69,47,0.10)] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-[310px] sm:max-w-none md:w-[330px] lg:w-[356px] xl:w-[392px] 2xl:w-[410px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F1E8]">
        {campaign.imageSrc ? (
          <Image
            src={campaign.imageSrc}
            alt={isDuplicate ? '' : (campaign.imageAlt ?? campaign.title)}
            fill
            loading={eager ? 'eager' : undefined}
            draggable={false}
            sizes="(max-width: 639px) 78vw, (max-width: 1023px) 330px, (max-width: 1279px) 356px, 410px"
            style={{ objectPosition: campaign.imagePosition ?? '50% 25%' }}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : null}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06452F]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
        />

        <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-[#06452F]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DFC47B] backdrop-blur-sm">
          {campaign.category}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-2 pb-1.5 pt-3.5">
        <div className="min-w-0">
          <h3 className="truncate font-editorial text-[21px] font-medium leading-snug text-[#17231E] transition-colors duration-200 group-hover:text-[#06452F] sm:text-[22px] lg:text-[24px]">
            {campaign.brand}
          </h3>
          <p className="mt-0.5 truncate text-[13.5px] leading-relaxed text-[#65736B] sm:text-[14px]">
            {campaign.shortTitle}
          </p>
        </div>

        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6DFCE] bg-[#FAF8F2] text-[#06452F] transition-all duration-300 group-hover:border-[#06452F] group-hover:bg-[#06452F] group-hover:text-[#FAF8F2]">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

/**
 * Continuously moving, photography-led infinite campaign carousel with
 * pointer/touch drag, Prev/Next stepping, hover/focus pause, viewport & tab
 * visibility pause, and full reduced-motion support.
 */
export function CampaignMarquee({ campaigns }: CampaignMarqueeProps) {
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const primaryGroupRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const groupWidthRef = useRef(0);
  const stepAnimRef = useRef<{
    startOffset: number;
    delta: number;
    startTime: number;
    duration: number;
  } | null>(null);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startOffset: 0,
    moved: false,
  });
  const suppressClickRef = useRef(false);

  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const autoPlayActive =
    !userPaused &&
    !isHovered &&
    !isFocusedWithin &&
    !isDragging &&
    !shouldReduceMotion &&
    isInViewport &&
    isTabVisible;

  const applyTransform = useCallback((rawOffset: number) => {
    const gw = groupWidthRef.current;
    const wrapped = gw > 0 ? ((rawOffset % gw) + gw) % gw : 0;
    offsetRef.current = wrapped;

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${wrapped}px, 0, 0)`;
    }
    if (progressBarRef.current && gw > 0) {
      const ratio = wrapped / gw;
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, ratio)})`;
    }
  }, []);

  // Measure primary group width accurately (includes trailing gap via padding-right)
  useEffect(() => {
    const groupEl = primaryGroupRef.current;
    if (!groupEl) return;

    function measure() {
      if (!groupEl) return;
      const w = groupEl.getBoundingClientRect().width;
      if (w > 0) {
        groupWidthRef.current = w;
        applyTransform(offsetRef.current);
      }
    }

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(groupEl);
    return () => observer.disconnect();
  }, [applyTransform]);

  // Pause when browser tab is inactive
  useEffect(() => {
    function handleVisibility() {
      setIsTabVisible(document.visibilityState === 'visible');
    }
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pause when section scrolls out of viewport
  useEffect(() => {
    const node = sectionRef.current;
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

  // Main animation loop: handles continuous ~30px/s autoplay and smooth Prev/Next stepping
  useEffect(() => {
    let rafId = 0;
    let lastTime: number | null = null;

    function tick(now: number) {
      const dt = lastTime === null ? 0 : Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const stepAnim = stepAnimRef.current;
      if (stepAnim) {
        const elapsed = now - stepAnim.startTime;
        const t = Math.min(1, elapsed / stepAnim.duration);
        const eased = 1 - Math.pow(1 - t, 3);
        applyTransform(stepAnim.startOffset + stepAnim.delta * eased);
        if (t >= 1) {
          stepAnimRef.current = null;
        }
      } else if (autoPlayActive && groupWidthRef.current > 0) {
        const speedPxPerSec = window.innerWidth < 768 ? 26 : 31;
        applyTransform(offsetRef.current + speedPxPerSec * dt);
      }

      if (autoPlayActive || stepAnimRef.current !== null) {
        rafId = requestAnimationFrame(tick);
      }
    }

    if (autoPlayActive || stepAnimRef.current !== null) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [autoPlayActive, applyTransform]);

  const stepByCards = useCallback(
    (direction: -1 | 1) => {
      const groupEl = primaryGroupRef.current;
      const firstCard = groupEl?.firstElementChild as HTMLElement | null;
      const gapPx = window.innerWidth < 640 ? 14 : window.innerWidth < 1024 ? 20 : 28;
      const stepDistance = firstCard ? firstCard.getBoundingClientRect().width + gapPx : 360;

      if (shouldReduceMotion) {
        applyTransform(offsetRef.current + direction * stepDistance);
        return;
      }

      stepAnimRef.current = {
        startOffset: offsetRef.current,
        delta: direction * stepDistance,
        startTime: performance.now(),
        duration: 420,
      };

      // Kick off a dedicated tween loop if autoplay is currently paused
      if (!autoPlayActive) {
        const start = performance.now();
        const anim = stepAnimRef.current;
        const runStep = (now: number) => {
          if (stepAnimRef.current !== anim) return;
          const t = Math.min(1, (now - start) / anim.duration);
          const eased = 1 - Math.pow(1 - t, 3);
          applyTransform(anim.startOffset + anim.delta * eased);
          if (t < 1) {
            requestAnimationFrame(runStep);
          } else {
            stepAnimRef.current = null;
          }
        };
        requestAnimationFrame(runStep);
      }
    },
    [applyTransform, autoPlayActive, shouldReduceMotion]
  );

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stepAnimRef.current = null;
    suppressClickRef.current = false;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    setIsDragging(true);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
      suppressClickRef.current = true;
    }
    if (drag.moved) {
      applyTransform(drag.startOffset - dx);
    }
  }

  function handlePointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;
    setIsDragging(false);
    if (drag.moved) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  }

  function handleCardClickCapture(e: React.MouseEvent<HTMLAnchorElement>) {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Campaign portfolio showcase"
      className="border-y border-[var(--border-default)] bg-[var(--background-warm)] py-8 sm:py-10 lg:py-12"
    >
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[var(--brand-gold)]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-accent)]">
                OUR WORK IN ACTION
              </span>
            </div>
            <h2 className="mt-2 font-editorial text-[28px] font-medium leading-[1.15] text-[#17231E] sm:text-[34px] lg:text-[42px]">
              Real campaigns.{' '}
              <em className="font-normal italic text-[#917221]">Lasting impressions.</em>
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Bringing brands to life through real-world experiences.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => stepByCards(-1)}
              aria-label="Previous campaigns"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-default)] bg-white text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-gold)] hover:bg-[var(--background-warm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepByCards(1)}
              aria-label="Next campaigns"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-default)] bg-white text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-gold)] hover:bg-[var(--background-warm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      {/* Full-width edge-bleeding infinite marquee viewport */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured campaign portfolio"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocusedWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusedWithin(false);
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ touchAction: 'pan-y' }}
        className="relative mt-6 w-full cursor-grab overflow-hidden active:cursor-grabbing sm:mt-7"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-[var(--background-warm)] to-transparent lg:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[var(--background-warm)] to-transparent lg:block"
          aria-hidden="true"
        />

        <div
          ref={trackRef}
          className="flex w-max will-change-transform pl-4 sm:pl-6 lg:pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]"
        >
          <div
            ref={primaryGroupRef}
            className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5 lg:gap-7 lg:pr-7"
          >
            {campaigns.map((campaign, idx) => (
              <MarqueeCard
                key={campaign.slug}
                campaign={campaign}
                eager={idx === 0}
                onCardClickCapture={handleCardClickCapture}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5 lg:gap-7 lg:pr-7"
          >
            {campaigns.map((campaign) => (
              <MarqueeCard
                key={`dup-${campaign.slug}`}
                campaign={campaign}
                isDuplicate
                onCardClickCapture={handleCardClickCapture}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Minimal carousel footer */}
      <Container>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-default)] pt-4 sm:mt-7">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setUserPaused((prev) => !prev)}
              aria-pressed={userPaused}
              aria-label={
                userPaused ? 'Play campaign carousel' : 'Pause campaign carousel'
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-gold)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {userPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <div
              className="h-[2px] w-28 overflow-hidden rounded-full bg-[var(--border-default)] sm:w-44"
              aria-hidden="true"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[var(--brand-gold)]"
                style={{ transform: 'scaleX(0.04)' }}
              />
            </div>
          </div>

          <Link
            href="/campaigns"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#06452F] px-5 text-[13.5px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>Explore All Campaigns</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#C6A13B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
