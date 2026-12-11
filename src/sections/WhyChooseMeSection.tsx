import { ShieldCheck } from 'lucide-react';
import { whyChooseMePoints } from '../data/whyChooseMe';
import { SectionHeading } from '../components/SectionHeading';

export function WhyChooseMeSection() {
  return (
    <section
      className="border-y border-[#54A5FF]/12 bg-[#0B1D35]/70 py-16 sm:py-20"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Vectarise"
          title="Intelligent Solutions Backed by Practical Engineering"
          description="Vectarise Analytics combines technical execution, analytics discipline and transparent communication to build sustainable value for Indian and international businesses."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseMePoints.map((point, index) => (
            <div
              key={point.title}
              className={`surface-card rounded-2xl p-6 ${
                index === whyChooseMePoints.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#54A5FF]/30 bg-[#071426] text-[#22D3EE]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A9B8CC]">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
