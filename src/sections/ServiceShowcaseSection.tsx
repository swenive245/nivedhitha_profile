import { useState } from 'react';
import { serviceShowcaseItems } from '../data/showcase';
import { SectionHeading } from '../components/SectionHeading';
import { ShowcaseCard } from '../components/ShowcaseCard';

export function ServiceShowcaseSection() {
  const [activeId, setActiveId] = useState(serviceShowcaseItems[0].id);
  const activeItem =
    serviceShowcaseItems.find((item) => item.id === activeId) ?? serviceShowcaseItems[0];

  return (
    <section
      className="border-y border-[#54A5FF]/12 bg-[#0B1D35]/65 py-16 sm:py-20"
      aria-labelledby="capability-showcase-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Execution Blueprint"
          title="Inside the Campaigns & Experiences I Build"
          description="Explore how Meta Ads placements, Google Ads structures, conversion-ready websites and bilingual Tamil & English voice production come together."
        />

        <div
          role="tablist"
          aria-label="Service capability previews"
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {serviceShowcaseItems.map((item) => {
            const isActive = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-[#2878FF] text-white shadow-sm'
                    : 'border border-[#54A5FF]/25 bg-[#071426] text-[#A9B8CC] hover:border-[#54A5FF]/55 hover:text-white'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <ShowcaseCard item={activeItem} />
        </div>
      </div>
    </section>
  );
}
