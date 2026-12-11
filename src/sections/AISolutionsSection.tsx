import { Link } from 'react-router-dom';
import { ArrowRight, Bot, CheckCircle2, Sparkles } from 'lucide-react';
import { aiSolutionsList } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';

export function AISolutionsSection() {
  return (
    <section
      className="border-y border-[#54A5FF]/12 bg-[#0B1D35]/65 py-16 sm:py-20"
      aria-labelledby="ai-solutions-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AI & Automation Solutions"
          title="Agentic Workflows & Practical Business Automation"
          description="From custom AI assistants and automated document pipelines to solution concepts like AgentSDR and OpenOutreach—built around practical business workflows."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {aiSolutionsList.map((solution) => (
            <article
              key={solution.id}
              className="surface-card flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#071426] text-[#22D3EE]">
                    {solution.status === 'Solution Concept' ? (
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Bot className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                      solution.status === 'Solution Concept'
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                        : 'border-[#54A5FF]/40 bg-[#2878FF]/15 text-[#93C5FD]'
                    }`}
                  >
                    {solution.status}
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
                  {solution.category}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  {solution.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A9B8CC]">
                  {solution.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#54A5FF]/15 pt-4">
                  {solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-[#A9B8CC]">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#54A5FF]/15 pt-4">
                <Link
                  to="/contact?service=AI%20and%20Automation"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#54A5FF] transition-colors hover:text-white"
                >
                  <span>Discuss AI &amp; Automation</span>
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
