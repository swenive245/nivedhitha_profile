import { Activity, BarChart3, Bot, Code2, Cpu, Megaphone } from 'lucide-react';

/**
 * Abstract Vectarise Analytics ecosystem visualization featuring
 * intelligence trajectories, AI automation, data analytics, digital growth,
 * and modern software engineering nodes.
 */
export function HeroVisual() {
  const pillars = [
    { label: 'AI & Agents', sub: 'Workflows & Agentic AI', icon: Bot },
    { label: 'Data & BI', sub: 'Dashboards & Insights', icon: BarChart3 },
    { label: 'Digital Growth', sub: 'SEO, Google & Meta Ads', icon: Megaphone },
    { label: 'Web & Software', sub: 'Custom Apps & Platforms', icon: Code2 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-radial from-[#2878FF]/20 via-[#0B1D35]/0 to-transparent blur-2xl"
        aria-hidden="true"
      />

      <div className="surface-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#54A5FF]/15 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2878FF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#17345A]" />
            <span className="ml-2 text-xs font-medium text-[#A9B8CC]">
              Vectarise Intelligence Stack
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#54A5FF]/30 bg-[#071426] px-2.5 py-0.5 text-[11px] font-semibold text-[#54A5FF]">
            <Cpu className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
            <span>Technology + Growth</span>
          </span>
        </div>

        {/* Conceptual Analytics & Growth Trajectory */}
        <div className="mt-5 rounded-2xl border border-[#54A5FF]/15 bg-[#071426]/90 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Connected Growth Architecture
            </span>
            <Activity className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          </div>

          <div className="my-3">
            <svg
              viewBox="0 0 360 110"
              className="h-24 w-full"
              role="img"
              aria-label="Conceptual digital technology, analytics and business growth trajectory"
            >
              <defs>
                <linearGradient id="vecHeroFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2878FF" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#2878FF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="vecHeroStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#54A5FF" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
              </defs>
              <g stroke="#54A5FF" strokeOpacity="0.12" strokeWidth="1">
                <line x1="0" y1="26" x2="360" y2="26" />
                <line x1="0" y1="54" x2="360" y2="54" />
                <line x1="0" y1="82" x2="360" y2="82" />
              </g>
              <path
                d="M 8 96 C 72 90, 118 68, 174 58 C 228 48, 282 28, 350 14 L 350 104 L 8 104 Z"
                fill="url(#vecHeroFill)"
              />
              <path
                d="M 8 96 C 72 90, 118 68, 174 58 C 228 48, 282 28, 350 14"
                fill="none"
                stroke="url(#vecHeroStroke)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="98" cy="76" r="4.5" fill="#071426" stroke="#54A5FF" strokeWidth="2.5" />
              <circle cx="218" cy="48" r="4.5" fill="#071426" stroke="#22D3EE" strokeWidth="2.5" />
              <circle cx="350" cy="14" r="5.5" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* 4 Core Company Pillars */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.label}
                className="rounded-xl border border-[#54A5FF]/15 bg-[#071426]/85 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#54A5FF]/25 bg-[#102642] text-[#22D3EE]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-white">{pillar.label}</span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#A9B8CC]">{pillar.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
