import { Link } from 'react-router-dom';
import { brandConfig } from '../config/brand';

interface LogoProps {
  compact?: boolean;
  variant?: 'dark' | 'light';
  onClick?: () => void;
}

/**
 * Custom geometric SVG brand mark + wordmark for Vectarise Analytics.
 * Displays `VECTARISE` prominently with `ANALYTICS` as a secondary label,
 * readable across sizes and adaptable to both dark and light surfaces.
 */
export function Logo({ compact = false, variant = 'dark', onClick }: LogoProps) {
  const isLightSurface = variant === 'light';
  const primaryText = isLightSurface ? 'text-[#071426]' : 'text-white';
  const secondaryText = isLightSurface ? 'text-[#1E4B8F]' : 'text-[#54A5FF]';
  const badgeSurface = isLightSurface
    ? 'border-[#2878FF]/30 bg-[#EEF5FF]'
    : 'border-[#54A5FF]/35 bg-[#0B1D35]';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-3 focus-visible:rounded-lg"
      aria-label={`${brandConfig.brandName} — Home`}
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm transition-colors group-hover:border-[#22D3EE]/70 ${badgeSurface}`}
      >
        <svg
          viewBox="0 0 36 36"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vectariseMarkGrad" x1="5" y1="6" x2="31" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#54A5FF" />
              <stop offset="55%" stopColor="#2878FF" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path
            d="M6 8.5L16.8 28.5H19.2L30 8.5H24.6L18 21.1L11.4 8.5H6Z"
            fill="url(#vectariseMarkGrad)"
          />
          <path
            d="M14.5 13L18 7.5H28.5"
            stroke={isLightSurface ? '#071426' : '#FFFFFF'}
            strokeOpacity="0.85"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="7.5" r="2.2" fill="#22D3EE" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-sm font-extrabold tracking-[0.16em] sm:text-base ${primaryText}`}
        >
          {brandConfig.brandShortName}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-bold uppercase tracking-[0.28em] ${secondaryText}`}
          >
            {brandConfig.brandSubtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
