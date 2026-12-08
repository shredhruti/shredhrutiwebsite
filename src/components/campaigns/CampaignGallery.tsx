'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Expand, X } from 'lucide-react';
import type { CampaignGalleryImage } from '@/types';

interface CampaignGalleryProps {
  images: CampaignGalleryImage[];
  brand: string;
}

export function CampaignGallery({ images, brand }: CampaignGalleryProps) {
  const [selected, setSelected] = useState<CampaignGalleryImage | null>(null);

  useEffect(() => {
    if (!selected) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelected(null);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  if (images.length === 0) return null;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        {images.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            onClick={() => setSelected(img)}
            aria-label={`View full size photo: ${img.alt}`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[var(--border-default)] bg-[var(--background-warm)] text-left focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectPosition: img.position ?? '50% 25%' }}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-black/60 text-white backdrop-blur-xs transition-colors group-hover:bg-[var(--brand-primary)]">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${brand} campaign photograph`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[12px] bg-white p-3 shadow-2xl sm:p-4"
          >
            <button
              type="button"
              aria-label="Close photograph lightbox"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[var(--brand-primary)] shadow-md hover:bg-[var(--background-warm)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[var(--background-warm)]">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">{selected.alt}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
