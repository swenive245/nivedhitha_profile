export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export const industriesServed: IndustryItem[] = [
  {
    id: 'local-businesses',
    title: 'Local Businesses',
    summary:
      'Help neighbourhood clinics, studios, institutes and service providers show up when nearby customers search online.',
    focusAreas: ['Local SEO & Google presence', 'Click-to-call & WhatsApp enquiries', 'Location-targeted ads'],
  },
  {
    id: 'small-medium-businesses',
    title: 'Small & Medium Businesses',
    summary:
      'Build a reliable digital foundation that generates consistent enquiries without requiring an in-house marketing team.',
    focusAreas: ['Credible business websites', 'Search & social lead generation', 'Clear monthly reporting'],
  },
  {
    id: 'retail-service-businesses',
    title: 'Retail & Service Businesses',
    summary:
      'Turn offline word-of-mouth into structured online visibility with tailored service pages, offers and ad campaigns.',
    focusAreas: ['Service landing pages', 'Offer & seasonal campaigns', 'Audience retargeting'],
  },
  {
    id: 'ecommerce-brands',
    title: 'E-Commerce Brands',
    summary:
      'Connect product catalogues with high-intent shoppers through optimized storefronts, Shopping/Meta ads and tracking.',
    focusAreas: ['Shopify & custom storefronts', 'Product feed & ad creatives', 'Conversion & funnel tracking'],
  },
  {
    id: 'startups',
    title: 'Startups & Entrepreneurs',
    summary:
      'Launch quickly with clear positioning, lean validation campaigns and conversion-focused web pages.',
    focusAreas: ['Go-to-market landing pages', 'Early audience testing', 'Analytics setup from day one'],
  },
  {
    id: 'international-businesses',
    title: 'International Businesses',
    summary:
      'Collaborate remotely across time zones for cost-effective digital marketing execution, web design and SEO support.',
    focusAreas: ['Async & scheduled communication', 'Region-specific targeting', 'Full-funnel digital support'],
  },
];
