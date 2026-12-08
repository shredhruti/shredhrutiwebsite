'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { companyData } from '@/data/company';
import { heroSlides } from '@/data/heroSlides';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const AUTOPLAY_INTERVAL_MS = 6500;

export function CinematicHero() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInViewport, setIsInViewport] = useState(true);

  const isAutoplayActive =
    !userPaused && !shouldReduceMotion && isTabVisible && isInViewport;

  useEffect(() => {
    function handleVisibilityChange() {
      setIsTabVisible(document.visibilityState === 'visible');
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoplayActive) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        setPrevIndex(current);
        return (current + 1) % heroSlides.length;
      });
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoplayActive]);

  function selectSlide(nextIdx: number) {
    if (nextIdx === activeIndex) return;
    setPrevIndex(activeIndex);
    setActiveIndex(nextIdx);
  }

  const nextPreloadIndex = (activeIndex + 1) % heroSlides.length;
  const activeSlide = heroSlides[activeIndex] ?? heroSlides[0]!;

  const mountedIndices = new Set<number>([activeIndex, nextPreloadIndex]);
  if (prevIndex !== null) {
    mountedIndices.add(prevIndex);
  }

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Shre Dhruti Agency featured service showcase"
      className="relative isolate flex min-h-[430px] w-full flex-col justify-end overflow-hidden bg-[var(--brand-primary)] text-white sm:min-h-[470px] md:min-h-[540px] md:justify-center lg:min-h-[570px] xl:min-h-[590px]"
    >
      {/* Full-Width Background Photography Layer */}
      <div className="absolute inset-0 -z-10">
        {heroSlides.map((slide, index) => {
          if (!mountedIndices.has(index)) return null;
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={cn(
                'absolute inset-0 transition-opacity duration-[1100ms] ease-in-out',
                isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
              )}
            >
              {/* Desktop focal positioning (lg+) */}
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                style={{ objectPosition: slide.desktopPosition }}
                className={cn(
                  'hidden object-cover lg:block',
                  !shouldReduceMotion &&
                    'transition-transform duration-[6500ms] ease-out will-change-transform',
                  !shouldReduceMotion && (isActive ? 'scale-[1.04]' : 'scale-100')
                )}
              />
              {/* Tablet focal positioning (md to lg) */}
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                style={{ objectPosition: slide.tabletPosition }}
                className="hidden object-cover md:block lg:hidden"
              />
              {/* Mobile portrait-friendly focal positioning (< md) */}
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                style={{ objectPosition: slide.mobilePosition }}
                className="block object-cover md:hidden"
              />
            </div>
          );
        })}

        {/* Desktop & Tablet Directional Emerald Gradient Overlay */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 z-20 hidden md:block',
            activeSlide.overlayStrength === 'strong'
              ? 'bg-[linear-gradient(90deg,rgba(6,69,47,0.94)_0%,rgba(6,69,47,0.80)_42%,rgba(6,69,47,0.34)_72%,rgba(6,69,47,0.14)_100%)]'
              : 'bg-[linear-gradient(90deg,rgba(6,69,47,0.92)_0%,rgba(6,69,47,0.72)_44%,rgba(6,69,47,0.24)_75%,rgba(6,69,47,0.10)_100%)]'
          )}
        />

        {/* Mobile Vertical Emerald Gradient Overlay — balanced readability without excessive top gap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(180deg,rgba(6,69,47,0.24)_0%,rgba(6,69,47,0.58)_34%,rgba(6,69,47,0.88)_64%,rgba(6,69,47,0.97)_100%)] md:hidden"
        />
      </div>

      {/* Stationary Foreground Editorial Content */}
      <Container wide className="relative z-30 pb-5 pt-24 sm:pb-6 sm:pt-28 md:py-14 lg:py-16">
        <div className="max-w-xl">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--brand-gold-light)] sm:mb-3 sm:text-xs">
            {companyData.homeHero.eyebrow}
          </p>

          <h1 className="font-editorial text-[clamp(2rem,1.4rem+2.2vw,3.75rem)] font-medium leading-[1.08] text-white">
            Where Brands
            <br />
            Meet <span className="text-[var(--brand-gold-light)]">People.</span>
          </h1>

          <div className="hairline-gold mt-3 w-16 sm:mt-4 sm:w-20" aria-hidden="true" />

          <p className="mt-2.5 max-w-lg text-[14.5px] leading-[1.5] text-white/90 sm:mt-4 sm:text-[17px]">
            {companyData.homeHero.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3.5">
            <Button
              href={companyData.homeHero.primaryCta.href}
              variant="accent"
              className="min-h-[46px] px-3.5 py-2.5 text-[13.5px] sm:min-h-[48px] sm:px-6 sm:text-[15px]"
            >
              <span>{companyData.homeHero.primaryCta.label}</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Button>
            <Button
              href={companyData.homeHero.secondaryCta.href}
              variant="ghost"
              className="min-h-[46px] px-3.5 py-2.5 text-[13.5px] sm:min-h-[48px] sm:px-6 sm:text-[15px]"
            >
              {companyData.homeHero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

      {/* Compact Bottom Progress & Accessible Slideshow Controls */}
      <div className="relative z-30 border-t border-white/15 bg-black/25 backdrop-blur-[2px]">
        <Container wide>
          <div className="flex h-12 items-center justify-between gap-2 sm:h-[52px] sm:gap-4">
            {/* Slide Counter + Service Label */}
            <div className="flex min-w-0 items-center gap-2 text-[11px] sm:gap-3.5 sm:text-xs">
              <span className="shrink-0 font-semibold tracking-[0.12em] text-[var(--brand-gold-light)]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(heroSlides.length).padStart(2, '0')}
              </span>
              <span className="truncate font-medium text-white">{activeSlide.serviceLabel}</span>
              <span className="hidden text-white/65 lg:inline">
                · Illustrative service visuals
              </span>
            </div>

            {/* Compact Progress Bars + Accessible Pause/Play */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              <div
                role="group"
                aria-label="Select hero background slide"
                className="flex items-center gap-1 sm:gap-1.5"
              >
                {heroSlides.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Slide ${idx + 1}: ${slide.serviceLabel}`}
                      aria-pressed={isCurrent}
                      onClick={() => selectSlide(idx)}
                      className="group flex h-9 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span
                        className={cn(
                          'block h-[3px] rounded-full transition-all duration-300',
                          isCurrent
                            ? 'w-4 bg-[var(--brand-gold-light)] sm:w-8'
                            : 'w-2 bg-white/35 group-hover:bg-white/70 sm:w-4'
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label={userPaused ? 'Play background slideshow' : 'Pause background slideshow'}
                aria-pressed={userPaused}
                onClick={() => setUserPaused((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-white/30 bg-white/10 text-white transition-colors hover:border-white hover:bg-white/20"
              >
                {userPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
