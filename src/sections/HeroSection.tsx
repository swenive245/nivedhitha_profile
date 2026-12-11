import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe2, ShieldCheck } from 'lucide-react';
import { brandConfig } from '../config/brand';
import { HeroVisual } from '../components/HeroVisual';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#54A5FF]/12 bg-[#071426] pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-agency-grid opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#2878FF]/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#54A5FF]/35 bg-[#102642] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#54A5FF]">
              {brandConfig.heroEyebrow}
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {brandConfig.heroHeadline}
            </h1>

            <p className="mt-4 text-sm font-semibold tracking-wide text-[#22D3EE]">
              {brandConfig.tagline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A9B8CC] sm:text-lg">
              {brandConfig.heroSupportingCopy}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/contact"
                className="btn-primary-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white"
              >
                <span>{brandConfig.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#54A5FF]/35 bg-[#0B1D35] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#102642]"
              >
                <span>{brandConfig.secondaryCtaLabel}</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#54A5FF]/15 pt-6 text-xs text-[#A9B8CC]">
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
                <span>{brandConfig.location}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>AI • Analytics • Digital Marketing • Software</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
