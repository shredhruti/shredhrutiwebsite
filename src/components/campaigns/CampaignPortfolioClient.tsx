'use client';

import { useState } from 'react';
import type { CampaignCategory, CampaignItem } from '@/types';
import { CampaignCard } from './CampaignCard';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface CampaignPortfolioClientProps {
  campaigns: CampaignItem[];
  categories: CampaignCategory[];
}

export function CampaignPortfolioClient({
  campaigns,
  categories,
}: CampaignPortfolioClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CampaignCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? campaigns
      : campaigns.filter((c) => c.category === selectedCategory);

  return (
    <div>
      {/* Accessible Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter campaigns by category"
        className="flex flex-wrap gap-2 border-b border-[#E3E2DA] pb-5"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          aria-pressed={selectedCategory === 'All'}
          className={cn(
            'min-h-[42px] rounded-full border px-4 py-1.5 text-[13.5px] font-semibold transition-colors',
            selectedCategory === 'All'
              ? 'border-[#06452F] bg-[#06452F] text-[#FAF8F2]'
              : 'border-[#DCD6C6] bg-[#FAF9F5] text-[#17231E] hover:border-[#06452F]'
          )}
        >
          All Campaigns ({campaigns.length})
        </button>
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={cn(
                'min-h-[42px] rounded-full border px-4 py-1.5 text-[13.5px] font-semibold transition-colors',
                isActive
                  ? 'border-[#06452F] bg-[#06452F] text-[#FAF8F2]'
                  : 'border-[#DCD6C6] bg-[#FAF9F5] text-[#17231E] hover:border-[#06452F]'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-7 rounded-2xl border border-[#E3E2DA] bg-[#FAF9F5] p-8 text-center">
          <p className="font-editorial text-xl text-[#17231E]">
            No campaigns match this filter.
          </p>
          <div className="mt-4">
            <Button type="button" variant="secondary" onClick={() => setSelectedCategory('All')}>
              View All Campaigns
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-7 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((campaign) => (
            <CampaignCard key={campaign.slug} campaign={campaign} variant="compact" />
          ))}
        </div>
      )}
    </div>
  );
}
