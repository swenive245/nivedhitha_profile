import { useEffect } from 'react';
import { brandConfig, getTelHref, resolveSiteOrigin } from '../config/brand';
import { faqItems } from '../data/faqs';
import { coreServices } from '../data/services';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  keywords?: string[];
  breadcrumbs?: BreadcrumbItem[];
  includeFaqSchema?: boolean;
  includeSchema?: boolean;
  noIndex?: boolean;
}

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageMeta({
  title,
  description,
  path,
  type = 'website',
  keywords,
  breadcrumbs,
  includeFaqSchema = false,
  includeSchema = true,
  noIndex = false,
}: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title.includes(brandConfig.brandName)
      ? title
      : `${title} | ${brandConfig.brandName}`;
    document.title = fullTitle;

    const origin = resolveSiteOrigin();
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = origin ? `${origin}${cleanPath === '/' ? '/' : cleanPath}` : '';

    upsertMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    if (keywords && keywords.length > 0) {
      upsertMeta('meta[name="keywords"]', { name: 'keywords' }, keywords.join(', '));
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, type);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, brandConfig.brandName);
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);

    if (origin) {
      const base = import.meta.env.BASE_URL || '/';
      const cleanBase = base.endsWith('/') ? base : `${base}/`;
      const ogImage = `${origin}${cleanBase}og-cover.svg`;
      upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImage);
      upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImage);

      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    if (brandConfig.analytics.gscVerification) {
      upsertMeta(
        'meta[name="google-site-verification"]',
        { name: 'google-site-verification' },
        brandConfig.analytics.gscVerification
      );
    }

    // Replace static baseline script cleanly once client-side route metadata mounts
    document.getElementById('ld-json-static-base')?.remove();

    const scriptId = 'ld-json-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (!includeSchema) {
      existingScript?.remove();
      return;
    }

    const sameAs = [brandConfig.contact.linkedinUrl, brandConfig.contact.instagramUrl].filter(
      Boolean
    );
    const telHref = getTelHref();
    const telephone = telHref ? telHref.replace(/^tel:/, '') : undefined;

    const offerCatalog = {
      '@type': 'OfferCatalog',
      name: `${brandConfig.brandName} Services`,
      itemListElement: coreServices.map((service) => ({
        '@type': 'OfferCatalog',
        name: service.title,
        description: service.summary,
        itemListElement: service.subServices.map((sub) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: sub,
            provider: { '@id': `${origin}#organization` },
          },
        })),
      })),
    };

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${origin}#organization`,
        name: brandConfig.brandName,
        alternateName: brandConfig.brandShortName,
        description: brandConfig.supportingStatement,
        logo: origin ? `${origin}/favicon.svg` : undefined,
        founder: brandConfig.founders.map((f) => ({
          '@type': 'Person',
          name: f.name,
          jobTitle: f.role,
        })),
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'IN',
        },
        ...(brandConfig.contact.email ? { email: brandConfig.contact.email } : {}),
        ...(telephone ? { telephone } : {}),
        ...(origin ? { url: origin } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}#website`,
        name: brandConfig.brandName,
        ...(origin ? { url: origin } : {}),
        publisher: { '@id': `${origin}#organization` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${origin}#service`,
        name: brandConfig.brandName,
        description: brandConfig.supportingStatement,
        areaServed: ['IN', 'Worldwide'],
        serviceType: coreServices.map((s) => s.title),
        hasOfferCatalog: offerCatalog,
        ...(brandConfig.contact.email ? { email: brandConfig.contact.email } : {}),
        ...(telephone ? { telephone } : {}),
        ...(origin ? { url: origin } : {}),
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: fullTitle,
        description,
        isPartOf: { '@id': `${origin}#website` },
        about: { '@id': `${origin}#organization` },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0 && origin) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${origin}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    if (includeFaqSchema) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    const scriptEl = existingScript ?? document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.setAttribute('type', 'application/ld+json');
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
    if (!existingScript) {
      document.head.appendChild(scriptEl);
    }
  }, [title, description, path, type, keywords, breadcrumbs, includeFaqSchema, includeSchema, noIndex]);

  return null;
}
