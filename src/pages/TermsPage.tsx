import { brandConfig } from '../config/brand';
import { PageMeta } from '../components/PageMeta';

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions (Draft)"
        description={`Draft terms and conditions notice for ${brandConfig.brandName}.`}
        path="/terms"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
            Draft Placeholder Terms
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[#A9B8CC]">
            Applies to: <strong className="text-white">{brandConfig.brandName}</strong>
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A9B8CC]">
            <p>
              This page contains placeholder terms and conditions intended for initial site setup.
              Final commercial engagements are governed by written project proposals, scopes of work
              and service agreements confirmed directly with clients.
            </p>

            <div>
              <h2 className="font-display text-lg font-bold text-white">
                1. Informational Content & Demonstrations
              </h2>
              <p className="mt-2">
                Any portfolio items labeled “Concept Project” or “Demonstration Project” and blog
                posts labeled “Sample Article” or “Draft Insight” are illustrative examples of
                capabilities rather than guarantees of future performance.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-white">
                2. Scope, Quotations & Deliverables
              </h2>
              <p className="mt-2">
                Project timelines, deliverables, payment terms and responsibilities are agreed in
                writing prior to commencing work on either One-Time Projects or Monthly Retainers.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-white">
                3. No Performance Guarantees
              </h2>
              <p className="mt-2">
                Digital marketing outcomes depend on market competition, offer quality, ad budgets
                and platform algorithms. Specific search engine rankings, lead counts or revenue
                outcomes cannot be guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
