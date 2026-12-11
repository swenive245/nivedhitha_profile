import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { TestimonialSection } from '../components/TestimonialSection';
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
        description="Turning Technology & Intelligence into Business Growth. Vectarise Analytics provides SEO, Google Ads, Meta Ads, AI automation, data analytics, and custom web software for businesses in India and worldwide."
        path="/"
        keywords={[
          'Vectarise Analytics',
          'digital marketing agency India',
          'SEO services',
          'Google Ads management',
          'Meta Ads agency',
          'AI workflow automation',
          'business intelligence dashboards',
          'custom web application development',
        ]}
      />
      <HeroSection />
      <AboutIntroSection />
      <ServicesOverviewSection compact />
      <PortfolioPreviewSection />
      <WhyChooseMeSection />
      <ProcessTimelineSection />
      <TestimonialSection />
      <CTASection />
    </>
  );
}
