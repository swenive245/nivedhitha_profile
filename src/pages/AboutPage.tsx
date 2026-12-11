import { BarChart3, Bot, Code2, Globe2, Megaphone } from 'lucide-react';
import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';
import { SectionHeading } from '../components/SectionHeading';
import { AboutIntroSection } from '../sections/AboutIntroSection';
import { WhyChooseMeSection } from '../sections/WhyChooseMeSection';

const companyPillars = [
  {
    title: 'Digital Marketing',
    items: ['Search Engine Optimization (SEO)', 'Google Ads & Meta Ads', 'Content & Social Marketing', 'Lead Generation & Optimisation'],
    icon: Megaphone,
  },
  {
    title: 'AI & Automation',
    items: ['AI Agent Development', 'Agentic AI Solutions', 'Sales & Outreach Concepts', 'Business Process Automation'],
    icon: Bot,
  },
  {
    title: 'Data & Analytics',
    items: ['Business Intelligence', 'Reporting & Dashboards', 'Data Visualization', 'Predictive & Custom Analytics'],
    icon: BarChart3,
  },
  {
    title: 'Web & Software',
    items: ['Business & E-commerce Websites', 'Custom Web Applications', 'Internal Business Tools', 'SaaS & Software Integration'],
    icon: Code2,
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title={`About ${brandConfig.brandName} | Technology, AI & Digital Growth Company`}
        description={`${brandConfig.brandName} is a technology and digital solutions company led by ${brandConfig.ownerName}, helping Indian and international businesses build stronger digital systems, analytics and automation.`}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About Us"
            title={`About ${brandConfig.brandName}`}
            description="A modern technology, AI, analytics and digital solutions company serving businesses in India and worldwide."
            align="left"
          />
        </div>
      </section>

      <AboutIntroSection expanded />

      {/* Four Company Capability Pillars */}
      <section className="border-t border-[#54A5FF]/12 bg-[#0B1D35]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Company Capabilities"
            title="Four Integrated Disciplines Under One Roof"
            description="We bring together digital marketing, artificial intelligence, analytics and software engineering so technology choices directly support business outcomes."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="surface-card rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#54A5FF]/30 bg-[#071426] text-[#22D3EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#A9B8CC]">
                    {pillar.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 sm:py-20" aria-labelledby="founders-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Founders"
            description="Meet the leadership guiding strategy, client partnerships and technical execution at Vectarise Analytics."
            align="left"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {brandConfig.founders.map((founder) => (
              <article
                key={founder.name}
                className="surface-card grid gap-6 rounded-3xl p-6 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <PortraitPlaceholder compact roleLabel={founder.role} />
                </div>
                <div className="sm:col-span-7">
                  <span className="inline-flex rounded-full border border-[#54A5FF]/35 bg-[#071426] px-3 py-1 text-xs font-semibold text-[#54A5FF]">
                    {founder.role}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {founder.name} – {founder.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A9B8CC]">
                    {founder.bioPlaceholder}
                  </p>
                </div>
              </article>
            ))}

            <div className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#54A5FF]/30 bg-[#071426] text-[#54A5FF]">
                  <Globe2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Built in India — Serving Clients Worldwide
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A9B8CC]">
                  {brandConfig.brandName} collaborates with domestic and international organisations
                  across digital marketing, business intelligence, AI automation and custom web
                  software. Founder profiles and additional co-founder details can be updated
                  anytime in <code className="text-white">src/config/brand.ts</code>.
                </p>
              </div>
              <p className="mt-6 border-t border-[#54A5FF]/15 pt-4 text-xs font-medium text-[#54A5FF]">
                {brandConfig.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseMeSection />
      <CTASection />
    </>
  );
}
