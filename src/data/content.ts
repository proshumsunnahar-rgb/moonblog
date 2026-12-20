export type PageTab = 'portfolio' | 'blog' | 'about';

export type ProjectCategory = 'all' | 'seo' | 'social' | 'ads';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  client: string;
  role: string;
  summary: string;
  deliverables: string[];
  artworkId: 'seo' | 'social' | 'ads' | 'content' | 'email' | 'local';
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  topic: string;
  excerpt: string;
  paragraphs: string[];
}

export const PROFILE_NAME = 'Mst. Shamsun Akter Shahida';
export const PROFILE_ROLE = 'Digital Marketer';
export const PROFILE_EMAIL = 'pro.shumsunnahar@gmail.com';
export const PROFILE_PHONE = '01326821781';
export const PROFILE_PHOTO = '/assets/aistudio/WhatsApp_Image_2026-12-05_at_8.33.13_PM_22132a5b.jpeg';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'organic-seo-growth',
    title: 'Organic SEO Strategy',
    subtitle: 'Technical audit, keyword mapping, and on-page optimization',
    category: 'seo',
    year: '2026',
    client: 'Retail E-Commerce Brand',
    role: 'SEO Strategist',
    summary:
      'Built a structured search roadmap covering technical crawl fixes, commercial keyword clustering, internal linking, and clean product page copy designed for long-term organic discovery.',
    deliverables: ['Technical SEO Audit', 'Keyword Roadmap', 'On-Page Optimization'],
    artworkId: 'seo',
  },
  {
    id: 'social-media-launch',
    title: 'Social Media Campaign',
    subtitle: 'Content calendar, visual direction, and audience engagement',
    category: 'social',
    year: '2026',
    client: 'Lifestyle & Fashion Store',
    role: 'Social Media Marketer',
    summary:
      'Planned and executed a cohesive multi-platform launch across Facebook and Instagram, pairing short-form storytelling hooks with clear community response routines.',
    deliverables: ['Content Calendar', 'Copy & Hook Library', 'Engagement Playbook'],
    artworkId: 'social',
  },
  {
    id: 'meta-google-ads',
    title: 'Paid Acquisition Funnel',
    subtitle: 'Targeted Meta & Google Ads setup with landing page alignment',
    category: 'ads',
    year: '2025',
    client: 'Online Education Platform',
    role: 'Performance Marketer',
    summary:
      'Structured full-funnel ad sets across search intent and social retargeting, aligning ad copy directly with clear landing page offers and conversion tracking.',
    deliverables: ['Campaign Architecture', 'Audience Targeting', 'Conversion Tracking'],
    artworkId: 'ads',
  },
  {
    id: 'content-storytelling',
    title: 'Content & Blog Engine',
    subtitle: 'Search-focused editorial plan built to earn trust and inquiries',
    category: 'seo',
    year: '2025',
    client: 'B2B Service Agency',
    role: 'Content Marketer',
    summary:
      'Created an approachable editorial calendar answering real customer questions, improving readability, and guiding blog readers naturally toward service inquiries.',
    deliverables: ['Topic Clusters', 'Editorial Briefs', 'SEO Copywriting'],
    artworkId: 'content',
  },
  {
    id: 'email-retention',
    title: 'Email Retention Flows',
    subtitle: 'Welcome sequences and promotional campaigns that convert',
    category: 'ads',
    year: '2025',
    client: 'Direct-to-Consumer Brand',
    role: 'Email Marketing Specialist',
    summary:
      'Designed concise, human-sounding welcome and follow-up email sequences focused on clear subject lines, mobile readability, and repeat customer engagement.',
    deliverables: ['Welcome Sequence', 'Campaign Copy', 'A/B Subject Testing'],
    artworkId: 'email',
  },
  {
    id: 'local-brand-presence',
    title: 'Local Search Presence',
    subtitle: 'Google Business Profile setup and regional visibility plan',
    category: 'social',
    year: '2024',
    client: 'Local Hospitality Business',
    role: 'Digital Marketing Consultant',
    summary:
      'Refreshed local listings, brand messaging, and customer review workflows to help nearby customers discover services quickly and reach out with confidence.',
    deliverables: ['Local SEO Setup', 'Listing Optimization', 'Review Strategy'],
    artworkId: 'local',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'clarity-beats-louder-ads',
    title: 'Why clear messaging outperforms louder ad creatives',
    date: 'December 2026',
    readTime: '4 min read',
    topic: 'Paid Ads',
    excerpt:
      'Before raising ad spend, tighten the promise. A simple sentence that names the real problem will beat crowded promotional banners every time.',
    paragraphs: [
      'When a campaign slows down, the first instinct is often to add brighter urgency badges, longer headlines, or extra targeting layers. Yet most underperforming ads fail for a much simpler reason: people scroll past because the message feels vague.',
      'Clear digital marketing speaks to one real reader at a time. Naming who the offer is for, what changes for them, and the single next step to take immediately lowers friction across Facebook, Instagram, and Google Search.',
      'Start every campaign draft with one honest sentence. Once that sentence earns attention on its own, visuals and targeting amplify what already works.',
    ],
  },
  {
    id: 'building-search-content-for-humans',
    title: 'SEO content that reads like a helpful conversation',
    date: 'November 2026',
    readTime: '3 min read',
    topic: 'SEO',
    excerpt:
      'Modern search rewards clarity, structure, and real answers over repetitive keyword stuffing.',
    paragraphs: [
      'Good SEO starts by listening to the exact questions customers ask before they buy. Turning those questions into clear headings and straightforward explanations naturally aligns your page with search intent.',
      'Short paragraphs, scannable subheadings, and accurate internal links make pages effortless for both readers and search crawlers to follow.',
      'Treat search optimization as hospitality: help people find the exact answer they came for without making them hunt through filler.',
    ],
  },
  {
    id: 'consistent-social-media-without-burnout',
    title: 'Planning a calm, consistent social media calendar',
    date: 'October 2026',
    readTime: '4 min read',
    topic: 'Social Media',
    excerpt:
      'Posting thoughtfully three times a week with a clear theme beats scrambling for daily trends.',
    paragraphs: [
      'Strong social media accounts rarely rely on chasing every passing trend. Instead, they rotate reliably between a few clear pillars: teaching something useful, sharing real behind-the-scenes work, and inviting simple conversations.',
      'Batching captions and visuals once a week keeps tone consistent and frees up daily energy to reply thoughtfully to comments and messages—where real customer trust is actually built.',
      'Consistency compounds faster when the system feels sustainable.',
    ],
  },
  {
    id: 'turning-website-visitors-into-conversations',
    title: 'Making it effortless for potential clients to reach out',
    date: 'September 2026',
    readTime: '3 min read',
    topic: 'Strategy',
    excerpt:
      'Putting your email, phone number, and a friendly contact button in plain sight removes the final hesitation before someone says hello.',
    paragraphs: [
      'A surprising number of service websites bury contact details behind confusing dropdowns and overly long forms. Even warm leads sometimes leave simply because reaching out feels like work.',
      'A welcoming portrait, a plain summary of how you help, and direct email and phone links build immediate credibility. Visitors want to know a real, approachable professional is on the other side.',
      'Make the front door simple, warm, and easy to open.',
    ],
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FuturePlanItem {
  horizon: string;
  label: string;
  title: string;
  description: string;
  focus: string[];
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Search Engine Optimization',
    description:
      'Technical audits, keyword research, and clean on-page structure that help your website earn steady organic visibility.',
    scope: 'Site Audit · Keyword Mapping · On-Page SEO',
  },
  {
    number: '02',
    title: 'Social Media Management',
    description:
      'Thoughtful content calendars, clear brand copy, and consistent community engagement across Facebook and Instagram.',
    scope: 'Content Planning · Captions · Audience Care',
  },
  {
    number: '03',
    title: 'Paid Advertising & Funnels',
    description:
      'Goal-driven Meta and Google Ads setups aligned with clear landing pages and practical conversion tracking.',
    scope: 'Meta Ads · Google Ads · Retargeting',
  },
  {
    number: '04',
    title: 'Content & Email Marketing',
    description:
      'Helpful articles, welcome sequences, and newsletter campaigns written to build long-term customer trust.',
    scope: 'Blog Strategy · Welcome Flows · Newsletter Copy',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Audit',
    description:
      'Reviewing your current online presence, audience behavior, competitors, and realistic business goals.',
  },
  {
    number: '02',
    title: 'Strategy & Roadmap',
    description:
      'Organizing priorities into a clear channel plan with content pillars, keyword themes, and campaign milestones.',
  },
  {
    number: '03',
    title: 'Execution & Messaging',
    description:
      'Publishing optimized pages, launching ad sets, and coordinating consistent social and email communication.',
  },
  {
    number: '04',
    title: 'Review & Refinement',
    description:
      'Evaluating real search, engagement, and inquiry trends regularly so efforts stay focused on what works.',
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: 'Search & Analytics',
    items: ['Google Search Console', 'Google Analytics 4', 'Keyword Planner', 'Screaming Frog'],
  },
  {
    category: 'Paid & Social',
    items: ['Meta Ads Manager', 'Google Ads', 'Instagram Insights', 'LinkedIn Campaign Manager'],
  },
  {
    category: 'Content & Workflow',
    items: ['WordPress', 'Mailchimp', 'Canva & Figma', 'Notion & Google Sheets'],
  },
];

