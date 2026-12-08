'use client';

import { useState } from 'react';
import type { HomeFaqItem } from '@/data/faqs';
import { FAQAccordionItem } from '@/components/faq/FAQAccordionItem';

interface FAQAccordionProps {
  items: HomeFaqItem[];
}

/**
 * Single-open-at-a-time accessible FAQ accordion (first item open by default,
 * all items collapsible).
 */
export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <FAQAccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
        />
      ))}
    </div>
  );
}
