import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { clientLogoMarks, clientsData } from '@/data/clients';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Button } from '@/components/ui/Button';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Esteemed Clients & Campaign Brands | Shre Dhruti Agency',
  description: 'Explore the brands featured in our supplied promotional campaign portfolio.',
  path: '/clients',
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Esteemed Clients' }]}
        eyebrow="Campaign Brands"
        title="Brands. Experiences. Connections."
        description="Our campaign portfolio spans a range of sectors and promotional environments. Explore the approved brand marks and associated case studies below."
      >
        <Button href="/campaigns" variant="primary">
          Explore Our Work
        </Button>
      </PageHero>

      {/* Complete Static Approved Logo Wall */}
      <section className="border-b border-[#E3E2DA] bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <SectionEyebrow>Brands in Our Portfolio</SectionEyebrow>
          <h2 className="mt-2.5 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
            Approved brand associations
          </h2>

          <div className="mt-6 overflow-hidden rounded-[12px] border border-[#E3E2DA] bg-[#E3E2DA]">
            <div className="grid grid-cols-2 gap-px sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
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

                if (brand.campaignSlug) {
                  return (
                    <Link
                      key={brand.name}
                      href={`/campaigns/${brand.campaignSlug}`}
                      aria-label={`${brand.name} — View campaign case study`}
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
            </div>
          </div>

          <p className="mt-5 text-[13.5px] leading-relaxed text-[#65736B]">
            <strong className="font-semibold text-[#17231E]">Editorial Note:</strong> The brands
            listed reflect our supplied campaign portfolio. Direct versus subcontracted engagement
            terms and official logo usage permissions are subject to client confirmation prior to
            public launch.
          </p>
        </Container>
      </section>

      {/* Case Study Directory */}
      <section className="bg-[#FAF9F5] py-10 sm:py-12 lg:py-14">
        <Container>
          <SectionEyebrow>Campaign Associations</SectionEyebrow>
          <h2 className="mt-2.5 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
            Explore case studies by brand
          </h2>

          <div className="mt-6 overflow-hidden rounded-[12px] border border-[#E3E2DA] bg-[#E3E2DA]">
            <div className="grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-3">
              {clientsData.map((client) => (
                <Link
                  key={client.campaignSlug}
                  href={`/campaigns/${client.campaignSlug}`}
                  className="group flex flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#FAF8F2]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#85681C]">
                        {client.sector}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#06452F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3.5 font-editorial text-[22px] font-medium text-[#17231E] group-hover:text-[#06452F]">
                      {client.name}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#65736B]">
                      {client.campaignSummary}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#E3E2DA] pt-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#06452F]">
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
