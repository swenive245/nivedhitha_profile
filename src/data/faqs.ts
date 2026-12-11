export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'services-offered',
    question: 'What services does Vectarise Analytics offer?',
    answer:
      'Vectarise Analytics provides solutions across four core areas: Digital Marketing (SEO, Google Ads, Meta Ads, social media, content and lead generation), Artificial Intelligence & Automation (AI agents, workflow automation and custom AI consulting), Data & Analytics (business intelligence, dashboards and predictive/custom analytics), and Web & Software Development (business websites, e-commerce, custom web apps and internal tools).',
  },
  {
    id: 'small-businesses',
    question: 'Do you work with small and growing businesses as well as established companies?',
    answer:
      'Yes. We work with small and medium businesses, retail and e-commerce brands, startups and growing service organisations—tailoring every solution to your budget, team capacity and business goals.',
  },
  {
    id: 'international-clients',
    question: 'Do you work with international clients outside India?',
    answer:
      'Yes. Based in India, Vectarise Analytics serves clients both in India and internationally using structured remote collaboration, clear documentation and time-zone friendly communication.',
  },
  {
    id: 'ai-and-product-status',
    question: 'Are your AI solutions like AgentSDR and OpenOutreach off-the-shelf SaaS products?',
    answer:
      'Currently, AgentSDR and OpenOutreach are solution concepts and custom automation architectures tailored to business workflows rather than public self-serve SaaS products. We clearly distinguish active consulting services, live client builds, personal software projects and solution concepts.',
  },
  {
    id: 'single-project',
    question: 'Can we engage Vectarise Analytics for a single scoped project?',
    answer:
      'Yes. Through our One-Time Project engagement model, you can partner with us for a specific website build, custom web application, analytics dashboard setup, SEO audit, campaign launch or automation workflow.',
  },
  {
    id: 'monthly-services',
    question: 'Do you offer ongoing monthly retainers?',
    answer:
      'Yes. Monthly retainers support continuous SEO, paid advertising management, marketing analytics reporting, website maintenance and iterative technology improvements.',
  },
  {
    id: 'getting-started',
    question: 'How do we get started with a project?',
    answer:
      'Submit an enquiry via our Contact page outlining your business objectives and the area you need help with. We will schedule a discovery discussion to understand your requirements and prepare a tailored scope and quotation.',
  },
  {
    id: 'pricing-determined',
    question: 'How is project pricing determined?',
    answer:
      'Pricing depends on project complexity, technical integrations, marketing channels involved and whether you prefer a one-time deliverable or ongoing monthly partnership. Reach out with your scope for a customised quotation.',
  },
  {
    id: 'seo-timeline',
    question: 'How long does SEO take to show results?',
    answer:
      'SEO is a cumulative, long-term channel. Technical fixes and on-page improvements can be implemented quickly, while meaningful organic search momentum typically builds over several months depending on competition and content consistency. No ethical provider can guarantee specific rankings or revenue.',
  },
  {
    id: 'performance-reports',
    question: 'Do you provide analytics and marketing performance reports?',
    answer:
      'Yes. Structured tracking and clear reporting are central to our approach, connecting website behaviour, lead conversions and campaign metrics in plain business terms.',
  },
];
