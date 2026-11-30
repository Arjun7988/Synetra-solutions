export type Industry = {
  slug: string;
  title: string;
  icon: 'landmark' | 'shopping' | 'heart';
  image: string;
  summary: string;
  overview: string;
  points: string[];
  hasDetail?: boolean;
  detail?: {
    tagline: string;
    titles: { overview: string; challenges: string; cta: string };
    intro: string[];
    challenges: { title: string; text: string }[];
    help: { title: string; text: string; service: string }[];
    services: string[];
  };
};

export const industries: Industry[] = [
  {
    slug: 'financial-services',
    title: 'Financial Services',
    icon: 'landmark',
    image: '/images/finance-detail.jpg',
    summary: 'Secure, compliant technology for banks, lenders, insurers and fintechs.',
    overview:
      'Financial institutions are asked to move faster while carrying more regulation and more risk than almost any other sector. We help them modernise core systems, put AI to work on fraud and risk, and hire the specialists who are hardest to find.',
    points: ['AI-driven fraud and anomaly detection', 'Legacy core modernisation and cloud migration', 'Compliance-ready data and reporting'],
    hasDetail: true,
    detail: {
      tagline: 'Modernise with confidence: secure technology, trusted data and specialist talent for regulated finance.',
      titles: { overview: 'Speed and control, at the same time.', challenges: 'What we hear from financial leaders.', cta: 'Modernise without adding risk.' },
      intro: [
        'Banks, lenders, insurers and fintechs face the same squeeze: customers expect digital speed, regulators expect complete control, and the systems underneath were often built decades ago.',
        'Synetra helps financial organisations move forward without adding risk. We combine AI, cloud and data expertise with deep knowledge of compliance-heavy environments, and we can staff the specialist roles your programmes depend on.',
      ],
      challenges: [
        { title: 'Fraud and financial risk', text: 'Attack patterns change faster than rule-based systems can keep up.' },
        { title: 'Regulatory pressure', text: 'Reporting, audit trails and data privacy demands keep growing.' },
        { title: 'Legacy core systems', text: 'Ageing platforms slow product launches and raise running costs.' },
        { title: 'Scarce specialist talent', text: 'Cloud, data and AI engineers with finance experience are hard to hire.' },
      ],
      help: [
        { title: 'AI for fraud and risk', text: 'Models that score transactions in real time and send analysts the alerts that matter.', service: 'ai-solutions' },
        { title: 'Core modernisation and cloud', text: 'Phased migration of legacy workloads to secure, compliant AWS or Azure environments.', service: 'project-solutions' },
        { title: 'Governed, audit-ready data', text: 'Data quality, lineage and reporting that stand up to regulatory review.', service: 'data-intelligence' },
        { title: 'Specialist finance IT talent', text: 'Pre-screened engineers, architects and leaders who know regulated environments.', service: 'staffing-solutions' },
      ],
      services: ['ai-solutions', 'project-solutions', 'data-intelligence', 'staffing-solutions'],
    },
  },
  {
    slug: 'consumer-retail',
    title: 'Consumer & Retail',
    icon: 'shopping',
    image: '/images/industry-2.jpg',
    summary: 'Data, AI and talent that help brands know their customers and move with demand.',
    overview:
      'Retail margins are won on knowing customers and getting stock in the right place. We connect commerce, supply chain and customer data, add personalisation and forecasting, and flex your team for seasonal peaks.',
    points: ['Personalisation and recommendation engines', 'Demand forecasting and unified omnichannel data', 'Scalable teams for seasonal peaks'],
    hasDetail: true,
    detail: {
      tagline: 'Know your customers better, keep shelves stocked and grow across every channel.',
      titles: { overview: 'Every channel, one view of the customer.', challenges: 'What retail and consumer brands tell us.', cta: 'Ready to sell smarter?' },
      intro: [
        'Shoppers move between stores, websites, apps and social media, and they expect a consistent experience everywhere. Behind the scenes, retailers juggle stock, pricing, promotions and supply chains that change every week.',
        'Synetra helps consumer and retail businesses bring their data together, use AI to personalise and forecast, and modernise the systems that run their stores and online channels. When demand peaks, we can scale your team quickly.',
      ],
      challenges: [
        { title: 'Disconnected channels', text: 'Store, online and app data sit in separate systems.' },
        { title: 'Demand swings', text: 'Seasonal peaks and trends make stock planning difficult.' },
        { title: 'Rising customer expectations', text: 'Shoppers want relevant offers and fast, smooth service.' },
        { title: 'Peak-season staffing', text: 'Technology teams are stretched during big sales and launches.' },
      ],
      help: [
        { title: 'Personalisation with AI', text: 'Product recommendations and offers based on each customer’s behaviour.', service: 'ai-solutions' },
        { title: 'Unified customer and sales data', text: 'One view of customers, orders and stock across every channel.', service: 'data-intelligence' },
        { title: 'Modern commerce platforms', text: 'Cloud-based, connected systems for stores, e-commerce and supply chain.', service: 'project-solutions' },
        { title: 'Flexible technology teams', text: 'Extra developers, analysts and support staff for peak seasons.', service: 'staffing-solutions' },
      ],
      services: ['ai-solutions', 'data-intelligence', 'project-solutions', 'staffing-solutions'],
    },
  },
  {
    slug: 'healthcare-life-sciences',
    title: 'Health Care & Life Sciences',
    icon: 'heart',
    image: '/images/industry-3.jpg',
    summary: 'Privacy-first technology for providers, payers and research organisations.',
    overview:
      'Health organisations hold some of the most sensitive data there is. We help them use it responsibly, with secure cloud platforms, governed clinical and operational data, analytics for research, and hard-to-find specialist talent.',
    points: ['Secure, compliant cloud and data platforms', 'Clinical and operational analytics', 'Specialist health IT recruitment'],
    hasDetail: true,
    detail: {
      tagline: 'Secure, compliant technology that helps care teams and researchers do their best work.',
      titles: { overview: 'Better care and research, powered by trusted data.', challenges: 'Challenges we help health organisations solve.', cta: 'Let’s improve care, together.' },
      intro: [
        'Hospitals, clinics, insurers and life sciences companies handle highly sensitive information and work under strict regulations. At the same time, they need modern systems to improve patient care, reduce paperwork and speed up research.',
        'Synetra helps health and life sciences organisations modernise safely. We build secure cloud and data platforms, apply analytics and AI responsibly, and provide IT professionals who understand healthcare environments.',
      ],
      challenges: [
        { title: 'Data privacy and compliance', text: 'Patient data must stay secure and meet strict regulations.' },
        { title: 'Disconnected systems', text: 'Clinical, billing and research data rarely talk to each other.' },
        { title: 'Administrative workload', text: 'Manual paperwork takes time away from patient care.' },
        { title: 'Specialist skills gap', text: 'Health IT and data roles are difficult to fill.' },
      ],
      help: [
        { title: 'Secure cloud platforms', text: 'Compliant cloud environments with strong access control and monitoring.', service: 'project-solutions' },
        { title: 'Connected clinical and operational data', text: 'Governed data that brings clinical, operational and research systems together.', service: 'data-intelligence' },
        { title: 'Responsible AI and automation', text: 'Reduce paperwork and support clinicians with carefully governed AI tools.', service: 'ai-solutions' },
        { title: 'Health IT specialists', text: 'Experienced engineers, analysts and leaders for healthcare programmes.', service: 'staffing-solutions' },
      ],
      services: ['project-solutions', 'data-intelligence', 'ai-solutions', 'staffing-solutions'],
    },
  },
];

export const industryHref = (i: Industry) => (i.hasDetail ? `/industries/${i.slug}/` : `/industries/#${i.slug}`);
