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
  'AI Automation',
  'Financial Analytics',
  'Financial Management',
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
        title="Portfolio: Live Client Work, Software & Blueprints"
        description="View Vectarise Analytics projects including HoneyBee Learning (live e-commerce platform), BPS Expense Tracker, BPS Income, and digital marketing & analytics blueprints."
        path="/portfolio"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]}
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio & Work"
            title="Live Projects, Personal Software & Blueprints"
            description="A clear look at deployed client work, locally developed software tools and illustrative marketing or analytics demonstrations."
            align="left"
          />

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#54A5FF]/25 bg-[#0B1D35] p-4 text-xs leading-relaxed text-[#A9B8CC]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-white">Transparency Note:</strong> Projects
              featured below are a combination of{' '}
              <span className="font-medium text-emerald-200">Live Client Project</span> (real
              deployed client website),{' '}
              <span className="font-medium text-[#93C5FD]">Personal Project</span> (locally hosted
              software where public demonstrations are not currently available),{' '}
              <span className="font-medium text-amber-200">Demonstration Project</span>, and{' '}
              <span className="font-medium text-amber-200">Concept Project</span> frameworks. We
              never fabricate client testimonials, revenue, traffic, advertising performance or
              business metrics.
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
