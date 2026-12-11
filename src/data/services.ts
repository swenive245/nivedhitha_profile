export type ServiceIconName =
  | 'megaphone'
  | 'bot'
  | 'barChart3'
  | 'code2'
  | 'search'
  | 'target'
  | 'fileText'
  | 'globe'
  | 'mic';

export type OfferingMaturity = 'Core Service' | 'Custom Solution & Consulting' | 'Creative Add-On';

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  pillar: 'Digital Marketing' | 'AI & Automation' | 'Data & Analytics' | 'Web & Software' | 'Creative Studio';
  maturity: OfferingMaturity;
  summary: string;
  outcome: string;
  icon: ServiceIconName;
  subServices: string[];
  badge?: string;
}

/**
 * Modular company service divisions for Vectarise Analytics.
 * Add, remove, or reorder individual sub-services or pillars here without
 * modifying any UI layout components.
 */
export const coreServices: ServiceItem[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    pillar: 'Digital Marketing',
    maturity: 'Core Service',
    badge: 'Growth Channels',
    summary:
      'Strategic search, paid acquisition and content systems engineered to attract qualified audiences and turn visibility into measurable enquiries.',
    outcome: 'Stronger market visibility, targeted traffic and disciplined campaign performance.',
    icon: 'megaphone',
    subServices: [
      'Search Engine Optimization (SEO)',
      'Google Ads',
      'Meta Ads',
      'Social Media Marketing',
      'Content Marketing',
      'Lead Generation',
      'Marketing Analytics',
      'Campaign Performance Optimization',
    ],
  },
  {
    id: 'ai-automation',
    title: 'Artificial Intelligence & Automation',
    shortTitle: 'AI & Automation',
    pillar: 'AI & Automation',
    maturity: 'Custom Solution & Consulting',
    badge: 'Intelligent Systems',
    summary:
      'Practical AI agents, workflow automation and outreach prototypes designed to reduce repetitive manual effort and accelerate operational speed.',
    outcome: 'Custom AI workflows, agentic prototypes and automated business processes.',
    icon: 'bot',
    subServices: [
      'AI Agent Development',
      'Agentic AI Solutions',
      'AI Lead Generation and Sales Automation',
      'AgentSDR (Solution Concept)',
      'OpenOutreach (Solution Concept)',
      'Business Process Automation',
      'Custom AI Assistants',
      'Workflow Automation',
      'AI Integration and Consulting',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    shortTitle: 'Data & Analytics',
    pillar: 'Data & Analytics',
    maturity: 'Core Service',
    badge: 'Decision Intelligence',
    summary:
      'Structured business intelligence, reporting dashboards and analytics architectures that convert raw operational and marketing data into clear decisions.',
    outcome: 'Accurate tracking, unified dashboards and actionable operational visibility.',
    icon: 'barChart3',
    subServices: [
      'Business Intelligence',
      'Data Analytics',
      'Marketing Analytics',
      'Reporting and Dashboards',
      'Data Visualization',
      'Predictive Analytics',
      'Custom Analytics Solutions',
    ],
  },
  {
    id: 'web-software-development',
    title: 'Web & Software Development',
    shortTitle: 'Web & Software',
    pillar: 'Web & Software',
    maturity: 'Core Service',
    badge: 'Engineering',
    summary:
      'Modern business websites, e-commerce platforms, custom web applications and internal software built for speed, reliability and scale.',
    outcome: 'Conversion-focused websites, web apps and tailored business software.',
    icon: 'code2',
    subServices: [
      'Business Websites',
      'E-commerce Websites',
      'Custom Web Applications',
      'Internal Business Tools',
      'SaaS Product Development',
      'Software Integration',
      'Website Maintenance',
    ],
  },
];

export interface AISolutionSpotlight {
  id: string;
  name: string;
  status: 'Active Service' | 'Solution Concept' | 'Custom Build';
  category: string;
  description: string;
  capabilities: string[];
}

export const aiSolutionsList: AISolutionSpotlight[] = [
  {
    id: 'agent-sdr',
    name: 'AgentSDR',
    status: 'Solution Concept',
    category: 'AI Lead Generation & Sales Automation',
    description:
      'An agentic sales-development workflow concept structured to assist with lead research, qualification sequencing and personalised outreach preparation.',
    capabilities: [
      'Structured prospect qualification logic',
      'Multi-step outreach drafting workflows',
      'Human-in-the-loop review before dispatch',
    ],
  },
  {
    id: 'open-outreach',
    name: 'OpenOutreach',
    status: 'Solution Concept',
    category: 'Automated Outreach Architecture',
    description:
      'A modular outbound automation framework designed to connect CRM records, campaign triggers and scheduled follow-ups cleanly.',
    capabilities: [
      'Configurable multi-channel workflow triggers',
      'Clean CRM & spreadsheet integration hooks',
      'Transparent activity logging and reporting',
    ],
  },
  {
    id: 'custom-ai-assistants',
    name: 'Custom AI Assistants & Workflow Automation',
    status: 'Custom Build',
    category: 'Business Process Automation',
    description:
      'Tailored internal AI assistants, document/transaction extraction pipelines and cross-tool automations built around real operational bottlenecks.',
    capabilities: [
      'Document, SMS & receipt extraction pipelines',
      'Automated spreadsheet, SQLite & webhook sync',
      'AI consulting & safe deployment guardrails',
    ],
  },
];

/** Optional creative studio add-on supporting campaigns and video content */
export const specializedAddOnServices: ServiceItem[] = [
  {
    id: 'voice-over-services',
    title: 'Voice Over & Ad Audio Production (Tamil & English)',
    shortTitle: 'Voice Over (Tamil & English)',
    pillar: 'Creative Studio',
    maturity: 'Creative Add-On',
    badge: 'Creative Add-On',
    summary:
      'Clear, audience-ready voice recording in Tamil and English to support video ads, explainer walkthroughs, corporate modules and phone greetings.',
    outcome: 'Cohesive regional and English audio assets aligned with brand campaigns.',
    icon: 'mic',
    subServices: [
      'Commercials & Ad Promos (Meta & YouTube)',
      'Explainer & Brand Video Narration',
      'Corporate & E-Learning Voice Delivery',
      'Podcast Intros & Phone IVR Greetings',
    ],
  },
];
