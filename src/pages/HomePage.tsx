import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { TestimonialSection } from '../components/TestimonialSection';
import { AISolutionsSection } from '../sections/AISolutionsSection';
import { AboutIntroSection } from '../sections/AboutIntroSection';
import { HeroSection } from '../sections/HeroSection';
import { PortfolioPreviewSection } from '../sections/PortfolioPreviewSection';
import { ProcessTimelineSection } from '../sections/ProcessTimelineSection';
import { ServicesOverviewSection } from '../sections/ServicesOverviewSection';
import { WhyChooseMeSection } from '../sections/WhyChooseMeSection';

export function HomePage() {
  return (
    <>
      <PageMeta
        title={`${brandConfig.brandName} | AI, Analytics & Digital Solutions`}
        description={brandConfig.supportingStatement}
        path="/"
      />
      <HeroSection />
      <AboutIntroSection />
      <ServicesOverviewSection compact />
      <AISolutionsSection />
      <PortfolioPreviewSection />
      <WhyChooseMeSection />
      <ProcessTimelineSection />
      <TestimonialSection />
      <CTASection />
    </>
  );
}
