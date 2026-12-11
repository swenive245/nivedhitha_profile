import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { coreServices, specializedAddOnServices } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';

interface ServicesOverviewSectionProps {
  compact?: boolean;
  includeAddOn?: boolean;
}

export function ServicesOverviewSection({
  compact = false,
  includeAddOn = true,
}: ServicesOverviewSectionProps) {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="services-overview-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Modular Solutions Across Marketing, AI, Analytics & Software"
          description="We clearly distinguish established service offerings, custom engineering builds and emerging AI solution concepts—so you always know what is ready and what is tailored."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {coreServices.map((service) => (
            <ServiceCard key={service.id} service={service} compact={compact} />
          ))}
        </div>

        {includeAddOn && (
          <div className="mt-8">
            {specializedAddOnServices.map((service) => (
              <div
                key={service.id}
                className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="max-w-3xl">
                  <span className="inline-flex rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-200">
                    {service.badge || 'Creative Add-On'}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A9B8CC]">{service.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.subServices.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-lg border border-[#54A5FF]/15 bg-[#071426] px-2.5 py-1 text-xs text-[#A9B8CC]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent('Digital Marketing')}`}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#54A5FF]/35 bg-[#071426] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#102642]"
                >
                  <span>Enquire About Audio Production</span>
                  <ArrowRight className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {compact && (
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#54A5FF] hover:text-white"
            >
              <span>Explore full capabilities across all four divisions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
