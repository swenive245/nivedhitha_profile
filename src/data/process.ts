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
    tagline: 'Understand business goals and requirements.',
    description:
      'We start by reviewing your business model, target customers, existing website or ad accounts, and what meaningful growth looks like for you.',
    outputs: ['Business & audience brief', 'Current digital presence review', 'Clear scope alignment'],
  },
  {
    number: '02',
    title: 'Strategise',
    tagline: 'Identify opportunities and develop a plan.',
    description:
      'I map out practical priorities across search, paid campaigns, content or web improvements so every action supports a defined objective.',
    outputs: ['Channel & keyword priorities', 'Campaign or site roadmap', 'Tracking & milestone plan'],
  },
  {
    number: '03',
    title: 'Execute',
    tagline: 'Implement the agreed marketing or website solutions.',
    description:
      'From building responsive pages and technical SEO fixes to launching Google and Meta ad campaigns, everything is implemented cleanly and carefully.',
    outputs: ['Website or campaign launch', 'Ad creative & copy setup', 'Analytics & conversion tags'],
  },
  {
    number: '04',
    title: 'Analyse',
    tagline: 'Track relevant performance indicators.',
    description:
      'Once live, I monitor traffic quality, search behaviour, ad engagement and enquiry conversions to separate what works from what needs adjustment.',
    outputs: ['Traffic & enquiry visibility', 'Campaign performance review', 'Plain-English summary'],
  },
  {
    number: '05',
    title: 'Optimise',
    tagline: 'Improve based on findings and business objectives.',
    description:
      'Digital growth is iterative. Findings feed directly into refining ad targeting, landing pages, messaging and SEO priorities over time.',
    outputs: ['Creative & keyword refinement', 'Landing page improvements', 'Next-cycle growth actions'],
  },
];
