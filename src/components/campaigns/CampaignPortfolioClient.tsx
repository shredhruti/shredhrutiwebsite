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
        className="flex flex-wrap gap-2 border-b border-[var(--border-default)] pb-6"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          aria-pressed={selectedCategory === 'All'}
          className={cn(
            'min-h-[44px] rounded-[var(--radius-md)] border px-4 py-2 text-sm font-medium transition-colors',
            selectedCategory === 'All'
              ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
              : 'border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--brand-primary)]'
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
                'min-h-[44px] rounded-[var(--radius-md)] border px-4 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                  : 'border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--brand-primary)]'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--background-warm)] p-10 text-center">
          <p className="font-editorial text-xl text-[var(--text-heading)]">
            No campaigns match this filter.
          </p>
          <div className="mt-5">
            <Button type="button" variant="secondary" onClick={() => setSelectedCategory('All')}>
              View All Campaigns
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((campaign) => (
            <CampaignCard key={campaign.slug} campaign={campaign} variant="compact" />
          ))}
        </div>
      )}
    </div>
  );
}
