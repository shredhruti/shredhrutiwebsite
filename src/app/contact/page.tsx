import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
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

const nextSteps = [
  { step: '01', title: 'Requirement Review', detail: 'We review your venue, dates, and manpower count.' },
  { step: '02', title: 'Staffing & Briefing', detail: 'Matched brand promoters, hosts, and lead supervisors.' },
  { step: '03', title: 'On-Ground Launch', detail: 'Disciplined execution with active field coordination.' },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
        eyebrow="Contact Us"
        title="Let's start a conversation."
        description="Tell us about your brand, upcoming campaign or staffing requirements."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Direct Channels
            </p>
            <div className="mt-3.5 space-y-2.5">
              <a
                href={siteConfig.phoneHref}
                className="flex min-h-[44px] items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-[14.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-h-[44px] items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-[14.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>
        }
      />

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-10">
        <Container>
          <div className="grid gap-7 lg:grid-cols-12 lg:items-start lg:gap-9">
            <div className="space-y-4 lg:col-span-5">
              {/* Direct Contact Card */}
              <div className="rounded-2xl border border-[#DFD7C2] bg-[#FAF8F2] p-6">
                <SectionEyebrow>Direct Contact</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[24px] font-medium text-[#17231E]">
                  {siteConfig.founderName}
                </h2>
                <p className="mt-0.5 text-[14px] font-medium text-[#35443C]">
                  {siteConfig.founderTitle}
                </p>

                <div className="mt-4 space-y-2 border-t border-[#E4DFD4] pt-4 text-[14.5px]">
                  <a
                    href={siteConfig.phoneHref}
                    className="flex min-h-[40px] items-center gap-3 font-semibold text-[#06452F] transition-colors hover:text-[#7A5E14]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7A5E14]" aria-hidden="true" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-h-[40px] items-center gap-3 font-semibold text-[#06452F] transition-colors hover:text-[#7A5E14]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#7A5E14]" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                  <div className="flex min-h-[36px] items-center gap-3 text-[13.5px] font-medium text-[#2F3D36]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#7A5E14]" aria-hidden="true" />
                    <span>Coordinating activations &amp; staffing across India</span>
                  </div>
                </div>
              </div>

              {/* What Happens Next Card (Fills left column cleanly) */}
              <div className="rounded-2xl border border-[#DFD8C6] bg-[#FAF9F5] p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5E14]">
                  What Happens Next
                </p>
                <ol className="mt-3.5 space-y-3">
                  {nextSteps.map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="mt-0.5 font-editorial text-[15px] font-semibold tabular-nums text-[#7A5E14]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-[#17231E]">{item.title}</p>
                        <p className="text-[13.5px] leading-snug text-[#2F3D36]">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Quote Switcher Card */}
              <div className="rounded-2xl border border-[#06452F]/20 bg-[#06452F] p-5 text-[#FAF8F2]">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DFC47B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#FAF8F2]">
                      Need a detailed staffing quotation?
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#FAF8F2]/85">
                      Share campaign dates, cities, and promoter headcount for a tailored quote.
                    </p>
                    <Link
                      href="/request-a-quote"
                      className="group mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#DFC47B] transition-colors hover:text-white"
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
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
