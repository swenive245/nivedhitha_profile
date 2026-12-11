import { faqItems } from '../data/faqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { SectionHeading } from '../components/SectionHeading';

export function FAQSection() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clear Answers Before We Begin"
          description="Honest, practical answers to common questions about services, timelines, pricing and collaboration."
        />

        <div className="mt-10">
          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
