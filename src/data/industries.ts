export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export const industriesServed: IndustryItem[] = [
  {
    id: 'small-medium-businesses',
    title: 'Small & Medium Businesses',
    summary:
      'Establish a cohesive digital presence, capture enquiries reliably and automate manual follow-up without heavy internal overhead.',
    focusAreas: ['Credible business websites', 'Search & paid lead generation', 'Reporting & analytics dashboards'],
  },
  {
    id: 'ecommerce-brands',
    title: 'E-Commerce Brands',
    summary:
      'Connect product catalogues with high-intent buyers through responsive storefronts, conversion tracking and structured ad campaigns.',
    focusAreas: ['Custom & Shopify storefronts', 'Product feed & Meta/Google ads', 'Conversion & revenue analytics'],
  },
  {
    id: 'local-service-businesses',
    title: 'Local & Service Businesses',
    summary:
      'Improve local search discoverability and streamline enquiry capture via modern landing pages and WhatsApp-friendly journeys.',
    focusAreas: ['Local SEO & search visibility', 'Service enquiry funnels', 'Automated customer follow-ups'],
  },
  {
    id: 'b2b-consulting-teams',
    title: 'B2B & Sales-Driven Teams',
    summary:
      'Support outbound and inbound pipelines with structured CRM workflows, AI-assisted lead qualification concepts and analytics visibility.',
    focusAreas: ['AI lead & outreach automation', 'High-intent Search campaigns', 'Pipeline attribution tracking'],
  },
  {
    id: 'startups-saas',
    title: 'Startups & Digital Ventures',
    summary:
      'Ship clean web applications, internal tools and go-to-market analytics foundations quickly with room to scale.',
    focusAreas: ['MVP web & SaaS development', 'Early channel validation', 'Analytics instrumentation'],
  },
  {
    id: 'international-businesses',
    title: 'International Businesses',
    summary:
      'Partner remotely from India with global teams across digital marketing, analytics engineering and custom software delivery.',
    focusAreas: ['Time-zone aligned collaboration', 'Multi-region campaign strategy', 'Modular technical execution'],
  },
];
