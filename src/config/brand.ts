/**
 * ============================================================================
 * CENTRAL BRAND & SITE CONFIGURATION — VECTARISE ANALYTICS
 * ============================================================================
 * Edit this file to update the company name, founders, taglines, contact
 * placeholders, social URLs, analytics IDs, or form integration in one place.
 *
 * Optional environment variable overrides (VITE_*) are supported via `.env`
 * or GitHub Actions repository variables/secrets.
 * ============================================================================
 */

export type FormProvider =
  | 'apps_script'
  | 'formspree'
  | 'emailjs'
  | 'mailto'
  | 'unconfigured';

export interface FounderProfile {
  name: string;
  role: string;
  bioPlaceholder: string;
}

export interface BrandConfig {
  /** Primary company name shown across header, footer, SEO & legal pages */
  brandName: string;
  /** Compact uppercase brand lockup wordmark */
  brandShortName: string;
  /** Secondary logo label under the primary wordmark */
  brandSubtitle: string;
  /** Business category descriptor */
  businessCategory: string;
  /** Primary founder name (and optional co-founders list) */
  ownerName: string;
  /** Founder designation */
  designation: string;
  /** Structured founder list for About & Schema.org attribution */
  founders: FounderProfile[];
  /** Introductory pill label in the Hero section */
  heroEyebrow: string;
  /** Hero headline */
  heroHeadline: string;
  /** Primary company tagline */
  tagline: string;
  /** Company supporting statement */
  supportingStatement: string;
  /** Hero-specific supporting paragraph */
  heroSupportingCopy: string;
  /** Geographic base and service reach */
  location: string;
  /** Company positioning */
  businessModel: string;
  /** Canonical site origin */
  siteUrl: string;
  /** Default homepage & primary navigation CTA label */
  primaryCtaLabel: string;
  /** Secondary hero CTA label */
  secondaryCtaLabel: string;
  /** Contact channels — leave empty string "" until verified & active */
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
    appsScriptWebAppUrl: string;
    formspreeEndpoint: string;
    emailjsServiceId: string;
    emailjsTemplateId: string;
    emailjsPublicKey: string;
  };
  /** Optional founder portrait image URL (leave empty for clean replaceable frame) */
  portraitImageUrl: string;
  /** Copyright start year */
  copyrightStartYear: number;
}

function envOr(key: string, fallback: string): string {
  const val = import.meta.env[key];
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : fallback;
}

const DEFAULT_CONTACT_EMAIL = 'vectariseanalytics@gmail.com';
const DEFAULT_CONTACT_WHATSAPP = '+91 95971 77983';
const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwhg3g_XWIaltb9nfq5C4eAcGjTIr2zY944Y8_Yn00SFEOmXiCuNKsKkf18ZLQR5ewinA/exec';

function resolveFormProvider(): FormProvider {
  const explicit = envOr('VITE_FORM_PROVIDER', '').toLowerCase();
  if (
    explicit === 'apps_script' ||
    explicit === 'formspree' ||
    explicit === 'emailjs' ||
    explicit === 'mailto'
  ) {
    return explicit;
  }
  if (envOr('VITE_APPS_SCRIPT_URL', DEFAULT_APPS_SCRIPT_URL)) return 'apps_script';
  if (envOr('VITE_FORMSPREE_ENDPOINT', '')) return 'formspree';
  if (
    envOr('VITE_EMAILJS_SERVICE_ID', '') &&
    envOr('VITE_EMAILJS_TEMPLATE_ID', '') &&
    envOr('VITE_EMAILJS_PUBLIC_KEY', '')
  ) {
    return 'emailjs';
  }
  if (envOr('VITE_CONTACT_EMAIL', DEFAULT_CONTACT_EMAIL)) {
    return 'mailto';
  }
  return 'unconfigured';
}

