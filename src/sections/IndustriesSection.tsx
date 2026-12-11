import { Building2, Globe, Rocket, ShoppingBag, Store, MapPin } from 'lucide-react';
import { industriesServed } from '../data/industries';
import { SectionHeading } from '../components/SectionHeading';

const industryIcons: Record<string, typeof Building2> = {
  'local-businesses': MapPin,
  'small-medium-businesses': Building2,
  'retail-service-businesses': Store,
  'ecommerce-brands': ShoppingBag,
  startups: Rocket,
  'international-businesses': Globe,
};

export function IndustriesSection() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries Served"
          title="Supporting Growing Organisations Across Sectors"
          description="Tailored AI, analytics, marketing and web solutions for Indian and international businesses."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesServed.map((industry) => {
            const Icon = industryIcons[industry.id] ?? Building2;
            return (
              <article key={industry.id} className="surface-card rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#54A5FF]/30 bg-[#071426] text-[#54A5FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {industry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B8CC]">{industry.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[#54A5FF]/15 pt-3.5 text-xs text-[#A9B8CC]">
                  {industry.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2878FF]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
