import { industriesData } from '@/data/industries';
import { IndustryTile } from '@/components/industries/IndustryTile';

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
 * Unified 4×3 architectural grid sharing delicate 1px borders across all 12 industries.
 */
export function IndustryGrid() {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[#E3E2DA] bg-[#E3E2DA]">
      <div className="grid grid-cols-1 gap-px min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {industriesData.map((industry) => {
          const display = ecosystemDisplayMap[industry.slug];
          return (
            <IndustryTile
              key={industry.slug}
              slug={industry.slug}
              title={display?.title ?? industry.title}
              supportingText={display?.supportingText ?? industry.possibilities.join(' · ')}
            />
          );
        })}
      </div>
    </div>
  );
}
