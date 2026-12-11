import { Activity, Globe, Search, Share2, Target } from 'lucide-react';
import { PortraitPlaceholder } from './PortraitPlaceholder';

/**
 * Abstract digital marketing visualization featuring growth trajectories,
 * website wireframe, connected channels, and Nivedhitha's replaceable portrait frame.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Subtle ambient backdrop */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-radial from-[#2878FF]/18 via-[#0B1D35]/0 to-transparent blur-2xl"
        aria-hidden="true"
      />

      <div className="surface-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#54A5FF]/15 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#54A5FF]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2878FF]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#17345A]" />
            <span className="ml-2 text-xs font-medium text-[#A9B8CC]">
              Growth Architecture Blueprint
            </span>
          </div>
          <span className="rounded-full border border-[#54A5FF]/30 bg-[#071426] px-2.5 py-0.5 text-[11px] font-semibold text-[#54A5FF]">
            Strategy + Execution
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-12">
          {/* Left: Abstract Growth & Channel Graph */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#54A5FF]/15 bg-[#071426]/90 p-4 sm:col-span-7">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
                Growth Trajectory
              </span>
              <Activity className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
            </div>

            {/* Clean abstract SVG curve — purely conceptual, no fabricated numbers */}
            <div className="my-4">
              <svg
                viewBox="0 0 280 120"
                className="h-28 w-full"
                role="img"
                aria-label="Conceptual digital growth trajectory diagram"
              >
                <defs>
                  <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2878FF" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2878FF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <g stroke="#54A5FF" strokeOpacity="0.12" strokeWidth="1">
                  <line x1="0" y1="30" x2="280" y2="30" />
                  <line x1="0" y1="60" x2="280" y2="60" />
                  <line x1="0" y1="90" x2="280" y2="90" />
                </g>
                <path
                  d="M 8 102 C 55 96, 86 76, 128 68 C 170 60, 212 36, 272 16 L 272 114 L 8 114 Z"
                  fill="url(#heroCurveFill)"
                />
                <path
                  d="M 8 102 C 55 96, 86 76, 128 68 C 170 60, 212 36, 272 16"
                  fill="none"
                  stroke="#54A5FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="80" cy="82" r="4.5" fill="#071426" stroke="#54A5FF" strokeWidth="2.5" />
                <circle cx="172" cy="56" r="4.5" fill="#071426" stroke="#54A5FF" strokeWidth="2.5" />
                <circle cx="272" cy="16" r="5.5" fill="#2878FF" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl border border-[#54A5FF]/15 bg-[#0B1D35] px-3 py-2">
                <span className="flex items-center gap-1.5 font-semibold text-white">
                  <Search className="h-3.5 w-3.5 text-[#54A5FF]" aria-hidden="true" />
                  Search & SEO
                </span>
                <span className="mt-0.5 block text-[11px] text-[#A9B8CC]">Organic discovery</span>
              </div>
              <div className="rounded-xl border border-[#54A5FF]/15 bg-[#0B1D35] px-3 py-2">
                <span className="flex items-center gap-1.5 font-semibold text-white">
                  <Target className="h-3.5 w-3.5 text-[#54A5FF]" aria-hidden="true" />
                  Paid Reach
                </span>
                <span className="mt-0.5 block text-[11px] text-[#A9B8CC]">Google & Meta Ads</span>
              </div>
            </div>
          </div>

          {/* Right: Replaceable Portrait Frame */}
          <div className="sm:col-span-5">
            <PortraitPlaceholder compact />
          </div>
        </div>

        {/* Connected Channels Wireframe Bar */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-2xl border border-[#54A5FF]/15 bg-[#071426]/80 p-3 text-xs">
          <div className="flex items-center gap-2 text-[#A9B8CC]">
            <Globe className="h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <span className="truncate font-medium text-white">Modern Web</span>
          </div>
          <div className="flex items-center gap-2 text-[#A9B8CC]">
            <Share2 className="h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <span className="truncate font-medium text-white">Lead Funnels</span>
          </div>
          <div className="flex items-center gap-2 text-[#A9B8CC]">
            <Activity className="h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <span className="truncate font-medium text-white">Clear Tracking</span>
          </div>
        </div>
      </div>
    </div>
  );
}
