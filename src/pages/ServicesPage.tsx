import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { EngagementModelsSection } from '../sections/EngagementModelsSection';
import { FAQSection } from '../sections/FAQSection';
import { ServiceShowcaseSection } from '../sections/ServiceShowcaseSection';
import { ServicesOverviewSection } from '../sections/ServicesOverviewSection';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Digital Marketing & Website Services"
        description={`Explore SEO, Google Ads, Meta Ads, Content Marketing, Website Design & Development, and Lead Generation & Analytics by ${brandConfig.brandName}.`}
        path="/services"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="End-to-End Digital Marketing & Website Services"
            description="Every service is structured around real business outcomes—stronger visibility, relevant traffic, qualified enquiries and dependable tracking."
            align="left"
          />
        </div>
      </section>

      <ServicesOverviewSection compact={false} includeAddOn />
      <ServiceShowcaseSection />
      <EngagementModelsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
