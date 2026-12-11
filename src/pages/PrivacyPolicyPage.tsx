import { brandConfig, resolveSiteOrigin } from '../config/brand';
import { PageMeta } from '../components/PageMeta';

export function PrivacyPolicyPage() {
  const siteOrigin = resolveSiteOrigin();

  return (
    <>
      <PageMeta
        title="Privacy Policy (Draft)"
        description={`Draft privacy policy notice for ${brandConfig.brandName} (${siteOrigin}).`}
        path="/privacy-policy"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
            Draft Placeholder Policy
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#A9B8CC]">
            Applies to: <strong className="text-white">{brandConfig.brandName}</strong> (
            {siteOrigin})
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A9B8CC]">
            <p>
              This page is a placeholder privacy policy template provided during website setup.
              Before launching commercial campaigns or collecting client enquiries, review and
              adapt this notice to match your actual form provider, analytics configuration and
              applicable regional regulations.
            </p>

            <div>
              <h2 className="font-display text-lg font-bold text-white">1. Enquiry Information</h2>
              <p className="mt-2">
                When a visitor submits an enquiry through a configured contact integration, details
                such as name, business email, phone/WhatsApp number and project notes are used by{' '}
                {brandConfig.brandName} solely to respond to the enquiry and discuss potential
                services.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-white">
                2. Analytics &amp; Optional Cookies
              </h2>
              <p className="mt-2">
                Optional analytics or advertising scripts (such as Google Analytics 4 or Meta
                Pixel) are not loaded unless configured with valid IDs and explicitly accepted via
                the cookie consent prompt.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-white">3. Contact</h2>
              <p className="mt-2">
                For questions regarding this draft policy, contact{' '}
                {brandConfig.contact.email || brandConfig.contact.emailPlaceholder}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
