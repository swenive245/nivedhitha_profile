import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layers } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';

interface PortfolioCardProps {
  project: PortfolioProject;
}

function ProjectPreviewHeader({ theme }: { theme: PortfolioProject['previewTheme'] }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#54A5FF]/15 bg-[#071426] p-4">
      <div className="pointer-events-none absolute inset-0 bg-agency-grid opacity-55" aria-hidden="true" />
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#54A5FF]" />
          <span className="h-2 w-2 rounded-full bg-[#2878FF]/70" />
          <span className="h-2 w-2 rounded-full bg-[#17345A]" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#54A5FF]">
          {theme.replace('-', ' ')} blueprint
        </span>
      </div>

      <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
        <div className="col-span-2 space-y-1.5 rounded-lg border border-[#54A5FF]/15 bg-[#0B1D35] p-2.5">
          <div className="h-2 w-3/4 rounded bg-[#54A5FF]/40" />
          <div className="h-1.5 w-full rounded bg-[#A9B8CC]/20" />
          <div className="h-1.5 w-5/6 rounded bg-[#A9B8CC]/15" />
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-[#2878FF]/25 bg-[#102642] p-2">
          <Layers className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
          <div className="h-1.5 w-full rounded bg-[#2878FF]/55" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <ProjectPreviewHeader theme={project.previewTheme} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
            {project.category}
          </span>
          <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
            {project.label}
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A9B8CC]">{project.summary}</p>

        <p className="mt-3 rounded-xl border border-[#54A5FF]/12 bg-[#071426]/65 px-3.5 py-2.5 text-xs leading-relaxed text-[#A9B8CC]">
          <strong className="font-semibold text-white">Objective:</strong> {project.objective}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.deliverables.map((deliverable) => (
            <li key={deliverable} className="flex items-start gap-2 text-xs text-[#A9B8CC]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#54A5FF]" aria-hidden="true" />
              <span>{deliverable}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-[#54A5FF]/15 pt-4">
        <Link
          to={`/contact?service=${encodeURIComponent(project.category)}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#54A5FF] transition-colors hover:text-white"
        >
          <span>Discuss a similar project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
