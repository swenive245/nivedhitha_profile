import { useEffect } from 'react';
import { brandConfig, getTelHref, resolveSiteOrigin } from '../config/brand';

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  includeSchema?: boolean;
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
  includeSchema = true,
}: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title.includes(brandConfig.brandName)
      ? title
      : `${title} | ${brandConfig.brandName}`;
    document.title = fullTitle;

    const origin = resolveSiteOrigin();
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = origin ? `${origin}${cleanPath === '/' ? '/' : cleanPath}` : '';

    upsertMeta('meta[name="description"]', { name: 'description' }, description);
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

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: brandConfig.brandName,
          alternateName: brandConfig.brandShortName,
          description: brandConfig.supportingStatement,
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
          '@type': 'ProfessionalService',
          name: brandConfig.brandName,
          description: brandConfig.supportingStatement,
          areaServed: 'Worldwide',
          serviceType: [
            'Digital Marketing',
            'Artificial Intelligence and Automation',
            'Data and Analytics',
            'Web and Software Development',
          ],
          ...(brandConfig.contact.email ? { email: brandConfig.contact.email } : {}),
          ...(telephone ? { telephone } : {}),
          ...(origin ? { url: origin } : {}),
        },
      ],
    };

    const scriptEl = existingScript ?? document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.setAttribute('type', 'application/ld+json');
    scriptEl.textContent = JSON.stringify(schemaData);
    if (!existingScript) {
      document.head.appendChild(scriptEl);
    }
  }, [title, description, path, type, includeSchema]);

  return null;
}
