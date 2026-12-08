import Link from 'next/link';
import { ArrowUpRight, MessageSquare } from 'lucide-react';

/**
 * Compact client assistance panel connecting visitors to the contact page.
 */
export function ClientAssistancePanel() {
  return (
    <div className="rounded-[10px] border border-[#E4E4DF] bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <span
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] bg-[#FAF9F6] text-[#917221]"
          aria-hidden="true"
        >
          <MessageSquare className="h-5 w-5" strokeWidth={1.65} />
        </span>

        <div className="min-w-0">
          <h3 className="font-editorial text-[20px] font-medium leading-snug text-[#17231E]">
            Still have questions?
          </h3>
          <p className="mt-1 text-[14.5px] leading-relaxed text-[#65736B]">
            We&apos;re here to discuss your campaign requirements.
          </p>
          <div className="mt-3">
            <Link
              href="/contact"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-[#06452F] transition-colors hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
