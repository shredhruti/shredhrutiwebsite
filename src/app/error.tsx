'use client';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[#FAF8F2] py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl">
          <SectionEyebrow>Application Notice</SectionEyebrow>
          <h1 className="mt-3 font-editorial text-[clamp(1.875rem,3vw,2.75rem)] font-medium leading-[1.15] text-[#17231E]">
            Something went wrong.
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#65736B]">Please try again.</p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button type="button" variant="primary" onClick={reset}>
              Try Again
            </Button>
            <Button href="/" variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
