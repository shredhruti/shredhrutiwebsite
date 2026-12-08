import { Container } from '@/components/ui/Container';

export default function Loading() {
  return (
    <section className="bg-[var(--background-warm)] py-24 md:py-32">
      <Container>
        <div role="status" aria-live="polite" className="mx-auto max-w-xl text-center">
          <div
            aria-hidden="true"
            className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-default)] border-t-[var(--brand-primary)]"
          />
          <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
            Loading content…
          </p>
        </div>
      </Container>
    </section>
  );
}
