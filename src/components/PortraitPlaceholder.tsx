import { UserRound } from 'lucide-react';
import { brandConfig } from '../config/brand';

interface PortraitPlaceholderProps {
  compact?: boolean;
  roleLabel?: string;
}

/**
 * Displays a verified founder portrait when `brandConfig.portraitImageUrl` is set,
 * or a clean, clearly labeled replaceable portrait frame without fabricating a photo.
 */
export function PortraitPlaceholder({
  compact = false,
  roleLabel = 'Founder',
}: PortraitPlaceholderProps) {
  if (brandConfig.portraitImageUrl) {
    return (
      <div className="surface-card overflow-hidden rounded-2xl p-2">
        <img
          src={brandConfig.portraitImageUrl}
          alt={`${brandConfig.ownerName} — ${roleLabel}, ${brandConfig.brandName}`}
          className={`w-full rounded-xl object-cover ${compact ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`surface-card relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-dashed border-[#54A5FF]/35 bg-[#0B1D35] p-6 text-center ${
        compact ? 'min-h-[220px]' : 'min-h-[300px]'
      }`}
      aria-label={`Replaceable portrait placeholder for ${brandConfig.ownerName}`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-agency-grid opacity-55"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#54A5FF]/35 bg-[#102642] text-[#54A5FF]">
          <UserRound className="h-10 w-10" aria-hidden="true" />
        </div>
        <p className="mt-4 font-display text-lg font-bold text-white">{brandConfig.ownerName}</p>
        <p className="mt-1 text-xs font-medium text-[#54A5FF]">
          {roleLabel} — {brandConfig.brandName}
        </p>
        <span className="mt-4 inline-flex items-center rounded-full border border-[#54A5FF]/25 bg-[#071426]/80 px-3 py-1 text-[11px] font-medium text-[#A9B8CC]">
          Portrait Image Placeholder — Replace in src/config/brand.ts
        </span>
      </div>
    </div>
  );
}
