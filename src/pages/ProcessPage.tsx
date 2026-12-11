import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { EngagementModelsSection } from '../sections/EngagementModelsSection';
import { FAQSection } from '../sections/FAQSection';
import { ProcessTimelineSection } from '../sections/ProcessTimelineSection';

export function ProcessPage() {
  return (
    <>
      <PageMeta
        title="Working Process & Engagement Models"
        description="Discover how projects move from discovery and strategy to execution, analysis and continuous optimization."
        path="/process"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="Clear Process, Predictable Collaboration"
            description="From initial discovery to measurable optimization, every step is designed around clarity and practical business progress."
            align="left"
          />
        </div>
      </section>

      <ProcessTimelineSection />
      <EngagementModelsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
