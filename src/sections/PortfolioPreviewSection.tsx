import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { portfolioProjects } from '../data/portfolio';
import { PortfolioCard } from '../components/PortfolioCard';
import { SectionHeading } from '../components/SectionHeading';

export function PortfolioPreviewSection() {
  const featuredProjects = portfolioProjects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-16 sm:py-20" aria-labelledby="portfolio-preview-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio & Demonstrations"
          title="Concept & Demonstration Projects"
          description="Transparent sample builds and campaign blueprints demonstrating how websites, SEO audits, paid ads and analytics are structured. All illustrative work is clearly labeled."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl border border-[#54A5FF]/35 bg-[#0B1D35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#54A5FF]/70 hover:bg-[#102642]"
          >
            <span>Explore All Demonstration Projects</span>
            <ArrowRight className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
