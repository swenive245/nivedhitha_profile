import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { TestimonialSection } from '../components/TestimonialSection';
import { AboutIntroSection } from '../sections/AboutIntroSection';
import { EngagementModelsSection } from '../sections/EngagementModelsSection';
import { FAQSection } from '../sections/FAQSection';
import { HeroSection } from '../sections/HeroSection';
import { IndustriesSection } from '../sections/IndustriesSection';
import { PortfolioPreviewSection } from '../sections/PortfolioPreviewSection';
import { ProcessTimelineSection } from '../sections/ProcessTimelineSection';
import { ServiceShowcaseSection } from '../sections/ServiceShowcaseSection';
import { ServicesOverviewSection } from '../sections/ServicesOverviewSection';
import { WhyChooseMeSection } from '../sections/WhyChooseMeSection';

export function HomePage() {
  return (
    <>
      <PageMeta
        title={`${brandConfig.brandName} | ${brandConfig.designation}`}
        description={brandConfig.supportingStatement}
        path="/"
      />
      <HeroSection />
      <ServicesOverviewSection compact />
      <ServiceShowcaseSection />
      <AboutIntroSection />
      <WhyChooseMeSection />
      <PortfolioPreviewSection />
      <ProcessTimelineSection />
      <IndustriesSection />
      <EngagementModelsSection />
      <TestimonialSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
