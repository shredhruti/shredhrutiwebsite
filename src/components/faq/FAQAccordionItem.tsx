import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import type { HomeFaqItem } from '@/data/faqs';
import { cn } from '@/lib/utils';

interface FAQAccordionItemProps {
  item: HomeFaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * Single accessible FAQ accordion item with two-digit numbering, circular
 * plus/minus indicator, and refined champagne-gold active border.
 */
export function FAQAccordionItem({ item, isOpen, onToggle }: FAQAccordionItemProps) {
  const buttonId = `home-faq-btn-${item.id}`;
  const panelId = `home-faq-panel-${item.id}`;

  return (
    <div
      className={cn(
        'rounded-[10px] border bg-white transition-colors duration-250 motion-reduce:transition-none',
        isOpen ? 'border-[#C6A13B]' : 'border-[#E4E4DF] hover:border-[#C6A13B]/60'
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-5 sm:py-[18px]"
        >
          <span className="flex min-w-0 items-baseline gap-3 sm:gap-3.5">
            <span className="shrink-0 text-[11px] font-semibold tracking-[0.14em] text-[#917221] sm:text-[12px]">
              {item.number}
            </span>
            <span className="font-sans text-[16px] font-medium leading-snug text-[#17231E] sm:text-[17px]">
              {item.question}
            </span>
          </span>

          <span
            className={cn(
              'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-250 motion-reduce:transition-none',
              isOpen ? 'bg-[#06452F] text-white' : 'bg-[#F0EEE8] text-[#06452F]'
            )}
            aria-hidden="true"
          >
            {isOpen ? (
              <Minus className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Plus className="h-4 w-4" strokeWidth={2} />
            )}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="border-t border-[#E4E4DF]/70 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pl-[52px]"
      >
        <p className="text-[14.5px] leading-[1.65] text-[#65736B] sm:text-[15.5px]">
          {item.answerBeforeLink}
          {item.link ? (
            <Link
              href={item.link.href}
              className="font-semibold text-[#06452F] underline decoration-[#C6A13B]/60 underline-offset-4 transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {item.link.label}
            </Link>
          ) : null}
          {item.answerAfterLink}
        </p>
      </div>
    </div>
  );
}
