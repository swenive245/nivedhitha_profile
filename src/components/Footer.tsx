import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { brandConfig, getTelHref, getWhatsAppHref, resolveSiteOrigin } from '../config/brand';
import { legalNavItems, primaryNavItems } from '../data/navigation';
import { coreServices } from '../data/services';
import { Logo } from './Logo';
import { InstagramIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const yearLabel =
    currentYear > brandConfig.copyrightStartYear
      ? `${brandConfig.copyrightStartYear}–${currentYear}`
      : `${brandConfig.copyrightStartYear}`;

  const whatsappHref = getWhatsAppHref();
  const telHref = getTelHref();
  const siteOrigin = resolveSiteOrigin();
  const hasSocialLinks = Boolean(brandConfig.contact.linkedinUrl || brandConfig.contact.instagramUrl);

  return (
    <footer className="border-t border-[#54A5FF]/15 bg-[#050E1C] text-[#A9B8CC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 text-sm font-semibold text-white">{brandConfig.brandName}</p>
            <p className="mt-1 text-xs font-medium text-[#54A5FF]">
              {brandConfig.businessCategory}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#A9B8CC]">
              {brandConfig.supportingStatement}
            </p>
            <div className="mt-4 space-y-1.5 text-xs">
              <p className="inline-flex items-center gap-2 font-medium text-[#54A5FF]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{brandConfig.location}</span>
              </p>
              {siteOrigin && (
                <p className="flex items-center gap-2 text-[#A9B8CC]">
                  <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#54A5FF]" aria-hidden="true" />
                  <span>{siteOrigin.replace(/^https?:\/\//, '')}</span>
                </p>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {primaryNavItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Pillars */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {coreServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
                {brandConfig.contact.email ? (
                  <a
                    href={`mailto:${brandConfig.contact.email}`}
                    className="break-all text-white hover:text-[#54A5FF]"
                  >
                    {brandConfig.contact.email}
                  </a>
                ) : (
                  <span className="text-[#A9B8CC]">{brandConfig.contact.emailPlaceholder}</span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
                {telHref ? (
                  <a href={telHref} className="text-white hover:text-[#54A5FF]">
                    {brandConfig.contact.whatsappNumber}
                  </a>
                ) : (
                  <span className="text-[#A9B8CC]">
                    {brandConfig.contact.whatsappDisplayPlaceholder}
                  </span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#54A5FF]"
                  aria-hidden="true"
                />
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-[#54A5FF]"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[#A9B8CC]">
                    {brandConfig.contact.whatsappDisplayPlaceholder}
                  </span>
                )}
              </li>
            </ul>

            {hasSocialLinks && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {brandConfig.contact.linkedinUrl && (
                  <a
                    href={brandConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#54A5FF]/25 bg-[#0B1D35] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#54A5FF]/60"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-[#54A5FF]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}

                {brandConfig.contact.instagramUrl && (
                  <a
                    href={brandConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram profile"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#54A5FF]/25 bg-[#0B1D35] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#54A5FF]/60"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-[#54A5FF]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#54A5FF]/15 pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            © {yearLabel} {brandConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {legalNavItems.map((item) => (
              <Link key={item.to} to={item.to} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