export const brandConfig: BrandConfig = {
  // ---- Editable Company Brand Identity ----
  brandName: envOr('VITE_BRAND_NAME', 'Vectarise Analytics'),
  brandShortName: envOr('VITE_BRAND_SHORT', 'VECTARISE'),
  brandSubtitle: envOr('VITE_BRAND_SUBTITLE', 'ANALYTICS'),
  businessCategory: 'Digital Technology, AI, Analytics and Business Growth Solutions',
  ownerName: envOr('VITE_BRAND_OWNER', 'Nivedhitha'),
  designation: envOr('VITE_BRAND_DESIGNATION', 'Founder | AI, Analytics & Digital Solutions'),
  founders: [
    {
      name: envOr('VITE_BRAND_OWNER', 'Nivedhitha'),
      role: 'Founder',
      bioPlaceholder:
        'Founder biography placeholder — add confirmed background, leadership focus and expertise directly in src/config/brand.ts.',
    },
  ],
  heroEyebrow: 'AI • ANALYTICS • DIGITAL TECHNOLOGY',
  heroHeadline: 'Smarter Technology. Intelligent Growth. Better Business.',
  tagline: 'Turning Technology & Intelligence into Business Growth.',
  supportingStatement:
    'We combine digital strategy, artificial intelligence, analytics and technology to help businesses grow smarter.',
  heroSupportingCopy:
    'We help businesses accelerate growth through AI-powered solutions, business analytics, digital marketing and modern software development.',
  location: 'India – Serving clients in India and worldwide.',
  businessModel: 'Digital Technology, AI, Analytics & Business Growth Solutions Company',
  siteUrl: envOr('VITE_SITE_URL', 'https://vectariseanalytics.in'),
  primaryCtaLabel: "Let's Build Something",
  secondaryCtaLabel: 'Explore Our Solutions',

  // ---- Editable Contact & Social Links ----
  contact: {
    email: envOr('VITE_CONTACT_EMAIL', DEFAULT_CONTACT_EMAIL),
    emailPlaceholder: 'hello@vectariseanalytics.in (pending configuration)',
    whatsappNumber: envOr('VITE_CONTACT_WHATSAPP', DEFAULT_CONTACT_WHATSAPP),
    whatsappDisplayPlaceholder: 'WhatsApp business number (pending configuration)',
    whatsappPrefillMessage:
      'Hello Vectarise Analytics, we would like to discuss a digital, AI or analytics project.',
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
    appsScriptWebAppUrl: envOr('VITE_APPS_SCRIPT_URL', DEFAULT_APPS_SCRIPT_URL),
    formspreeEndpoint: envOr('VITE_FORMSPREE_ENDPOINT', ''),
    emailjsServiceId: envOr('VITE_EMAILJS_SERVICE_ID', ''),
    emailjsTemplateId: envOr('VITE_EMAILJS_TEMPLATE_ID', ''),
    emailjsPublicKey: envOr('VITE_EMAILJS_PUBLIC_KEY', ''),
  },

  // ---- Optional Portrait Photo ----
  portraitImageUrl: envOr('VITE_PORTRAIT_URL', ''),

  copyrightStartYear: 2026,
};

/** Helper to resolve canonical base URL cleanly */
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
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const msg = encodeURIComponent(brandConfig.contact.whatsappPrefillMessage);
  return `https://wa.me/${normalized}?text=${msg}`;
}

/** Helper to build a tel: link when a phone/WhatsApp number is configured */
export function getTelHref(): string | null {
  const digits = brandConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `tel:+${normalized}`;
}

/** Helper to check if form provider has valid credentials */
export function isFormProviderReady(): boolean {
  const {
    provider,
    appsScriptWebAppUrl,
    formspreeEndpoint,
    emailjsServiceId,
    emailjsTemplateId,
    emailjsPublicKey,
  } = brandConfig.form;

  if (provider === 'apps_script') return Boolean(appsScriptWebAppUrl);
  if (provider === 'formspree') return Boolean(formspreeEndpoint);
  if (provider === 'emailjs') {
    return Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey);
  }
  if (provider === 'mailto') {
    return Boolean(brandConfig.contact.email);
  }
  return false;
}