export const FUTURE_PLANS: FuturePlanItem[] = [
  {
    horizon: '2026',
    label: 'Near-Term Focus',
    title: 'Stronger performance & SEO systems',
    description:
      'Expanding hands-on work with local and e-commerce brands to build repeatable search visibility, cleaner ad funnels, and clearer landing page messaging.',
    focus: ['Conversion Audits', 'Technical SEO Depth', 'Full-Funnel Retargeting'],
  },
  {
    horizon: '2027',
    label: 'Education & Resources',
    title: 'Practical marketing playbooks & mentoring',
    description:
      'Publishing straightforward templates, campaign checklists, and bilingual guides in Bengali and English to help small business owners and aspiring marketers work confidently.',
    focus: ['Content Templates', 'SEO Checklists', '1-on-1 Mentoring'],
  },
  {
    horizon: '2028',
    label: 'Long-Term Vision',
    title: 'An independent boutique growth studio',
    description:
      'Building a small, calm consultancy pairing strategy, content, and honest performance marketing for thoughtful brands across Bangladesh and international markets.',
    focus: ['Brand Partnerships', 'Dedicated Strategy Team', 'Global Remote Clients'],
  },
];

export const UPCOMING_PORTFOLIO_ITEMS = [
  {
    id: 'bilingual-hub',
    number: '01',
    title: 'Bilingual Marketing Resource Hub',
    timeline: 'Planned · Early 2027',
    description:
      'A free collection of simple SEO, Facebook Ads, and content calendar starter guides written clearly for local founders.',
  },
  {
    id: 'ecommerce-playbook',
    number: '02',
    title: 'E-Commerce Launch Playbook',
    timeline: 'In Planning · 2027',
    description:
      'A step-by-step blueprint connecting product page SEO, launch week social posts, and follow-up email sequences.',
  },
  {
    id: 'small-business-workshops',
    number: '03',
    title: 'Small Business Digital Workshops',
    timeline: 'Upcoming · 2027–2028',
    description:
      'Interactive online sessions covering how to read analytics, plan monthly content, and run focused ad budgets responsibly.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do we start working together?',
    answer:
      'Send a short message using the Say hey! button, email pro.shumsunnahar@gmail.com, or call 01326821781. We will begin with a friendly conversation about your goals and current online presence.',
  },
  {
    question: 'Which types of businesses do you work with?',
    answer:
      'I enjoy working with e-commerce stores, service-based businesses, online education platforms, and growing local brands looking for clear, sustainable digital marketing.',
  },
  {
    question: 'Should I focus on SEO or paid advertising first?',
    answer:
      'It depends on your timeline. Paid ads help test messaging and bring immediate visibility, while SEO builds steady long-term organic traffic. Most growing brands benefit from combining both thoughtfully.',
  },
  {
    question: 'Do you take on one-time audits as well as ongoing work?',
    answer:
      'Yes. You can reach out for a focused SEO or social media audit to get a clear action plan, or partner on ongoing monthly campaign management and content planning.',
  },
];

