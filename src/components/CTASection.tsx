import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { brandConfig, getWhatsAppHref } from '../config/brand';

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function CTASection({
  title = "Let's Build Smarter Digital & Technology Solutions Together",
  description = `Whether your business needs AI workflow automation, analytics dashboards, digital marketing or custom software engineering, let's discuss practical next steps with ${brandConfig.brandName}.`,
  primaryLabel = brandConfig.primaryCtaLabel,
  primaryTo = '/contact',
}: CTASectionProps) {
  const whatsappHref = getWhatsAppHref();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 bg-agency-grid opacity-45"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#54A5FF]/30 bg-[#071426] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#54A5FF]">
              Start a Conversation
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A9B8CC] sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to={primaryTo}
                className="btn-primary-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white sm:w-auto"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#54A5FF]/35 bg-[#071426] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#102642] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              ) : (
                <Link
                  to="/services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#54A5FF]/35 bg-[#071426] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#102642] sm:w-auto"
                >
                  <span>{brandConfig.secondaryCtaLabel}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
