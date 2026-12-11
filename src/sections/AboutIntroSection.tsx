import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2 } from 'lucide-react';
import { brandConfig } from '../config/brand';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';

interface AboutIntroSectionProps {
  expanded?: boolean;
}

const companyApproachPillars = [
  'Understanding business challenges before selecting tools',
  'Designing practical technology solutions tailored to operations',
  'Using AI and automation to improve productivity',
  'Applying analytics to support better decisions',
  'Building digital experiences that generate measurable business value',
];

export function AboutIntroSection({ expanded = false }: AboutIntroSectionProps) {
  const primaryFounder = brandConfig.founders[0];

  return (
    <section className="py-16 sm:py-20" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <PortraitPlaceholder roleLabel={primaryFounder?.role ?? 'Founder'} />
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#54A5FF]/30 bg-[#102642] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#54A5FF]">
              About {brandConfig.brandName}
            </span>

            <h2
              id="about-heading"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {brandConfig.tagline}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#A9B8CC]">
              <p>
                {brandConfig.brandName} is a technology and digital solutions company focused on
                helping businesses make smarter decisions, build stronger digital experiences and
                automate their operations.
              </p>
              <p>{brandConfig.supportingStatement}</p>
              {expanded && (
                <p>
                  Founded by {brandConfig.ownerName}, our company bridges digital marketing, data
                  analytics, artificial intelligence and custom software engineering for clients in
                  India and worldwide—without inflated agency layers or unrealistic claims.
                </p>
              )}
            </div>

            <ul className="mt-6 space-y-2.5">
              {companyApproachPillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-2.5 text-sm text-white">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#54A5FF]/20 bg-[#0B1D35] px-4 py-2.5 text-xs font-medium text-[#A9B8CC]">
                <Globe2 className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
                <span>{brandConfig.location}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#54A5FF]/20 bg-[#0B1D35] px-4 py-2.5 text-xs font-medium text-white">
                <span>
                  Founder: <strong className="text-[#54A5FF]">{brandConfig.ownerName}</strong>
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="btn-primary-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
              >
                <span>{brandConfig.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {!expanded && (
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#54A5FF]/35 bg-[#0B1D35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#102642]"
                >
                  <span>About {brandConfig.brandName}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
