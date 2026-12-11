export type ServiceIconName =
  | 'search'
  | 'target'
  | 'megaphone'
  | 'fileText'
  | 'globe'
  | 'barChart3'
  | 'mic';

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  outcome: string;
  icon: ServiceIconName;
  subServices: string[];
  badge?: string;
}

export const coreServices: ServiceItem[] = [
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    shortTitle: 'SEO',
    summary:
      "Improve your website's search visibility, attract relevant organic traffic and build a stronger presence in search engines.",
    outcome: 'Stronger search visibility and steady organic discovery.',
    icon: 'search',
    subServices: [
      'Keyword research',
      'Competitor analysis',
      'On-page SEO',
      'Technical SEO',
      'Local SEO',
      'Content optimization',
      'SEO audits',
    ],
  },
  {
    id: 'google-ads',
    title: 'Google Ads & Paid Advertising',
    shortTitle: 'Google Ads',
    summary:
      'Reach potential customers through targeted advertising campaigns designed around business objectives.',
    outcome: 'Connect with high-intent buyers actively searching for your offer.',
    icon: 'target',
    subServices: [
      'Google Search Ads',
      'Display advertising',
      'Campaign setup',
      'Keyword targeting',
      'Ad copy optimization',
      'Conversion tracking',
      'Campaign performance analysis',
    ],
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads & Social Media Advertising',
    shortTitle: 'Meta Ads',
    summary:
      'Build brand awareness and reach relevant audiences through Facebook and Instagram advertising.',
    outcome: 'Targeted lead generation and multi-placement brand visibility.',
    icon: 'megaphone',
    subServices: [
      'Campaign strategy',
      'Audience targeting',
      'Campaign setup',
      'Creative planning',
      'Lead generation campaigns',
      'Retargeting strategy',
      'Performance optimization',
    ],
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    shortTitle: 'Content Marketing',
    summary:
      'Create useful and engaging content that communicates your brand value and connects with your target audience.',
    outcome: 'Clear brand messaging that builds trust across search and social.',
    icon: 'fileText',
    subServices: [
      'Content strategy',
      'Blog content',
      'Website content',
      'Social media content planning',
      'Content optimization',
      'Content distribution',
    ],
  },
  {
    id: 'web-design-development',
    title: 'Website Design & Development',
    shortTitle: 'Websites & E-Commerce',
    summary:
      'Build modern, responsive and user-friendly websites that establish credibility and support business growth.',
    outcome: 'Fast, mobile-ready websites engineered to turn visitors into enquiries.',
    icon: 'globe',
    subServices: [
      'Business websites',
      'WordPress websites',
      'Shopify stores',
      'Custom websites',
      'Landing pages',
      'Responsive design',
      'Website optimization',
      'Basic technical SEO integration',
    ],
  },
  {
    id: 'lead-gen-analytics',
    title: 'Lead Generation & Marketing Analytics',
    shortTitle: 'Analytics & Lead Gen',
    summary:
      'Help businesses attract prospective customers and understand marketing performance through structured tracking and reporting.',
    outcome: 'Clear visibility into what drives enquiries and marketing performance.',
    icon: 'barChart3',
    subServices: [
      'Lead generation strategy',
      'Landing page optimization',
      'Conversion tracking',
      'Analytics implementation',
      'Campaign reporting',
      'Performance dashboards',
      'Marketing insights',
    ],
  },
];

/** Specialized add-on capability drawn from the user's attached reference cards */
export const specializedAddOnServices: ServiceItem[] = [
  {
    id: 'voice-over-services',
    title: 'Voice Over & Ad Audio Production (Tamil & English)',
    shortTitle: 'Voice Over (Tamil & English)',
    badge: 'Creative Add-On',
    summary:
      'Clear, audience-ready voice recording in Tamil and English to elevate video ads, explainer walkthroughs, corporate modules and phone greetings.',
    outcome: 'Cohesive regional and English audio assets aligned with your campaigns.',
    icon: 'mic',
    subServices: [
      'Commercials & Ad Promos (Meta & YouTube)',
      'Explainer & Brand Video Narration',
      'Corporate & E-Learning Voice Delivery',
      'Podcast Intros & Phone IVR Greetings',
    ],
  },
];
