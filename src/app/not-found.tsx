import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';

export default function NotFound() {
  return (
    <section className="bg-[#FAF8F2] py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-2xl">
          <SectionEyebrow>404 — Page Not Found</SectionEyebrow>
          <h1 className="mt-3 font-editorial text-[clamp(2rem,3.5vw,3.2rem)] font-medium leading-[1.12] text-[#17231E]">
            This page seems to have stepped away.
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#65736B]">
            The page may have moved or no longer be available. Explore our services or return to the
            homepage.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="/" variant="primary">
              Back to Home
            </Button>
            <Button href="/services" variant="secondary">
              Explore Services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
