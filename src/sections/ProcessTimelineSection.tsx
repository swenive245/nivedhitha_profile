import { workingProcessSteps } from '../data/process';
import { SectionHeading } from '../components/SectionHeading';

export function ProcessTimelineSection() {
  return (
    <section
      className="border-y border-[#54A5FF]/12 bg-[#0B1D35]/65 py-16 sm:py-20"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Approach"
          title="How We Turn Challenges into Scalable Solutions"
          description="Every Vectarise Analytics engagement follows a transparent five-stage workflow—connecting discovery, strategy, engineering, analytics and continuous optimisation."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {workingProcessSteps.map((step) => (
            <div
              key={step.number}
              className="surface-card relative flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-[#54A5FF]">
                    {step.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-1 text-xs font-semibold text-[#54A5FF]">{step.tagline}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A9B8CC]">
                  {step.description}
                </p>
              </div>

              <ul className="mt-4 space-y-1 border-t border-[#54A5FF]/15 pt-3 text-[11px] text-[#A9B8CC]">
                {step.outputs.map((output) => (
                  <li key={output}>• {output}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
