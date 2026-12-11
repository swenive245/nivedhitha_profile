export type PortfolioLabel =
  | 'Live Client Project'
  | 'Personal Project'
  | 'Concept Project'
  | 'Demonstration Project';

export type PortfolioCategory =
  | 'Business Website'
  | 'E-Commerce'
  | 'Web Application'
  | 'Personal Software'
  | 'SEO Audit'
  | 'Google Ads'
  | 'Meta Ads'
  | 'Marketing Analytics';

export type PortfolioPreviewTheme =
  | 'live-ecommerce'
  | 'local-automation'
  | 'local-income'
  | 'website'
  | 'ecommerce'
  | 'seo'
  | 'google-ads'
  | 'meta-ads'
  | 'analytics';

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  /** Additional applicable category/topic labels shown on the card and matched by filters */
  categories?: string[];
  label: PortfolioLabel;
  summary: string;
  objective: string;
  deliverables: string[];
  /** Visual accent theme key for crisp preview card */
  previewTheme: PortfolioPreviewTheme;
  /** Verified public external project URL (do not expose restricted admin URLs) */
  externalUrl?: string;
  /** Custom label for the external project CTA */
  externalLabel?: string;
  /** Non-clickable availability status for locally hosted or restricted-access projects */
  availabilityStatus?: string;
  featured?: boolean;
}

