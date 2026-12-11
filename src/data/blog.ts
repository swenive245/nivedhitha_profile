export type BlogCategory =
  | 'SEO Tips'
  | 'Digital Marketing'
  | 'Google Ads'
  | 'Social Media Marketing'
  | 'Website Development'
  | 'E-commerce Growth'
  | 'Lead Generation';

export const blogCategories: BlogCategory[] = [
  'SEO Tips',
  'Digital Marketing',
  'Google Ads',
  'Social Media Marketing',
  'Website Development',
  'E-commerce Growth',
  'Lead Generation',
];

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  statusLabel: 'Sample Article' | 'Draft Insight' | 'Published';
  readTime: string;
  publishedDate: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  keyTakeaway: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'practical-seo-checklist-for-small-business-websites',
    title: 'A Practical SEO Foundation Checklist for Small Business Websites',
    category: 'SEO Tips',
    statusLabel: 'Sample Article',
    readTime: '4 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'Before chasing advanced link tactics, make sure search engines and real visitors can clearly understand what you offer and where you serve.',
    sections: [
      {
        heading: 'Start with clear service pages and search intent',
        paragraphs: [
          'Many small business websites group every offering onto a single generic page. Creating focused pages for each core service makes it easier for both visitors and search engines to match your business to specific queries.',
        ],
        bullets: [
          'Use one clear H1 heading per page describing the service and audience.',
          'Write descriptive title tags and meta descriptions without keyword stuffing.',
          'Include location context naturally if you serve local or regional clients.',
        ],
      },
      {
        heading: 'Keep technical hygiene clean',
        paragraphs: [
          'Fast mobile loading, clean navigation links, compressed images with descriptive alt text and a valid XML sitemap form the baseline for sustainable organic visibility.',
        ],
      },
    ],
    keyTakeaway:
      'SEO works best when technical clarity, helpful copy and patient consistency reinforce each other.',
  },
  {
    slug: 'structuring-google-ads-for-high-intent-enquiries',
    title: 'How to Structure Google Ads Around Buyer Intent Instead of Broad Clicks',
    category: 'Google Ads',
    statusLabel: 'Draft Insight',
    readTime: '5 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'Wasted ad spend often comes from overly broad targeting and sending every click to a generic homepage. Here is a cleaner structure.',
    sections: [
      {
        heading: 'Separate commercial intent from research queries',
        paragraphs: [
          'People searching for pricing, consultations or nearby providers have very different intent from people reading broad definitions. Organizing ad groups around specific intent keeps messaging relevant.',
        ],
        bullets: [
          'Pair tightly themed keywords with matching ad copy.',
          'Maintain a proactive negative keyword list from week one.',
          'Configure conversion tracking for real enquiries before scaling budget.',
        ],
      },
    ],
    keyTakeaway:
      'Alignment between search term, ad headline and landing page drives stronger lead quality.',
  },
  {
    slug: 'meta-ads-multi-placement-creative-planning',
    title: 'Planning Meta Ads Creatives Across Feeds, Stories and Reels',
    category: 'Social Media Marketing',
    statusLabel: 'Sample Article',
    readTime: '4 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'An ad that looks sharp in a square feed placement can easily get cropped or obscured in Reels and Stories without intentional layout planning.',
    sections: [
      {
        heading: 'Design for mobile safe zones first',
        paragraphs: [
          'Most Facebook and Instagram impressions happen on mobile screens where UI overlays sit along the top and bottom edges. Previewing every placement before publishing avoids unreadable headlines or hidden CTAs.',
        ],
        bullets: [
          'Keep core headlines and offers centered inside safe margins.',
          'Test clear visual variations alongside concise primary text.',
          'Align the ad promise directly with the destination form or landing page.',
        ],
      },
    ],
    keyTakeaway:
      'Checking multi-placement previews before launch protects both brand clarity and ad performance.',
  },
  {
    slug: 'why-conversion-focused-websites-improve-marketing-roi',
    title: 'Why Every Paid & Organic Campaign Needs a Conversion-Focused Website',
    category: 'Website Development',
    statusLabel: 'Draft Insight',
    readTime: '4 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'Driving traffic to a slow or confusing website leaks value from every marketing channel. Here is what makes a service website convert better.',
    sections: [
      {
        heading: 'Clarity beats cleverness in the first five seconds',
        paragraphs: [
          'Visitors arriving from Google Search or Instagram decide within seconds whether your business is relevant and trustworthy. Clear headings, scannable benefits and accessible contact options remove hesitation.',
        ],
        bullets: [
          'Make primary CTAs visible without hunting through menus.',
          'Ensure mobile typography, spacing and WhatsApp/enquiry buttons feel effortless.',
          'Build clean analytics events so you know which pages spark enquiries.',
        ],
      },
    ],
    keyTakeaway:
      'Your website is the hub where SEO, ads and social efforts turn into real business conversations.',
  },
  {
    slug: 'ecommerce-product-page-essentials-for-growing-brands',
    title: 'Essential Elements of High-Trust E-Commerce Product & Collection Pages',
    category: 'E-commerce Growth',
    statusLabel: 'Sample Article',
    readTime: '5 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'Whether running on Shopify or a custom storefront, clear product storytelling, transparent delivery details and easy enquiry options build buyer confidence.',
    sections: [
      {
        heading: 'Answer buyer questions before they leave the page',
        paragraphs: [
          'Shoppers hesitate when pricing, sizing, customization options or delivery timelines are buried. Putting key reassurance points beside the primary action reduces drop-offs.',
        ],
        bullets: [
          'Highlight starting price, delivery coverage and key differentiators clearly.',
          'Provide direct WhatsApp support for bulk or custom orders when relevant.',
          'Optimize product titles and descriptions for search as well as shoppers.',
        ],
      },
    ],
    keyTakeaway:
      'Clear product information and frictionless mobile ordering work hand-in-hand to lift conversions.',
  },
  {
    slug: 'building-a-sustainable-digital-marketing-roadmap',
    title: 'How Small Businesses Can Prioritize Digital Marketing Without Overextending',
    category: 'Digital Marketing',
    statusLabel: 'Draft Insight',
    readTime: '4 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'You do not need to be active on every platform at once. Sequencing your website, tracking and traffic channels keeps growth manageable.',
    sections: [
      {
        heading: 'Sequence foundation before scale',
        paragraphs: [
          'Start with a clear website and basic analytics tracking, establish local and core SEO visibility, and then layer targeted Google or Meta campaigns where your buyers already spend time.',
        ],
      },
    ],
    keyTakeaway:
      'Focused execution on two or three right channels outperforms scattered activity across ten.',
  },
  {
    slug: 'connecting-lead-generation-forms-with-clean-analytics',
    title: 'Measuring Lead Generation Properly: Beyond Clicks and Impressions',
    category: 'Lead Generation',
    statusLabel: 'Sample Article',
    readTime: '4 min read',
    publishedDate: 'Sample Draft',
    excerpt:
      'Knowing how many people visited your site is useful, but knowing which campaigns drove qualified enquiries is what informs smarter decisions.',
    sections: [
      {
        heading: 'Track meaningful actions consistently',
        paragraphs: [
          'Consistent UTM parameters, form submission events and WhatsApp click tracking give small businesses clear visibility into how marketing contributes to real conversations.',
        ],
      },
    ],
    keyTakeaway:
      'Simple, accurate tracking beats complex dashboards nobody reads.',
  },
];
