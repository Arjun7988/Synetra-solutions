import type { ServiceSection } from './services';

/** Standard industry page: challenges + "How Synetra helps". */
export type StandardIndustryDetail = {
  sections?: never;
  tagline: string;
  titles: { overview: string; challenges: string; cta: string };
  intro: string[];
  challenges: { title: string; text: string }[];
  help: { title: string; text: string; service: string }[];
  services: string[];
};

/** Industry page built from custom sections (same renderer as custom service pages). */
export type CustomIndustryDetail = {
  tagline: string;
  sections: ServiceSection[];
  services: string[];
  ctaTitle?: string;
};

export type Industry = {
  slug: string;
  title: string;
  icon: 'landmark' | 'shopping' | 'heart' | 'shield' | 'network';
  image: string;
  /** Optional hero banner for the detail page (defaults to the shared page banner). */
  banner?: string;
  /** Optional Overview-section image on the detail page (defaults to `image`). */
  detailImage?: string;
  summary: string;
  overview: string;
  points: string[];
  hasDetail?: boolean;
  detail?: StandardIndustryDetail | CustomIndustryDetail;
};

export const industries: Industry[] = [
  {
    slug: 'financial-services',
    title: 'Financial Services',
    icon: 'landmark',
    image: '/images/industry-1.jpg',
    banner: '/images/banner-finance.jpg',
    detailImage: '/images/finance-detail.jpg',
    summary: 'Secure, compliant technology for banks, lenders, insurers and fintechs.',
    overview:
      // 10DLC-ORIGINAL: 'Secure, compliant IT for banks, lenders, insurers and fintechs: modern core systems, fraud detection and specialist talent.',
      'Secure, compliant IT for banks, lenders, insurers and fintechs: modern core systems, fraud detection and specialist expertise.',
    points: ['Fraud detection & compliance', 'Core banking modernisation'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions in the Banking and Financial Services Industry',
      ctaTitle: 'Modernise without adding risk.',
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Serving IT Solutions in the Banking and Financial Services Industry',
          items: [
            { text: 'In the banking and financial services industry, IT solutions are essential for enhancing operational efficiency, ensuring regulatory compliance, and providing superior customer service.' },
          ],
        },
        {
          id: 'solutions', nav: 'How IT Helps', layout: 'featureCards',
          title: 'Key IT Solutions for Banking & Finance',
          items: [
            { icon: 'landmark', title: 'Core & Digital Banking', text: 'Core banking systems streamline transaction processing, account management, and financial reporting, leading to improved efficiency and accuracy in daily operations. Digital banking platforms facilitate online and mobile banking, offering customers convenient access to financial services, including money transfers, bill payments, and loan applications.' },
            { icon: 'shield', title: 'Regulatory Compliance', text: 'Regulatory compliance is critical in this sector, and IT solutions such as compliance management software help banks adhere to regulations like the Dodd-Frank Act and Basel III. These solutions automate compliance checks, risk assessments, and reporting, reducing the risk of non-compliance and associated penalties.' },
            { icon: 'lock', title: 'Cybersecurity', text: 'Cybersecurity is another crucial aspect, as financial institutions are prime targets for cyber-attacks. IT solutions provide robust security measures, including encryption, intrusion detection systems (IDS), and multi-factor authentication (MFA), protecting sensitive customer data from unauthorized access and breaches.' },
            { icon: 'chart', title: 'Data Analytics', text: 'Data analytics tools help financial institutions analyze customer behavior, detect fraud, and optimize marketing strategies. By leveraging predictive analytics and machine learning, banks can enhance decision-making processes, personalize customer experiences, and identify new revenue opportunities.' },
          ],
        },
        {
          id: 'closing', nav: 'Closing', layout: 'statement',
          title: 'Overall, IT solutions enable banks and financial services companies to operate more efficiently, securely, and competitively, while meeting the evolving needs of their customers.',
          items: [],
        },
      ],
      services: ['ai-solutions', 'project-solutions', 'data-intelligence', 'staffing-solutions'],
    },
  },
  {
    slug: 'consumer-retail',
    title: 'Consumer & Retail',
    icon: 'shopping',
    image: '/images/industry-2.jpg',
    banner: '/images/banner-retail.jpg',
    detailImage: '/images/retail-detail.jpg',
    // 10DLC-ORIGINAL: summary: 'Data, AI and talent that help brands know their customers and move with demand.',
    summary: 'Data, AI and IT expertise that help brands know their customers and move with demand.',
    overview:
      'Technology that helps retail and CPG brands manage supply chains, understand customers and grow across every channel.',
    points: ['Supply chain & demand forecasting', 'Personalised customer experience'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions in the Consumer & Retail Industry',
      ctaTitle: 'Ready to sell smarter?',
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Serving IT Solutions in the Consumer & Retail Industry',
          items: [
            { text: "In today's fast-paced Consumer Packaged Goods (CPG) industry, staying ahead of the competition requires more than just innovative products. It demands a seamless integration of technology to streamline operations, enhance customer engagement, and drive overall efficiency. We specialize in delivering IT solutions tailored to the unique needs of the CPG sector. Our approach ensures you can adapt swiftly to market changes and consumer demands while optimizing your business processes." },
          ],
        },
        {
          id: 'solutions', nav: 'Our Solutions', layout: 'solutionBlocks',
          title: 'How We Help Consumer & Retail Businesses',
          items: [
            {
              icon: 'truck', title: 'Enhanced Supply Chain Management', text: '',
              points: [
                {label: 'Real-Time Tracking', text: 'Monitor inventory levels and shipments in real time to reduce stockouts and overstocks.' },
                {label: 'Demand Forecasting', text: 'Utilize advanced analytics to predict consumer demand and adjust production schedules accordingly.' },
                {label: 'Supplier Collaboration', text: 'Improve communication and coordination with suppliers through integrated platforms.' },
              ],
            },
            {
              icon: 'gauge', title: 'Improved Operational Efficiency', text: '',
              points: [
                {label: 'Automation', text: 'Automate repetitive tasks such as order processing, invoicing and inventory updates to save time and reduce errors.' },
                {label: 'Data Integration', text: 'Connect data from sales, inventory, finance and other systems into one unified view.' },
                {label: 'Process Optimization', text: 'Streamline workflows across departments to reduce delays and operating costs.' },
              ],
            },
            {
              icon: 'users', title: 'Superior Customer Experience', text: '',
              points: [
                {label: 'Personalized Marketing', text: 'Use data analytics to tailor marketing strategies and promotions to individual customer preferences.' },
                {label: 'Enhanced Engagement', text: 'Implement CRM systems to build stronger relationships and engage with customers through multiple channels.' },
                {label: 'Feedback Mechanisms', text: 'Collect and analyze customer feedback to continuously improve products and services.' },
              ],
            },
            {
              icon: 'chart', title: 'Strategic Decision-Making', text: '',
              points: [
                {label: 'Advanced Analytics', text: 'Make informed decisions with access to real-time data and predictive analytics.' },
                {label: 'Dashboard Reporting', text: 'Visualize key metrics and performance indicators through customizable dashboards.' },
                {label: 'Risk Management', text: 'Identify potential risks and develop strategies to mitigate them using data-driven insights.' },
              ],
            },
            {
              icon: 'cloud', title: 'Scalable Solutions', text: '',
              points: [
                {label: 'Future-Proof Technology', text: 'Implement scalable IT solutions that grow with your business and adapt to evolving market trends.' },
                {label: 'Cloud Integration', text: 'Leverage cloud technologies for flexible, scalable, and cost-effective solutions.' },
              ],
            },
          ],
        },
        {
          id: 'closing', nav: 'Closing', layout: 'statement',
          title: 'In the consumer & retail industry, IT solutions empower companies to innovate rapidly, improve operational efficiency, and respond agilely to market demands, driving sustainable growth and competitive advantage.',
          items: [],
        },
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
      'Secure, compliant IT for healthcare providers and research organisations, from EHR systems to advanced data analytics.',
    points: ['HIPAA & GDPR-ready solutions', 'Clinical & research data analytics'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions in the Health Care & Life Science Industry',
      ctaTitle: 'Let’s improve care, together.',
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Serving IT Solutions in the Health Care & Life Science Industry',
          items: [
            { text: 'We understand that the healthcare and life sciences industries face unique challenges and opportunities. Our mission is to provide innovative IT solutions that enhance patient care, streamline research, and drive operational efficiency. With our deep industry expertise and commitment to excellence, we empower organizations to achieve their goals through technology.' },
          ],
        },
        {
          id: 'why-us', nav: 'Why Synetra', layout: 'featureCards',
          title: 'Why Healthcare Organizations Choose Us',
          items: [
            { icon: 'award', title: 'Industry Expertise', text: 'Our team has extensive experience working with healthcare providers, research institutions, and life sciences organizations. We understand the complexities of the industry and tailor our solutions to meet your specific needs.' },
            { icon: 'bulb', title: 'Innovative Solutions', text: 'We leverage the latest technology trends to deliver state-of-the-art IT solutions. From electronic health records (EHR) systems to advanced data analytics, we provide tools that drive progress and improve outcomes.' },
            { icon: 'sliders', title: 'Customized Approach', text: 'Every organization is unique. We work closely with you to understand your challenges and objectives, crafting customized solutions that align with your strategic goals.' },
            { icon: 'shield', title: 'Compliance and Security', text: 'Navigating regulatory requirements and protecting sensitive data are critical. Our solutions are designed to meet industry standards such as HIPAA and GDPR, ensuring your data is secure and compliant.' },
          ],
        },
        {
          id: 'closing', nav: 'Closing', layout: 'statement',
          title: 'Overall, IT solutions enable health care & life science services companies to operate more efficiently, securely, and competitively, while meeting the evolving needs of their customers.',
          items: [],
        },
      ],
      services: ['project-solutions', 'data-intelligence', 'ai-solutions', 'staffing-solutions'],
    },
  },
  {
    slug: 'insurance',
    title: 'Insurance',
    icon: 'shield',
    image: '/images/industry-4.jpg',
    summary: 'Modern IT for insurers: faster claims, smarter underwriting and secure customer data.',
    overview: 'Modern IT for insurers: faster claims, smarter underwriting and secure, compliant policy and customer data.',
    points: ['Claims & policy system modernisation', 'AI for risk & fraud detection'],
  },
  {
    slug: 'telecommunications',
    title: 'Telecommunications',
    icon: 'network',
    image: '/images/industry-5.jpg',
    summary: 'IT that helps telecom providers run reliable networks and serve customers better.',
    overview: 'IT solutions that help telecom providers run reliable networks, manage large data volumes and serve customers better.',
    points: ['Network & OSS/BSS system support', 'Customer data & analytics'],
  },
];

export const industryHref = (i: Industry) => (i.hasDetail ? `/industries/${i.slug}/` : `/industries/#${i.slug}`);
