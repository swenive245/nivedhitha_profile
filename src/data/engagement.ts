export interface EngagementModel {
  id: string;
  title: string;
  badge: string;
  summary: string;
  idealFor: string;
  includedItems: string[];
  pricingNote: string;
  ctaLabel: string;
}

export const engagementModels: EngagementModel[] = [
  {
    id: 'one-time',
    title: 'One-Time Projects',
    badge: 'Fixed Scope',
    summary:
      'Designed for organisations seeking a specific website, web application, analytics dashboard, SEO audit or automation workflow delivered end-to-end.',
    idealFor:
      'Businesses launching a new platform, modernising tracking foundations or building a scoped AI/software workflow.',
    includedItems: [
      'Website & web app development',
      'Custom AI & workflow automation',
      'Analytics & dashboard setup',
      'Technical SEO audits',
      'Ad campaign architecture',
      'Software integration',
    ],
    pricingNote: 'Contact us for a customised quotation.',
    ctaLabel: 'Enquire About a Project',
  },
  {
    id: 'monthly-retainer',
    title: 'Monthly Retainers',
    badge: 'Ongoing Partnership',
    summary:
      'Built for businesses wanting continuous execution across digital marketing, analytics optimisation, website maintenance and technology support.',
    idealFor:
      'Growing companies looking for steady organic visibility, managed paid acquisition and ongoing analytics insights.',
    includedItems: [
      'Ongoing SEO & content',
      'Google & Meta Ads management',
      'Campaign performance optimisation',
      'BI & marketing reporting',
      'Website & tool maintenance',
      'AI workflow iteration',
    ],
    pricingNote: 'Contact us for a customised quotation.',
    ctaLabel: 'Enquire About a Retainer',
  },
];
