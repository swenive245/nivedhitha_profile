import { useState } from 'react';
import { Info } from 'lucide-react';
import { portfolioProjects, type PortfolioCategory } from '../data/portfolio';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { PortfolioCard } from '../components/PortfolioCard';
import { SectionHeading } from '../components/SectionHeading';

const filterCategories: ('All' | PortfolioCategory)[] = [
  'All',
  'Business Website',
  'E-Commerce',
  'Web Application',
  'Personal Software',
  'Meta Ads',
  'Google Ads',
  'SEO Audit',
  'Marketing Analytics',
];

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortfolioCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? portfolioProjects
      : portfolioProjects.filter(
          (p) => p.category === selectedCategory || p.categories?.includes(selectedCategory)
        );

  return (
    <>
      <PageMeta
        title="Portfolio — Client Work, Personal Software & Blueprints"
        description="Explore live client work, locally hosted personal software projects, and concept/demonstration frameworks across websites, e-commerce, SEO, paid ads and analytics."
        path="/portfolio"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio & Work"
            title="Live Projects, Personal Software & Blueprints"
            description="A transparent showcase spanning deployed client work, locally hosted software tools and illustrative marketing frameworks."
            align="left"
          />

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#54A5FF]/25 bg-[#0B1D35] p-4 text-xs leading-relaxed text-[#A9B8CC]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-white">Transparency Note:</strong> Each entry
              is explicitly labeled by type:{' '}
              <span className="font-medium text-emerald-200">Live Client Project</span> represents a
              deployed client website,{' '}
              <span className="font-medium text-[#93C5FD]">Personal Project</span> denotes locally
              developed software (available to demo on request), and{' '}
              <span className="font-medium text-amber-200">Concept Project</span> /{' '}
              <span className="font-medium text-amber-200">Demonstration Project</span> represent
              illustrative capability frameworks. No client testimonials, revenue, traffic,
              advertising performance or business metrics are fabricated.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {filterCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#2878FF] text-white'
                      : 'border border-[#54A5FF]/25 bg-[#0B1D35] text-[#A9B8CC] hover:border-[#54A5FF]/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