/**
 * Structured portfolio catalog.
 * Live client projects and personal software appear first, followed by
 * clearly labeled concept and demonstration frameworks.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'honeybee-learning-storefront',
    title: 'HoneyBee Learning',
    category: 'E-Commerce',
    categories: ['Business Website', 'E-Commerce', 'Web Application'],
    label: 'Live Client Project',
    externalUrl: 'https://honeybeelearning.co.in/',
    externalLabel: 'View Live Project',
    summary:
      "A live personalised children's learning and e-commerce platform offering customised activity books, reusable write-and-wipe books, educational kits, personalised storybooks and birthday return-gift collections.",
    objective:
      'Deliver a responsive online storefront that simplifies personalised product discovery, supports direct WhatsApp-based customer communication and includes a restricted-access administrative interface.',
    deliverables: [
      'Product catalogue and category navigation',
      'Personalised product offerings & birthday return-gift collections',
      'Product discovery and enquiry journeys',
      'WhatsApp-based customer communication',
      'Responsive storefront experience',
      'Restricted-access administrative management interface included',
    ],
    previewTheme: 'live-ecommerce',
    featured: true,
  },
  {
    id: 'bps-expense-tracker',
    title: 'BPS Expense Tracker',
    category: 'Personal Software',
    categories: ['Personal Software', 'Automation', 'AI Integration'],
    label: 'Personal Project',
    availabilityStatus: 'Locally Hosted — Demo Available on Request',
    summary:
      'A locally developed personal expense management platform integrating automated transaction ingestion, AI-assisted transaction extraction, SQLite storage, Google Sheets synchronisation and Telegram notifications.',
    objective:
      'Streamline daily expense capture, categorisation and monthly budget tracking on local infrastructure with automated mobile-to-sheet workflows.',
    deliverables: [
      'Expense tracking and transaction management',
      'Automated SMS-based transaction ingestion',
      'AI-assisted transaction extraction',
      'Local SQLite database storage',
      'Google Sheets integration & synchronisation',
      'Telegram notifications & approval workflows',
      'Financial summaries and reporting',
    ],
    previewTheme: 'local-automation',
    featured: true,
  },
  {
    id: 'bps-income',
    title: 'BPS Income',
    category: 'Personal Software',
    categories: ['Personal Software'],
    label: 'Personal Project',
    availabilityStatus: 'Locally Hosted — Demo Available on Request',
    summary:
      'A locally developed personal income management application built with Next.js, TypeScript and SQLite to organise and track income information and financial summaries.',
    objective:
      'Maintain an organised, private local workspace for recording income entries, reviewing structured summaries and managing financial records.',
    deliverables: [
      'Income entry organisation and tracking',
      'Local SQLite database persistence',
      'Structured financial summary views and charts',
      'Local data import and backup support',
    ],
    previewTheme: 'local-income',
    featured: true,
  },
  {
    id: 'business-website-demo',
    title: 'Service Consultancy Website & Lead Capture Architecture',
    category: 'Business Website',
    label: 'Demonstration Project',
    summary:
      'A fast, mobile-first corporate website concept structured to explain core services clearly and convert visitors into consultation enquiries.',
    objective:
      'Demonstrate clear messaging hierarchy, responsive navigation, service breakdowns and frictionless enquiry pathways for a growing B2B/local service firm.',
    deliverables: [
      'Responsive multi-section layout',
      'Service-specific enquiry routing',
      'On-page semantic HTML & technical SEO structure',
      'Accessible contact & WhatsApp CTA flows',
    ],
    previewTheme: 'website',
  },
  {
    id: 'ecommerce-storefront-demo',
    title: 'Specialty Retail & Gift Storefront Conversion Layout',
    category: 'E-Commerce',
    label: 'Demonstration Project',
    summary:
      'Conversion-oriented product showcase and category landing page layout designed for gift combos, curated collections and direct WhatsApp ordering.',
    objective:
      'Show how clear value callouts, bundle highlights and mobile-friendly CTAs reduce friction for first-time online shoppers.',
    deliverables: [
      'Product series & bundle landing pages',
      'Mobile-first checkout & WhatsApp ordering flow',
      'Trust & delivery clarity highlights',
      'Structured product metadata',
    ],
    previewTheme: 'ecommerce',
  },
  {
    id: 'meta-ads-multiplacement-concept',
    title: 'Education Brand Multi-Placement Meta Ads Concept',
    category: 'Meta Ads',
    label: 'Concept Project',
    summary:
      'Facebook & Instagram lead generation campaign concept structured around Advantage+ creative formatting across Feeds, Reels, Stories and Threads.',
    objective:
      'Illustrate how visual hierarchy, safe-zone creative adaptation and objective-led ad sets prepare a campaign for consistent multi-placement delivery.',
    deliverables: [
      'Campaign objective & audience funnel plan',
      'Feed, Story & Reels placement creative checks',
      'Lead form & landing page alignment',
      'Retargeting sequence blueprint',
    ],
    previewTheme: 'meta-ads',
  },
  {
    id: 'google-ads-strategy-concept',
    title: 'High-Intent Local & National Google Ads Campaign Structure',
    category: 'Google Ads',
    label: 'Concept Project',
    summary:
      'Search and Performance Max campaign planning framework mapping buyer intent keywords to dedicated ad groups and conversion actions.',
    objective:
      'Demonstrate disciplined account structure, keyword match hygiene and clear conversion tracking setup before launching paid spend.',
    deliverables: [
      'Intent-segmented keyword & negative keyword map',
      'Responsive Search Ad copy variations',
      'Campaign type selection (Search, Display, PMax)',
      'Conversion action & UTM tagging plan',
    ],
    previewTheme: 'google-ads',
  },
  {
    id: 'seo-audit-demonstration',
    title: 'Technical & On-Page SEO Audit Framework',
    category: 'SEO Audit',
    label: 'Demonstration Project',
    summary:
      'A structured website health and search-readiness audit covering crawlability, metadata, heading structure, local SEO signals and content gaps.',
    objective:
      'Show business owners a prioritized, plain-language SEO roadmap separating quick wins from longer-term content improvements.',
    deliverables: [
      'Crawl & indexability checklist',
      'Title, meta & heading hierarchy review',
      'Keyword & search intent mapping',
      'Core Web Vitals & mobile usability checks',
    ],
    previewTheme: 'seo',
  },
  {
    id: 'marketing-analytics-dashboard-demo',
    title: 'Lead & Channel Attribution Reporting Blueprint',
    category: 'Marketing Analytics',
    label: 'Demonstration Project',
    summary:
      'A clear executive reporting structure connecting website traffic sources, form submissions, WhatsApp clicks and ad spend clarity in one view.',
    objective:
      'Help business owners understand which channels drive genuine enquiries without wading through confusing marketing jargon.',
    deliverables: [
      'Event & conversion tracking plan',
      'UTM naming convention standard',
      'Channel-level enquiry breakdown layout',
      'Monthly review summary template',
    ],
    previewTheme: 'analytics',
  },
];
