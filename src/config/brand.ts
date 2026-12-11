/**
 * ============================================================================
 * CENTRAL BRAND & SITE CONFIGURATION
 * ============================================================================
 * Edit this file to update the brand name, owner name, tagline, designation,
 * contact details, social URLs, analytics IDs, or form integration in one place.
 *
 * Optional environment variable overrides (VITE_*) are supported via `.env`
 * or GitHub Actions repository variables/secrets.
 * ============================================================================
 */

export type FormProvider = 'formspree' | 'emailjs' | 'mailto' | 'unconfigured';

export interface BrandConfig {
  /** Primary brand / consultancy name shown across header, footer, SEO & legal pages */
  brandName: string;
  /** Compact uppercase brand lockup text */
  brandShortName: string;
  /** Descriptor under the short brand lockup */
  brandSubtitle: string;
  /** Brand owner's name */
  ownerName: string;
  /** Professional title / designation */
  designation: string;
  /** Introductory pill label in the Hero section */
  heroEyebrow: string;
  /** Main brand tagline & hero headline */
  tagline: string;
  /** Core value proposition */
  supportingStatement: string;
  /** Hero-specific supporting sentence */
  heroSupportingCopy: string;
  /** Geographic base and service reach */
  location: string;
  /** Business positioning */
  businessModel: string;
  /** Configured canonical origin (auto-falls back to current browser origin if empty) */
  siteUrl: string;
  /** Primary navigation CTA label */
  primaryCtaLabel: string;
  /** Contact channels — leave empty string "" until confirmed */
  contact: {
    email: string;
    emailPlaceholder: string;
    whatsappNumber: string;
    whatsappDisplayPlaceholder: string;
    whatsappPrefillMessage: string;
    linkedinUrl: string;
    instagramUrl: string;
  };
  /** Analytics & verification — scripts only load when non-empty & consented */
  analytics: {
    ga4MeasurementId: string;
    gscVerification: string;
    metaPixelId: string;
  };
  /** Contact form provider integration */
  form: {
    provider: FormProvider;
    formspreeEndpoint: string;
    emailjsServiceId: string;
    emailjsTemplateId: string;
    emailjsPublicKey: string;
  };
  /** Optional portrait image URL (leave empty to display the clean replaceable portrait frame) */
  portraitImageUrl: string;
  /** Copyright start year */
  copyrightStartYear: number;
}

function envOr(key: string, fallback: string): string {
  const val = import.meta.env[key];
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : fallback;
}

function resolveFormProvider(): FormProvider {
  const explicit = envOr('VITE_FORM_PROVIDER', '').toLowerCase();
  if (explicit === 'formspree' || explicit === 'emailjs' || explicit === 'mailto') {
    return explicit;
  }
  if (envOr('VITE_FORMSPREE_ENDPOINT', '')) return 'formspree';
  if (
    envOr('VITE_EMAILJS_SERVICE_ID', '') &&
    envOr('VITE_EMAILJS_TEMPLATE_ID', '') &&
    envOr('VITE_EMAILJS_PUBLIC_KEY', '')
  ) {
    return 'emailjs';
  }
  return 'unconfigured';
}

export const brandConfig: BrandConfig = {
  // ---- Editable Brand Identity ----
  brandName: envOr('VITE_BRAND_NAME', 'Nivedhitha Digital Growth'),
  brandShortName: envOr('VITE_BRAND_SHORT', 'NIVEDHITHA'),
  brandSubtitle: envOr('VITE_BRAND_SUBTITLE', 'Digital Marketing & Growth Solutions'),
  ownerName: envOr('VITE_BRAND_OWNER', 'Nivedhitha'),
  designation: envOr('VITE_BRAND_DESIGNATION', 'Independent Digital Marketing Specialist'),
  heroEyebrow: 'DIGITAL MARKETING & GROWTH SPECIALIST',
  tagline: 'Building Your Digital Presence. Driving Your Business Growth.',
  supportingStatement:
    'Helping businesses build a stronger digital presence, attract the right audience and achieve sustainable growth through strategic digital marketing and modern website solutions.',
  heroSupportingCopy:
    'I help small businesses, local brands and e-commerce businesses grow online through strategic digital marketing, performance-driven advertising and modern website solutions.',
  location: 'India – Serving clients worldwide.',
  businessModel: 'Independent Digital Marketing Specialist',
  siteUrl: envOr('VITE_SITE_URL', ''),
  primaryCtaLabel: "Let's Discuss Your Project",

  // ---- Editable Contact & Social Links ----
  contact: {
    email: envOr('VITE_CONTACT_EMAIL', ''),
    emailPlaceholder: 'hello@yourdomain.com (to be configured)',
    whatsappNumber: envOr('VITE_CONTACT_WHATSAPP', ''),
    whatsappDisplayPlaceholder: '+91 XXXXX XXXXX (to be configured)',
    whatsappPrefillMessage:
      'Hello Nivedhitha, I would like to discuss a digital marketing or website project.',
    linkedinUrl: envOr('VITE_SOCIAL_LINKEDIN', ''),
    instagramUrl: envOr('VITE_SOCIAL_INSTAGRAM', ''),
  },

  // ---- Analytics & Search Console (inactive when empty) ----
  analytics: {
    ga4MeasurementId: envOr('VITE_GA4_MEASUREMENT_ID', ''),
    gscVerification: envOr('VITE_GSC_VERIFICATION', ''),
    metaPixelId: envOr('VITE_META_PIXEL_ID', ''),
  },

  // ---- Contact Form Integration ----
  form: {
    provider: resolveFormProvider(),
    formspreeEndpoint: envOr('VITE_FORMSPREE_ENDPOINT', ''),
    emailjsServiceId: envOr('VITE_EMAILJS_SERVICE_ID', ''),
    emailjsTemplateId: envOr('VITE_EMAILJS_TEMPLATE_ID', ''),
    emailjsPublicKey: envOr('VITE_EMAILJS_PUBLIC_KEY', ''),
  },

  // ---- Optional Portrait Photo ----
  // Replace with an imported image or public path (e.g. `${import.meta.env.BASE_URL}images/nivedhitha.jpg`)
  portraitImageUrl: envOr('VITE_PORTRAIT_URL', ''),

  copyrightStartYear: 2026,
};

/** Helper to resolve canonical base URL cleanly in browser or static fallback */
export function resolveSiteOrigin(): string {
  if (brandConfig.siteUrl) {
    return brandConfig.siteUrl.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined') {
    const base = import.meta.env.BASE_URL || '/';
    return `${window.location.origin}${base === '/' ? '' : base.replace(/\/+$/, '')}`;
  }
  return '';
}

/** Helper to build a WhatsApp link only when a real number is configured */
export function getWhatsAppHref(): string | null {
  const digits = brandConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  const msg = encodeURIComponent(brandConfig.contact.whatsappPrefillMessage);
  return `https://wa.me/${digits}?text=${msg}`;
}

/** Helper to check if form provider has valid credentials */
export function isFormProviderReady(): boolean {
  const { provider, formspreeEndpoint, emailjsServiceId, emailjsTemplateId, emailjsPublicKey } =
    brandConfig.form;

  if (provider === 'formspree') return Boolean(formspreeEndpoint);
  if (provider === 'emailjs') {
    return Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey);
  }
  if (provider === 'mailto') {
    return Boolean(brandConfig.contact.email);
  }
  return false;
}
