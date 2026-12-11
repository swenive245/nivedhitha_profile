import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { brandConfig } from '../config/brand';
import type { ConsentChoice } from '../config/consent';

interface CookieConsentBannerProps {
  consent: ConsentChoice;
  onDecide: (choice: 'accepted' | 'declined') => void;
}

/**
 * Shown only when optional tracking IDs (GA4 / Meta Pixel) are configured
 * and the user has not yet chosen a preference.
 */
export function CookieConsentBanner({ consent, onDecide }: CookieConsentBannerProps) {
  const hasAnyTracker = Boolean(
    brandConfig.analytics.ga4MeasurementId || brandConfig.analytics.metaPixelId
  );

  if (!hasAnyTracker || consent !== null) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-3xl rounded-2xl border border-[#54A5FF]/35 bg-[#0B1D35]/95 p-4 shadow-2xl backdrop-blur-md sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-[#A9B8CC]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#54A5FF]" aria-hidden="true" />
          <p>
            This website uses optional analytics or marketing measurement cookies only with your
            consent. Review our{' '}
            <Link to="/privacy-policy" className="font-semibold text-white underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onDecide('declined')}
            className="rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-3.5 py-2 text-xs font-semibold text-[#A9B8CC] hover:text-white"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onDecide('accepted')}
            className="btn-primary-gradient rounded-xl px-4 py-2 text-xs font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
