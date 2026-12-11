export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  outputs: string[];
}

export const workingProcessSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Understand business challenges and goals.',
    description:
      'We begin by reviewing your business model, target customers, operational workflows, existing digital assets and where automation or visibility can add immediate value.',
    outputs: ['Business & workflow brief', 'Digital & data audit', 'Clear scope alignment'],
  },
  {
    number: '02',
    title: 'Strategise',
    tagline: 'Architect practical technology & growth plans.',
    description:
      'Our team maps out prioritized initiatives across digital marketing, analytics dashboards, web engineering or AI workflow automation aligned with defined outcomes.',
    outputs: ['Solution architecture', 'Channel & keyword roadmap', 'Tracking & milestone plan'],
  },
  {
    number: '03',
    title: 'Execute',
    tagline: 'Build, integrate and launch cleanly.',
    description:
      'Whether deploying a responsive web application, configuring analytics dashboards, launching paid campaigns or integrating AI workflows, we implement with engineering discipline.',
    outputs: ['Web, AI or campaign launch', 'Analytics & event tracking', 'Operational documentation'],
  },
  {
    number: '04',
    title: 'Analyse',
    tagline: 'Measure performance with clean data.',
    description:
      'Once live, we track traffic quality, user journeys, campaign engagement, lead conversions and workflow reliability to understand what drives real business value.',
    outputs: ['Traffic & enquiry insights', 'Campaign & funnel review', 'Executive summary views'],
  },
  {
    number: '05',
    title: 'Optimise',
    tagline: 'Refine continuously for sustainable growth.',
    description:
      'Findings from analytics and operations guide ongoing improvements across targeting, landing pages, software workflows and automation performance.',
    outputs: ['Campaign & UX refinement', 'Workflow tuning', 'Next-cycle growth roadmap'],
  },
];
