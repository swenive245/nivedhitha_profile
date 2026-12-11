import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Globe2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { brandConfig, getTelHref, getWhatsAppHref, resolveSiteOrigin } from '../config/brand';
import { ContactForm } from '../components/ContactForm';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { InstagramIcon, LinkedInIcon } from '../components/SocialIcons';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const whatsappHref = getWhatsAppHref();
  const telHref = getTelHref();
  const siteOrigin = resolveSiteOrigin();
  const hasSocialLinks = Boolean(brandConfig.contact.linkedinUrl || brandConfig.contact.instagramUrl);

  return (
    <>
      <PageMeta
        title="Contact Vectarise Analytics | Start a Digital, AI or Analytics Project"
        description={`Contact ${brandConfig.brandName} (${brandConfig.contact.email}, ${brandConfig.contact.whatsappNumber}) to discuss Digital Marketing, AI & Automation, Data Analytics, or Web & Software Development.`}
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Company Enquiry"
            title="Let's Build Your Next Big Idea."
            description={`Have a business challenge, a digital growth opportunity or an AI automation idea? Let's discuss how ${brandConfig.brandName} can help.`}
            align="left"
          />
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm key={initialService} initialService={initialService} />
            </div>

            <aside className="space-y-5 lg:col-span-5">
              <div className="surface-card rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-white">
                  Connect With {brandConfig.brandName}
                </h2>
                <p className="mt-2 text-sm text-[#A9B8CC]">
                  Reach out through our enquiry form or any verified communication channel below.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-[#54A5FF]/15 bg-[#071426] p-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Business Email</span>
                    </div>
                    {brandConfig.contact.email ? (
                      <a
                        href={`mailto:${brandConfig.contact.email}`}
                        className="mt-1.5 inline-block break-all text-sm font-semibold text-white hover:text-[#54A5FF]"
                      >
                        {brandConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm text-[#A9B8CC]">
                        {brandConfig.contact.emailPlaceholder}
                      </p>
                    )}
                  </div>

                  <div className="rounded-2xl border border-[#54A5FF]/15 bg-[#071426] p-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Phone &amp; WhatsApp</span>
                    </div>
                    {telHref ? (
                      <a
                        href={telHref}
                        className="mt-1.5 inline-block text-sm font-semibold text-white hover:text-[#54A5FF]"
                      >
                        {brandConfig.contact.whatsappNumber}
                      </a>
                    ) : null}
                    {whatsappHref ? (
                      <div className="mt-2.5">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/25"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Start WhatsApp Chat</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    ) : (
                      <p className="mt-1.5 text-sm text-[#A9B8CC]">
                        {brandConfig.contact.whatsappDisplayPlaceholder}
                      </p>
                    )}
                  </div>

                  <div className="rounded-2xl border border-[#54A5FF]/15 bg-[#071426] p-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>Service Coverage</span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-white">{brandConfig.location}</p>
                  </div>

                  {siteOrigin && (
                    <div className="rounded-2xl border border-[#54A5FF]/15 bg-[#071426] p-4">
                      <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
                        <Globe2 className="h-4 w-4" aria-hidden="true" />
                        <span>Official Website</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-white">{siteOrigin}</p>
                    </div>
                  )}
                </div>

                {hasSocialLinks && (
                  <div className="mt-6 border-t border-[#54A5FF]/15 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
                      Social Profiles
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {brandConfig.contact.linkedinUrl && (
                        <a
                          href={brandConfig.contact.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-2 text-xs font-semibold text-white hover:border-[#54A5FF]/60"
                        >
                          <LinkedInIcon className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {brandConfig.contact.instagramUrl && (
                        <a
                          href={brandConfig.contact.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-2 text-xs font-semibold text-white hover:border-[#54A5FF]/60"
                        >
                          <InstagramIcon className="h-4 w-4 text-[#54A5FF]" aria-hidden="true" />
                          <span>Instagram</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
