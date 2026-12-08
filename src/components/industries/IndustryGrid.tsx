import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { industriesData } from '@/data/industries';
import { IndustryIcon } from '@/components/industries/IndustryIcon';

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
    title: 'Electronics & Appliances',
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
    title: 'Real Estate & Communities',
    supportingText: 'Residential activations',
  },
};

/**
 * Clean 3-column architectural sector directory with full untruncated titles,
 * hairline dividers, and direct links to each industry page.
 */
export function IndustryGrid() {
  return (
    <div className="border-y border-[#DCD6C6]">
      <div className="grid grid-cols-1 divide-y divide-[#E5E0D3] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
        {industriesData.map((industry, index) => {
          const display = ecosystemDisplayMap[industry.slug];
          const title = display?.title ?? industry.title;
          const supportingText = display?.supportingText ?? industry.possibilities.join(' · ');

          return (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group relative flex items-center justify-between gap-4 border-b border-[#E5E0D3] bg-transparent px-4 py-5 transition-colors duration-200 last:border-b-0 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-6 lg:[&:nth-last-child(-n+3)]:border-b-0"
            >
              {/* Thin top champagne-gold accent on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C6A13B] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div className="flex min-w-0 items-center gap-3.5">
                <span className="font-editorial text-[16px] font-medium tabular-nums text-[#7A5E14] transition-colors group-hover:text-[#06452F]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <IndustryIcon slug={industry.slug} />

                <div className="min-w-0">
                  <h3 className="text-[15.5px] font-semibold leading-snug text-[#17231E] transition-colors group-hover:text-[#06452F] sm:text-[16px]">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-[#35443C]">
                    {supportingText}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#06452F]/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06452F]"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
