import { Link } from 'react-router-dom';
import { brandConfig } from '../config/brand';

interface LogoProps {
  compact?: boolean;
  onClick?: () => void;
}

export function Logo({ compact = false, onClick }: LogoProps) {
  const initial = brandConfig.ownerName.trim().charAt(0).toUpperCase() || 'N';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-3 focus-visible:rounded-lg"
      aria-label={`${brandConfig.brandName} — Home`}
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#54A5FF]/35 bg-[#102642] shadow-sm transition-colors group-hover:border-[#54A5FF]/70">
        <span className="font-display text-lg font-extrabold tracking-tight text-white">
          {initial}
        </span>
        <span
          className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#2878FF] ring-2 ring-[#071426]"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm font-extrabold tracking-[0.12em] text-white sm:text-base">
          {brandConfig.brandShortName}
        </span>
        {!compact && (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-[#A9B8CC]">
            {brandConfig.brandSubtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
