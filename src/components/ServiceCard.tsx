import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  FileText,
  Globe,
  Megaphone,
  Mic,
  Search,
  Target,
} from 'lucide-react';
import type { ServiceIconName, ServiceItem } from '../data/services';

const iconMap: Record<ServiceIconName, typeof Search> = {
  megaphone: Megaphone,
  bot: Bot,
  barChart3: BarChart3,
  code2: Code2,
  search: Search,
  target: Target,
  fileText: FileText,
  globe: Globe,
  mic: Mic,
};

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  const Icon = iconMap[service.icon];
  const visibleSubServices = compact ? service.subServices.slice(0, 5) : service.subServices;

  return (
    <article
      id={service.id}
      className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#54A5FF]/30 bg-[#071426] text-[#22D3EE]">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap justify-end gap-1.5">
            {service.badge && (
              <span className="rounded-full border border-[#54A5FF]/35 bg-[#071426] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#54A5FF]">
                {service.badge}
              </span>
            )}
            <span className="rounded-full border border-white/15 bg-[#0B1D35] px-2.5 py-1 text-[10px] font-medium text-[#A9B8CC]">
              {service.maturity}
            </span>
          </div>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white">{service.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A9B8CC]">{service.summary}</p>

        <p className="mt-3 text-xs font-medium text-[#54A5FF]">{service.outcome}</p>

        <ul className="mt-5 space-y-2 border-t border-[#54A5FF]/15 pt-4">
          {visibleSubServices.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-[#A9B8CC]">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2878FF]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
          {compact && service.subServices.length > 5 && (
            <li className="pt-1 text-xs font-medium text-[#54A5FF]">
              +{service.subServices.length - 5} more capabilities
            </li>
          )}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#54A5FF]/30 bg-[#071426] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#17345A]"
        >
          <span>Discuss {service.shortTitle}</span>
          <ArrowRight className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
