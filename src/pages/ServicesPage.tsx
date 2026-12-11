import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { AISolutionsSection } from '../sections/AISolutionsSection';
import { EngagementModelsSection } from '../sections/EngagementModelsSection';
import { FAQSection } from '../sections/FAQSection';
import { ServiceShowcaseSection } from '../sections/ServiceShowcaseSection';
import { ServicesOverviewSection } from '../sections/ServicesOverviewSection';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Solutions & Services"
        description={`Explore Digital Marketing, Artificial Intelligence & Automation, Data & Analytics, and Web & Software Development services by ${brandConfig.brandName}.`}
        path="/services"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Solutions & Services"
            title="Technology, AI, Analytics & Digital Growth Solutions"
            description="Modular capabilities designed to help businesses acquire customers, understand performance data, automate workflows and ship reliable web software."
            align="left"
          />
        </div>
      </section>

      <ServicesOverviewSection compact={false} includeAddOn />
      <AISolutionsSection />
      <ServiceShowcaseSection />
      <EngagementModelsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
