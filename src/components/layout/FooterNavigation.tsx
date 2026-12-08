import { footerLinks } from '@/data/navigation';
import { FooterNavigationGroup } from '@/components/layout/FooterNavigationGroup';

/**
 * Three structured navigation groups covering Explore Our Agency, Our Services,
 * and Enquiries & Information.
 */
export function FooterNavigation() {
  return (
    <>
      <FooterNavigationGroup
        id="agency"
        title="Explore Our Agency"
        links={footerLinks.company}
      />
      <FooterNavigationGroup
        id="services"
        title="Our Services"
        links={footerLinks.services}
      />
      <FooterNavigationGroup
        id="enquiries"
        title="Enquiries & Information"
        links={footerLinks.support}
      />
    </>
  );
}
