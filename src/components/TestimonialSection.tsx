import { Quote } from 'lucide-react';
import { brandConfig } from '../config/brand';
import { testimonialsConfig } from '../data/testimonials';
import { SectionHeading } from './SectionHeading';

/**
 * Ready-to-enable Testimonials Section.
 * Remains completely hidden until `testimonialsConfig.enabled` is true
 * and genuine client reviews exist in `src/data/testimonials.ts`.
 */
export function TestimonialSection() {
  if (!testimonialsConfig.enabled || testimonialsConfig.items.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="What Clients Say"
          description={`Verified feedback from businesses ${brandConfig.brandName} has worked with.`}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsConfig.items.map((item) => (
            <blockquote
              key={item.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-[#54A5FF]" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-white">“{item.quote}”</p>
              </div>
              <footer className="mt-6 border-t border-[#54A5FF]/15 pt-4 text-xs">
                <p className="font-semibold text-white">{item.clientName}</p>
                <p className="mt-0.5 text-[#A9B8CC]">
                  {item.roleOrBusiness}
                  {item.location ? ` • ${item.location}` : ''}
                </p>
                <p className="mt-1 text-[#54A5FF]">{item.serviceUsed}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
