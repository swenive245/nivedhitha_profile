import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Server,
  Wallet,
} from 'lucide-react';
import type { PortfolioLabel, PortfolioPreviewTheme, PortfolioProject } from '../data/portfolio';

interface PortfolioCardProps {
  project: PortfolioProject;
}

const labelStyles: Record<
  PortfolioLabel,
  { badge: string; dot?: string; cardRing: string }
> = {
  'Live Client Project': {
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    dot: 'bg-emerald-400',
    cardRing: 'ring-1 ring-emerald-400/20',
  },
  'Personal Project': {
    badge: 'border-[#54A5FF]/45 bg-[#2878FF]/18 text-[#93C5FD]',
    dot: 'bg-[#54A5FF]',
    cardRing: 'ring-1 ring-[#2878FF]/25',
  },
  'Concept Project': {
    badge: 'border-amber-400/35 bg-amber-400/10 text-amber-200',
    cardRing: '',
  },
  'Demonstration Project': {
    badge: 'border-amber-400/35 bg-amber-400/10 text-amber-200',
    cardRing: '',
  },
};

function getThemeMeta(theme: PortfolioPreviewTheme) {
  switch (theme) {
    case 'live-ecommerce':
      return { tag: 'live client storefront', Icon: Globe, accent: 'text-emerald-300' };
    case 'local-automation':
      return { tag: 'local ai & automation', Icon: Cpu, accent: 'text-[#54A5FF]' };
    case 'local-income':
      return { tag: 'local income tracking', Icon: Wallet, accent: 'text-[#54A5FF]' };
    default:
      return { tag: `${theme.replace('-', ' ')} blueprint`, Icon: Layers, accent: 'text-[#54A5FF]' };
  }
}

function ProjectPreviewHeader({ theme }: { theme: PortfolioPreviewTheme }) {
  const { tag, Icon, accent } = getThemeMeta(theme);

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#54A5FF]/15 bg-[#071426] p-4">
      <div className="pointer-events-none absolute inset-0 bg-agency-grid opacity-55" aria-hidden="true" />
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#54A5FF]" />
          <span className="h-2 w-2 rounded-full bg-[#2878FF]/70" />
          <span className="h-2 w-2 rounded-full bg-[#17345A]" />
        </div>
        <span className={`text-[10px] font-semibold uppercase tracking-widest ${accent}`}>
          {tag}
        </span>
      </div>

      <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
        <div className="col-span-2 space-y-1.5 rounded-lg border border-[#54A5FF]/15 bg-[#0B1D35] p-2.5">
          <div className="h-2 w-3/4 rounded bg-[#54A5FF]/40" />
          <div className="h-1.5 w-full rounded bg-[#A9B8CC]/20" />
          <div className="h-1.5 w-5/6 rounded bg-[#A9B8CC]/15" />
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-[#2878FF]/25 bg-[#102642] p-2">
          <Icon className={`h-4 w-4 ${accent}`} aria-hidden="true" />
          <div className="h-1.5 w-full rounded bg-[#2878FF]/55" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioCard({ project }: PortfolioCardProps) {
  const style = labelStyles[project.label];
  const categoryBadges =
    project.categories && project.categories.length > 0
      ? project.categories
      : [project.category];

  return (
    <article
      className={`surface-card flex h-full flex-col justify-between rounded-2xl p-6 ${style.cardRing}`}
    >
      <div>
        <ProjectPreviewHeader theme={project.previewTheme} />

        <div className="mt-5 flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {categoryBadges.map((cat) => (
              <span
                key={cat}
                className="rounded-md border border-[#54A5FF]/20 bg-[#071426]/80 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#54A5FF]"
              >
                {cat}
              </span>
            ))}
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
          >
            {style.dot && (
              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
            )}
            <span>{project.label}</span>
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

      <div className="mt-6 space-y-3 border-t border-[#54A5FF]/15 pt-4">
        {project.externalUrl ? (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
          >
            <span>{project.externalLabel ?? 'View Live Project'}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : project.availabilityStatus ? (
          <div className="inline-flex w-full items-center gap-2 rounded-xl border border-[#54A5FF]/20 bg-[#071426]/85 px-3.5 py-2 text-xs font-medium text-[#A9B8CC]">
            <Server className="h-3.5 w-3.5 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <span>{project.availabilityStatus}</span>
          </div>
        ) : null}

        <div>
          <Link
            to={`/contact?service=${encodeURIComponent(project.category)}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#54A5FF] transition-colors hover:text-white"
          >
            <span>Discuss a similar project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
