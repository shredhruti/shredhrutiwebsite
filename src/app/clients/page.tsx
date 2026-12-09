import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { clientLogoMarks, clientsData } from '@/data/clients';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Esteemed Clients & Campaign Brands | Shre Dhruti Agency',
  description: 'Explore the brands featured in our supplied promotional campaign portfolio.',
  path: '/clients',
});

const partnershipHighlights = [
  { label: `${clientLogoMarks.length}+ Brands`, detail: 'Featured across retail, FMCG, auto & lifestyle' },
  { label: `${clientsData.length} Case Studies`, detail: 'Documented promotional & activation outcomes' },
  { label: 'Dedicated Teams', detail: 'Trained promoters, hosts & field supervisors' },
] as const;

export default function ClientsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Esteemed Clients' }]}
        eyebrow="Campaign Brands"
        title="Brands. Experiences. Connections."
        description="Our campaign portfolio spans a range of sectors and promotional environments. Explore the approved brand marks and associated case studies below."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Portfolio Trust Snapshot
            </p>
            <ul className="mt-3.5 divide-y divide-white/10">
              {partnershipHighlights.map((item) => (
                <li key={item.label} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#FAF8F2]">{item.label}</p>
                    <p className="text-[13px] leading-snug text-[#FAF8F2]/80">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Link
          href="/campaigns"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6"
        >
          <span>Explore Our Work</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/request-a-quote"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span>Partner With Us</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </PageHero>

      {/* Complete Static Approved Logo Wall (Zero Empty Cells) */}
      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <SectionEyebrow>Brands in Our Portfolio</SectionEyebrow>
          <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
            Approved brand associations
          </h2>

          <div className="mt-5 overflow-hidden rounded-2xl border border-[#DFD8C6] bg-[#DFD8C6]">
            <div className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-5">
              {clientLogoMarks.map((brand) => {
                const content = (
                  <div className="flex h-24 items-center justify-center bg-white px-5 py-4 transition-colors duration-200 group-hover:bg-[#FAF8F2]">
                    <Image
                      src={brand.logoSrc}
                      alt={brand.name}
                      width={180}
                      height={72}
                      className="max-h-11 w-auto object-contain"
                    />
                  </div>
                );

                const targetHref = brand.campaignSlug
                  ? `/campaigns/${brand.campaignSlug}`
                  : brand.href;

                if (targetHref) {
                  return (
                    <Link
                      key={brand.name}
                      href={targetHref}
                      aria-label={
                        brand.campaignSlug
                          ? `${brand.name} — View campaign case study`
                          : `${brand.name} — Explore campaign portfolio`
                      }
                      className="group block focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    >
                      {content}
                    </Link>
                  );
                }

                return (
                  <div key={brand.name} className="group">
                    {content}
                  </div>
                );
              })}

              {/* 15th architectural CTA tile so every row has zero dead grey cells */}
              <Link
                href="/request-a-quote"
                className="group col-span-2 flex h-24 items-center justify-center gap-2 bg-[#06452F] px-5 py-4 text-center text-[#FAF8F2] transition-colors duration-200 hover:bg-[#053725] sm:col-span-1"
              >
                <span className="text-[13.5px] font-semibold tracking-wide text-[#DFC47B]">
                  Your Brand Next
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#DFC47B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-relaxed text-[#2F3D36]">
            <strong className="font-semibold text-[#17231E]">Editorial Note:</strong> The brands
            listed reflect our supplied campaign portfolio. Direct versus subcontracted engagement
            terms and official logo usage permissions are subject to client confirmation prior to
            public launch.
          </p>
        </Container>
      </section>

      {/* Case Study Directory */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
        <Container>
          <SectionEyebrow>Campaign Associations</SectionEyebrow>
          <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
            Explore case studies by brand
          </h2>

          <div className="mt-5 overflow-hidden rounded-2xl border border-[#DFD8C6] bg-[#DFD8C6]">
            <div className="grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-3">
              {clientsData.map((client) => (
                <Link
                  key={client.campaignSlug}
                  href={`/campaigns/${client.campaignSlug}`}
                  className="group flex flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#FAF8F2]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A5E14]">
                        {client.sector}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#06452F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-editorial text-[22px] font-medium text-[#17231E] group-hover:text-[#06452F]">
                      {client.name}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#2F3D36]">
                      {client.campaignSummary}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E3E2DA] pt-3 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#06452F]">
                    View Case Study
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
