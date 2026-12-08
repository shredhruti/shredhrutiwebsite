'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { industriesData } from '@/data/industries';
import { IndustryIcon } from '@/components/industries/IndustryIcon';
import { cn } from '@/lib/utils';

const ecosystemDisplayMap: Record<string, { title: string; supportingText: string }> = {
  'fmcg-consumer-goods': {
    title: 'FMCG & Consumer Goods',
    supportingText: 'Sampling & product engagement',
  },
  'retail-shopping-malls': {
    title: 'Retail & Shopping Malls',
    supportingText: 'In-store brand experiences',
  },
  'food-beverages': {
    title: 'Food & Beverages',
    supportingText: 'Sampling & promotions',
  },
  automobile: {
    title: 'Automotive',
    supportingText: 'Showcases & product launches',
  },
  education: {
    title: 'Education',
    supportingText: 'Admissions & parent outreach',
  },
  'healthcare-wellness': {
    title: 'Healthcare & Wellness',
    supportingText: 'Product awareness & engagement',
  },
  'jewellery-fashion': {
    title: 'Jewellery & Fashion',
    supportingText: 'Retail & lifestyle activations',
  },
  'ecommerce-quick-commerce': {
    title: 'E-commerce & Quick Commerce',
    supportingText: 'Offers & community outreach',
  },
  'electronics-appliances': {
    title: 'Consumer Electronics & Appliances',
    supportingText: 'Product & store promotions',
  },
  'sports-entertainment': {
    title: 'Sports & Entertainment',
    supportingText: 'Live hosting & engagement',
  },
  'corporate-events': {
    title: 'Corporate Events',
    supportingText: 'Professional event personnel',
  },
  'real-estate-communities': {
    title: 'Real Estate & Residential Communities',
    supportingText: 'Residential activations',
  },
};

/**
 * Interactive split-screen Industry Explorer:
 * Left: Deep-emerald spotlight detailing the active sector's capabilities & brand proof.
 * Right: Clean 2-column architectural index across all 12 industries.
 */
export function IndustryGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = industriesData[activeIndex] ?? industriesData[0];
  if (!activeIndustry) return null;
  const activeDisplay = ecosystemDisplayMap[activeIndustry.slug];
  const activeTitle = activeDisplay?.title ?? activeIndustry.title;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
      {/* Left: Deep-Emerald Featured Sector Spotlight */}
      <div className="lg:col-span-5">
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#C6A13B]/30 bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] p-6 text-[#FAF8F2] shadow-[0_24px_60px_rgba(6,69,47,0.16)] sm:p-8">
          {/* Subtle gold ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.18)_0%,transparent_70%)]"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B]">
                Sector {String(activeIndex + 1).padStart(2, '0')} / 12
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FAF8F2]/75">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C6A13B]" />
                Tailored Activations
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3.5">
              <div className="rounded-xl bg-white/95 p-1 shadow-sm">
                <IndustryIcon slug={activeIndustry.slug} />
              </div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DFC47B]">
                {activeDisplay?.supportingText ?? activeIndustry.possibilities[0]}
              </p>
            </div>

            <h3 className="mt-4 font-editorial text-[26px] font-medium leading-[1.18] text-[#FAF8F2] sm:text-[30px]">
              {activeTitle}
            </h3>

            <p className="mt-3 text-[15px] leading-[1.68] text-[#FAF8F2]/80 sm:text-[15.5px]">
              {activeIndustry.overview}
            </p>

            {/* Capabilities Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {activeIndustry.possibilities.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A13B]/35 bg-white/8 px-3.5 py-1.5 text-[12px] font-medium text-[#FAF8F2]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#DFC47B]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* Demonstrated Brand Proof (when available) */}
            {activeIndustry.hasDemonstratedWork && activeIndustry.portfolioContext ? (
              <p className="mt-5 border-l-2 border-[#C6A13B]/70 pl-3.5 text-[13px] leading-relaxed text-[#DFC47B]/95">
                {activeIndustry.portfolioContext}
              </p>
            ) : null}
          </div>

          <div className="relative z-10 mt-7 border-t border-white/12 pt-5">
            <Link
              href={`/industries/${activeIndustry.slug}`}
              className="group inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto"
            >
              <span>Explore {activeTitle}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Right: Interactive 2-Column Editorial Sector Index */}
      <div className="lg:col-span-7">
        <div
          role="listbox"
          aria-label="Select an industry sector to inspect"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3"
        >
          {industriesData.map((industry, index) => {
            const display = ecosystemDisplayMap[industry.slug];
            const title = display?.title ?? industry.title;
            const isActive = index === activeIndex;

            return (
              <button
                key={industry.slug}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  'group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
                  isActive
                    ? 'border-[#C6A13B]/70 bg-white shadow-[0_10px_24px_rgba(6,69,47,0.07)]'
                    : 'border-[#E6E1D5] bg-white/75 hover:border-[#C6A13B]/45 hover:bg-white'
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      'font-editorial text-[15px] font-medium tabular-nums transition-colors',
                      isActive ? 'text-[#917221]' : 'text-[#65736B]/75 group-hover:text-[#917221]'
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <p
                      className={cn(
                        'truncate text-[14.5px] font-semibold transition-colors sm:text-[15px]',
                        isActive ? 'text-[#06452F]' : 'text-[#17231E] group-hover:text-[#06452F]'
                      )}
                    >
                      {title}
                    </p>
                    <p className="truncate text-[12px] text-[#65736B]">
                      {display?.supportingText ?? industry.possibilities.join(' · ')}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={cn(
                    'h-4 w-4 shrink-0 transition-all duration-200',
                    isActive
                      ? 'translate-x-0.5 -translate-y-0.5 text-[#917221]'
                      : 'text-[#65736B]/55 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06452F]'
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
