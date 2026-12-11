import { Globe2, Lightbulb, Sparkles, Target } from 'lucide-react';
import { brandConfig } from '../config/brand';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { AboutIntroSection } from '../sections/AboutIntroSection';
import { WhyChooseMeSection } from '../sections/WhyChooseMeSection';

const skillAreas = [
  {
    title: 'Search & Organic Growth',
    items: ['Technical & On-Page SEO', 'Keyword & Intent Mapping', 'Local Search Visibility', 'Content Optimization'],
    icon: Target,
  },
  {
    title: 'Performance Advertising',
    items: ['Google Search & Display Ads', 'Meta Ads (Facebook & Instagram)', 'Audience & Placement Strategy', 'Conversion Tracking'],
    icon: Sparkles,
  },
  {
    title: 'Websites & Content',
    items: ['Responsive Business Websites', 'WordPress & Shopify Builds', 'Landing Pages & Copywriting', 'Tamil & English Voice Over'],
    icon: Lightbulb,
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title={`About ${brandConfig.ownerName}`}
        description={`Learn about ${brandConfig.ownerName}, ${brandConfig.designation} based in India and serving clients worldwide.`}
        path="/about"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Personal Brand & Philosophy"
            title={`About ${brandConfig.brandName}`}
            description="Independent digital marketing consultancy focused on clarity, sustainable growth and personal accountability."
            align="left"
          />
        </div>
      </section>

      <AboutIntroSection expanded />

      <section className="border-t border-[#54A5FF]/12 bg-[#0B1D35]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Skills Overview"
            title="Core Capabilities Across Strategy, Traffic & Web"
            description="A practical combination of search, paid advertising, content and website execution designed to work together."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {skillAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.title} className="surface-card rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#54A5FF]/30 bg-[#071426] text-[#54A5FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{area.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#A9B8CC]">
                    {area.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="surface-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <Globe2 className="mt-1 h-6 w-6 shrink-0 text-[#54A5FF]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Based in India — Collaborating Worldwide
                </h3>
                <p className="mt-1 text-sm text-[#A9B8CC]">
                  Supporting local businesses across India as well as international clients with
                  structured remote collaboration and clear communication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseMeSection />
      <CTASection />
    </>
  );
}
