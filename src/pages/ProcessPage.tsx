import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { EngagementModelsSection } from '../sections/EngagementModelsSection';
import { FAQSection } from '../sections/FAQSection';
import { IndustriesSection } from '../sections/IndustriesSection';
import { ProcessTimelineSection } from '../sections/ProcessTimelineSection';

export function ProcessPage() {
  return (
    <>
      <PageMeta
        title="Our Approach & Engagement Models"
        description="Discover how Vectarise Analytics moves projects from discovery and strategy through engineering, analytics and continuous optimisation."
        path="/process"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="Clear Engineering & Growth Methodology"
            description="From initial business discovery to AI workflow deployment, analytics tracking and marketing optimisation, every step stays transparent."
            align="left"
          />
        </div>
      </section>

      <ProcessTimelineSection />
      <IndustriesSection />
      <EngagementModelsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
