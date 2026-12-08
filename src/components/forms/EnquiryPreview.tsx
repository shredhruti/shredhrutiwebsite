'use client';

import { useState } from 'react';
import { Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { formMessages } from '@/lib/validation';
import type { PreparedEnquiry } from '@/lib/enquiry';
import { Button } from '@/components/ui/Button';

interface EnquiryPreviewProps {
  enquiry: PreparedEnquiry;
  onEdit: () => void;
}

export function EnquiryPreview({ enquiry, onEdit }: EnquiryPreviewProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  async function handleCopy() {
    const fullText = `Subject: ${enquiry.subject}\n\n${enquiry.body}`;
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(fullText);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Prepared Enquiry Message"
      className="rounded-[var(--radius-xl)] border border-[var(--brand-gold)] bg-[var(--background-warm)] p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-accent)]">
        Enquiry Ready to Send
      </p>
      <h2 className="mt-2 font-editorial text-2xl font-medium text-[var(--text-heading)]">
        Review &amp; Send Your Message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        {formMessages.reviewNotice}
      </p>

      <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Subject
        </p>
        <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{enquiry.subject}</p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Message Body
        </p>
        <pre className="mt-1.5 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--text-secondary)]">
          {enquiry.body}
        </pre>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button href={enquiry.mailtoHref} external variant="primary">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Open Email App</span>
        </Button>

        <Button type="button" variant="secondary" onClick={handleCopy}>
          {copyStatus === 'copied' ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Copy Enquiry</span>
        </Button>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-sm font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--brand-primary)] hover:underline"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Edit Details</span>
        </button>
      </div>

      {copyStatus === 'copied' ? (
        <p role="status" className="mt-3 text-sm font-medium text-[var(--brand-primary)]">
          {formMessages.copySuccess}
        </p>
      ) : null}
      {copyStatus === 'error' ? (
        <p role="alert" className="mt-3 text-sm font-medium text-[#8B2626]">
          {formMessages.copyFailure}
        </p>
      ) : null}
    </div>
  );
}
