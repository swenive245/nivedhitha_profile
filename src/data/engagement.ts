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
      'Ideal when you need a specific deliverable built, audited or configured cleanly from start to finish.',
    idealFor: 'Businesses launching a new website, fixing technical foundations or setting up initial ad campaigns.',
    includedItems: [
      'Website development',
      'SEO audits',
      'Marketing setup',
      'Landing pages',
      'Campaign setup',
      'Analytics implementation',
    ],
    pricingNote: 'Contact for a customised quotation.',
    ctaLabel: 'Enquire About a One-Time Project',
  },
  {
    id: 'monthly-retainer',
    title: 'Monthly Retainers',
    badge: 'Ongoing Growth',
    summary:
      'Designed for businesses that want continuous digital marketing execution, optimization and structured reporting.',
    idealFor: 'Growing brands seeking steady search momentum, managed ad spend and ongoing website support.',
    includedItems: [
      'Ongoing SEO',
      'Advertising management',
      'Content marketing',
      'Lead generation',
      'Website maintenance',
      'Marketing reporting',
    ],
    pricingNote: 'Contact for a customised quotation.',
    ctaLabel: 'Enquire About a Monthly Retainer',
  },
];
