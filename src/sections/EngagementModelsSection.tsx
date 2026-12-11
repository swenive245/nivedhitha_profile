import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { engagementModels } from '../data/engagement';
import { SectionHeading } from '../components/SectionHeading';

export function EngagementModelsSection() {
  return (
    <section
      className="border-y border-[#54A5FF]/12 bg-[#0B1D35]/70 py-16 sm:py-20"
      aria-labelledby="engagement-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engagement Models"
          title="Flexible Ways to Partner With Us"
          description="Choose a focused one-time build or ongoing monthly partnership tailored to your roadmap."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {engagementModels.map((model) => (
            <article
              key={model.id}
              className="surface-card flex flex-col justify-between rounded-3xl p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-white">{model.title}</h3>
                  <span className="rounded-full border border-[#54A5FF]/35 bg-[#071426] px-3 py-1 text-xs font-semibold text-[#54A5FF]">
                    {model.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A9B8CC]">{model.summary}</p>
                <p className="mt-3 rounded-xl border border-[#54A5FF]/15 bg-[#071426]/80 px-4 py-3 text-xs leading-relaxed text-[#A9B8CC]">
                  <strong className="font-semibold text-white">Best suited for:</strong>{' '}
                  {model.idealFor}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {model.includedItems.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#2878FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-[#54A5FF]/15 pt-5">
                <p className="text-sm font-semibold text-[#54A5FF]">{model.pricingNote}</p>
                <Link
                  to={`/contact?service=${encodeURIComponent(model.title)}`}
                  className="btn-primary-gradient mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white sm:w-auto"
                >
                  <span>{model.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
