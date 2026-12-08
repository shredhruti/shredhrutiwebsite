import Link from 'next/link';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata = createPageMetadata({
  title: 'Contact Shre Dhruti Agency',
  description:
    'Contact Rekha Pandre to discuss promotional staffing, brand activations and event requirements.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
        eyebrow="Contact Us"
        title="Let's start a conversation."
        description="Tell us about your brand, upcoming campaign or staffing requirements."
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-[12px] border border-[#E4DFD4] bg-[#FAF8F2] p-6 sm:p-8">
                <SectionEyebrow>Direct Contact</SectionEyebrow>
                <h2 className="mt-3 font-editorial text-2xl font-medium text-[#17231E]">
                  {siteConfig.founderName}
                </h2>
                <p className="mt-1 text-sm text-[#65736B]">{siteConfig.founderTitle}</p>

                <div className="mt-6 space-y-2 border-t border-[#E4DFD4] pt-5 text-sm">
                  <a
                    href={siteConfig.phoneHref}
                    className="flex min-h-[44px] items-center gap-3 font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#917221]" aria-hidden="true" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-h-[44px] items-center gap-3 font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#917221]" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>

                <p className="mt-5 border-t border-[#E4DFD4] pt-5 text-xs leading-relaxed text-[#65736B]">
                  Use the form to prepare a formatted email locally in your browser. Nothing is
                  stored on this website.
                </p>

                <div className="mt-4">
                  <Link
                    href="/request-a-quote"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#06452F] hover:text-[#917221]"
                  >
                    <span>Need a Campaign Quote?</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
