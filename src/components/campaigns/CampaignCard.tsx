import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CampaignItem } from '@/types';

interface CampaignCardProps {
  campaign: CampaignItem;
  variant?: 'editorial' | 'compact';
}

export function CampaignCard({ campaign, variant = 'editorial' }: CampaignCardProps) {
  if (campaign.imageSrc) {
    return (
      <Link
        href={`/campaigns/${campaign.slug}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[var(--border-default)] bg-[var(--background-warm)]">
          <Image
            src={campaign.imageSrc}
            alt={campaign.imageAlt ?? campaign.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{ objectPosition: campaign.imagePosition ?? '50% 25%' }}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="mt-3.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-accent)]">
              {campaign.category}
            </p>
            <h3 className="mt-1 font-editorial text-[22px] font-medium leading-snug text-[var(--brand-primary)] transition-colors duration-200 group-hover:text-[var(--brand-secondary)] lg:text-[24px]">
              {campaign.brand}
            </h3>
            <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {variant === 'editorial' ? campaign.shortTitle : campaign.objective}
            </p>
          </div>

          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </Link>
    );
  }

  // Intentional editorial text-only fallback when no approved photo is available
  return (
    <Link
      href={`/campaigns/${campaign.slug}`}
      className="group flex flex-col justify-between rounded-[10px] border border-[var(--border-default)] bg-[var(--background-warm)] p-6 transition-colors duration-200 hover:border-[var(--brand-gold)] hover:bg-white"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-accent)]">
            {campaign.category}
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--brand-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-3.5 font-editorial text-[22px] font-medium text-[var(--brand-primary)] group-hover:text-[var(--brand-secondary)]">
          {campaign.brand}
        </h3>
        <p className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
          {campaign.shortTitle}
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {campaign.contribution}
        </p>
      </div>

      <p className="mt-5 border-t border-[var(--border-default)] pt-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
        View Case Study
      </p>
    </Link>
  );
}
