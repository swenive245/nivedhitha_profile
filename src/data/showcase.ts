export interface ShowcaseItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  accentHex: string;
  serviceId: string;
  highlights: string[];
  visualType: 'meta-ads' | 'google-ads' | 'web-ecommerce' | 'voice-over';
  capabilityNotes: {
    label: string;
    detail: string;
  }[];
}

export const serviceShowcaseItems: ShowcaseItem[] = [
  {
    id: 'meta-ads-showcase',
    badge: 'CAPABILITY 01 / 04',
    title: 'META ADS SERVICES',
    subtitle: 'Facebook & Instagram Campaigns — Lead Generation, Traffic & Brand Visibility',
    accentHex: '#2878FF',
    serviceId: 'meta-ads',
    highlights: [
      'Ads Manager Setup',
      'Targeted Lead Gen',
      'Advantage+ Creatives',
      'Reels, Feeds & Stories',
    ],
    visualType: 'meta-ads',
    capabilityNotes: [
      {
        label: 'Campaign Objectives & Structure',
        detail:
          'Structured campaign setups across Awareness, Traffic, Engagement and Lead objectives aligned to clear business goals.',
      },
      {
        label: 'Multi-Placement Ad Previews',
        detail:
          'Creative formatting checked across Instagram Reels, Facebook Feeds, Stories and Threads so messaging remains legible on every screen.',
      },
    ],
  },
  {
    id: 'google-ads-showcase',
    badge: 'CAPABILITY 02 / 04',
    title: 'GOOGLE ADS SERVICES',
    subtitle: 'High-Intent Search, Display, Shopping & Video Campaign Architecture',
    accentHex: '#10B981',
    serviceId: 'google-ads',
    highlights: [
      'Google Search Ads',
      'Performance Max Planning',
      'Display & Video Ads',
      'Conversion Tracking',
    ],
    visualType: 'google-ads',
    capabilityNotes: [
      {
        label: 'Campaign & Goal Architecture',
        detail:
          'Clean account organization with keyword research, negative keyword hygiene, ad copy testing and conversion tracking.',
      },
      {
        label: 'Multi-Format Campaign Types',
        detail:
          'Selecting between Search, Display, Video, Demand Gen and Shopping formats based on customer intent and budget.',
      },
    ],
  },
  {
    id: 'web-ecommerce-showcase',
    badge: 'CAPABILITY 03 / 04',
    title: 'WEB DESIGN & E-COMMERCE',
    subtitle: 'Custom Responsive Websites, Product Showcases & Conversion-Focused UI',
    accentHex: '#06B6D4',
    serviceId: 'web-design-development',
    highlights: [
      'Custom Homepages',
      'E-Commerce Stores',
      'WhatsApp Ordering Flows',
      'Mobile-First UI/UX',
    ],
    visualType: 'web-ecommerce',
    capabilityNotes: [
      {
        label: 'Conversion-Focused Storefronts',
        detail:
          'Clear product value propositions, fast-loading responsive layouts and frictionless enquiry or WhatsApp ordering paths.',
      },
      {
        label: 'Product & Service Landing Pages',
        detail:
          'Dedicated landing pages structured for paid traffic and organic search with clean technical SEO foundations.',
      },
    ],
  },
  {
    id: 'voice-over-showcase',
    badge: 'CAPABILITY 04 / 04',
    title: 'VOICE OVER SERVICES',
    subtitle: 'Broadcast-Ready Audio Recording in Tamil & English',
    accentHex: '#8B5CF6',
    serviceId: 'voice-over-services',
    highlights: [
      'Tamil & English',
      'Clean Studio Audio',
      'Custom Tone & Pacing',
      'Ad & Brand Narration',
    ],
    visualType: 'voice-over',
    capabilityNotes: [
      {
        label: 'Commercials & Ad Promos',
        detail:
          'Engaging voice delivery tailored for Meta & YouTube video ads, Instagram Reels and promotional campaigns.',
      },
      {
        label: 'Explainers, Corporate & IVR',
        detail:
          'Clear narration for website walkthroughs, product demos, e-learning modules, podcast intros and phone IVR greetings.',
      },
    ],
  },
];
