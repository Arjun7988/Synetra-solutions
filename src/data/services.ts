import { flags } from './site';

export type Service = {
  slug: string;
  title: string;
  icon: 'brain' | 'crown' | 'users' | 'server' | 'database' | 'leaf';
  image?: string;
  summary: string;
  offerings: string[];
  hasDetail?: boolean;
  detail?: ServiceDetail;
  /** Hidden everywhere (menus, lists, form, no page generated) while true. Content is kept. See `flags` in site.ts. */
  hidden?: boolean;
};

/** A signature section that makes each service page different. */
export type Highlight = {
  kind: 'models' | 'roadmap' | 'stack' | 'journey' | 'impact';
  label: string;
  title: string;
  intro: string;
  items: { title: string; text?: string; points?: string[]; tag?: string }[];
};

/** Free-form sections for a service page that doesn't follow the standard template. */
export type ServiceSection = {
  id: string;
  nav: string;
  title: string;
  subtitle?: string;
  layout: 'intro' | 'cards' | 'checklist' | 'grid2' | 'numbered' | 'timeline' | 'panelGrid' | 'rows' | 'statement' | 'roadmap' | 'featureCards' | 'bigNumbers' | 'flow' | 'solutionBlocks';
  /** Lead paragraph shown under the heading (panelGrid). */
  intro?: string;
  /** Leave this section out of the "On this page" sidebar. */
  hideInNav?: boolean;
  items: { title?: string; text: string; icon?: string; points?: { label: string; text: string }[] }[];
};

export type CaseStudies = {
  id: string;
  nav: string;
  title: string;
  items: { icon: string; title: string; subtitle?: string; text: string; badge?: string }[];
};

/** A service page built from custom sections instead of the standard template. */
export type CustomServiceDetail = {
  tagline: string;
  sections: ServiceSection[];
  caseStudies?: CaseStudies;
  /** Also list the Industries section in the "On this page" sidebar. */
  showIndustriesInNav?: boolean;
};

export type ServiceDetail = StandardServiceDetail | CustomServiceDetail;

export type StandardServiceDetail = {
  sections?: never;
  tagline: string;
  titles: { overview: string; offer: string; useCases: string };
  overview: string[];
  offer: { title: string; text: string }[];
  highlight?: Highlight;
  approach: { title: string; text: string }[];
  useCases: { title: string; text: string; icon: string }[];
  outcomes: { value: string; label: string }[];
};

export const services: Service[] = [
  /* ------------------------------------------------------------------ AI */
  {
    slug: 'ai-solutions',
    title: 'AI Solutions',
    icon: 'brain',
    summary: 'Turn AI from an experiment into a working part of your business, from strategy to production.',
    offerings: ['AI strategy & roadmaps', 'Custom models & fine-tuning', 'AI agents & automation', 'Knowledge assistants (RAG)'],
    hasDetail: true,
    detail: {
      tagline: 'From AI Strategy to Real-World Results',
      sections: [
        {
          id: 'expertise', nav: 'AI expertise', layout: 'cards',
          title: 'End-to-End AI Expertise',
          subtitle: 'Customized AI Solutions Tailored to Solve Unique Business Challenges',
          items: [
            { icon: 'piggy', title: 'Cost Reduction', text: 'Streamlining processes to lower operational costs.' },
            { icon: 'workflow', title: 'Process Automation', text: 'Enabling efficient, large-scale AI deployments.' },
            { icon: 'trending', title: 'Revenue Enhancement', text: 'Analyze customer data and behaviors for personalized marketing, better customer segmentation, and retention strategies.' },
            { icon: 'rocket', title: 'Rapid AI Deployment', text: 'Reducing time to market for AI solutions.' },
            { icon: 'plug', title: 'Seamless Integration', text: 'Ensuring smooth integration with existing workflows.' },
          ],
        },
        {
          id: 'data-infrastructure', nav: 'Data infrastructure', layout: 'checklist',
          title: 'Optimizing Your Data Infrastructure for AI Success',
          items: [
            { text: 'Cloud computing enables necessary infrastructure without significant investments.' },
            { text: 'Flexible engagement tailored to infrastructure readiness level.' },
            { text: 'Collaboration with engineering teams or providing supplementary resources as needed.' },
          ],
        },
        {
          id: 'tailored', nav: 'Tailored solutions', layout: 'grid2',
          title: 'Tailored AI Solutions Across Industries',
          items: [
            { icon: 'target', title: 'Custom AI Solutions', text: 'Designed to tackle industry-specific challenges, providing competitive advantage.' },
            { icon: 'layers', title: 'Future-Proof Design', text: 'Ensuring AI infrastructure remains relevant as technology evolves.' },
            { icon: 'cloud', title: 'Cloud Strategy', text: 'Planning adoption and migration with minimized risks and optimized costs.' },
            { icon: 'gauge', title: 'Asset Management', text: 'From data governance to performance monitoring, ensuring operational efficiency.' },
          ],
        },
        {
          id: 'automation', nav: 'AI automation', layout: 'numbered',
          title: 'Driving Efficiency with AI Automation',
          items: [
            { title: 'Chatbots & Assistants', text: 'AI-driven virtual assistants for customer engagement.' },
            { title: 'Content Generation', text: 'Automated content creation for marketing and documentation.' },
            { title: 'Conversational AI', text: 'Real-time voice cloning for 24/7 customer service.' },
            { title: 'Retrieval Augmented Generation', text: 'Integrating document retrieval with generation models.' },
            { title: 'Model Fine-Tuning', text: 'Customizing AI models for specific domain needs.' },
            { title: 'AI Agents', text: 'Task-specific AI models for domain-centric applications.' },
            { title: 'Workflow Automation', text: 'Automating complex business workflows.' },
          ],
        },
      ],
      caseStudies: {
        id: 'case-studies', nav: 'Case studies',
        title: 'Case Studies of AI in Action',
        items: [
          {
            icon: 'audio', title: 'Transcription Engine', subtitle: 'Enhancing Quality Through Audio Transcription & AI Feedback',
            text: 'Built a comprehensive AI-powered transcription pipeline that converts customer service calls into text with high accuracy. Advanced AI layers summarize and score interactions, creating an automated 360° feedback loop that continuously improves representative performance. This solution proactively identifies calls needing extra attention, supporting long-term customer retention and enhancing service quality.',
          },
          {
            icon: 'shield', title: 'Fraud Detection', badge: 'Hundreds of QA hours saved weekly',
            text: 'Implemented a custom-built fraud detection solution that reduced QA workload by hundreds of hours per week while significantly boosting detection accuracy. This proprietary, client-specific language model (LLM) delivers real-time alerts and detailed daily reports. Key insights are provided via a live dashboard and high-priority email/text notifications, empowering the QA team with faster, data-driven responses.',
          },
          {
            icon: 'bot', title: 'Chat Bot',
            text: 'Designed a human-like AI bot for a leading online Psychic Conferences platform, which manages two-thirds of interactions through audio and one-third via chat. This intelligent bot engages customers with personalized, contextually relevant conversations, seamlessly emulating human interaction. This capability enables the client to scale operations and explore innovative business models centered around AI-driven customer experiences.',
          },
          {
            icon: 'cart', title: 'Recommendation Engine', badge: '+14% purchases',
            text: 'Developed a dynamic recommendation engine modeled after the "Netflix Style," allowing the client to showcase products in a way that resonates with each customer\'s preferences. This AI-driven approach, using historical purchase data to identify similar customer types, led to a 14% increase in purchases compared to a control group. The engine dynamically adjusts offerings on the website, maximizing relevance and enhancing customer satisfaction.',
          },
          {
            icon: 'scan', title: 'Energy Infrastructure Defect Detection', badge: '93% better defect detection',
            text: 'Replaced costly in-field inspections with drone-based AI, achieving a remarkable 93% improvement in defect detection accuracy. Leveraging warehoused drone imagery and sophisticated 3D modeling, this solution creates detailed models of asset conditions, enhancing predictive maintenance strategies and significantly reducing manual inspection costs.',
          },
        ],
      },
    },
  },

  /* ------------------------------------------------------------ Projects */
  {
    slug: 'project-solutions',
    title: 'Project Solutions',
    icon: 'server',
    summary: 'Cloud, infrastructure and integration projects delivered by accountable, managed teams.',
    offerings: ['Cloud migration · AWS & Azure', 'Infrastructure modernisation', 'System integration & DevOps', 'Cloud security & performance'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions for Project Solutions',
      showIndustriesInNav: true,
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Serving IT Solutions for Project Solutions',
          items: [
            { text: "At Synetra Solutions, we specialize in delivering comprehensive project solutions that drive success across various domains. Whether you're embarking on an SAP implementation or launching an AI-driven data management project, our expert team is here to provide end-to-end solutions that enhance efficiency, streamline processes, and deliver measurable results." },
          ],
        },
        {
          id: 'approach', nav: 'Our Approach', layout: 'timeline',
          title: 'Our Project Solutions Approach',
          items: [
            { title: 'End-to-End Expertise', text: 'We provide complete project solutions from inception to completion. Our team manages every aspect of your project, ensuring seamless execution and integration with your existing systems.' },
            { title: 'Tailored Solutions', text: "Understanding that each business is unique, we customize our solutions to align with your strategic objectives. Whether it's implementing SAP for enhanced enterprise resource planning or deploying AI technologies for smarter data management, our solutions are designed to meet your specific needs." },
            { title: 'Efficiency and Streamlining', text: 'Our solutions focus on improving operational efficiency and simplifying complex processes. By leveraging advanced technologies and industry best practices, we help you achieve smoother workflows and faster project turnaround times.' },
            { title: 'Scalable and Cost-Effective', text: 'We design our solutions to be scalable, so they can grow with your business. Our approach ensures that you receive high-value results without unnecessary costs, maximizing your investment and delivering a strong ROI.' },
            { title: 'Expert Team', text: 'Our team consists of experienced professionals with deep expertise in various technologies and project management disciplines. We bring the knowledge and skills needed to execute projects successfully and drive your business forward.' },
          ],
        },
      ],
    },
  },

  /* ------------------------------------------------------------ Staffing */
  {
    slug: 'staffing-solutions',
    title: 'Staffing Solutions',
    hidden: !flags.showStaffing, // 10DLC: hidden, content kept
    icon: 'users',
    summary: 'Skilled IT professionals when you need them, on contract, contract-to-hire or permanent terms.',
    offerings: ['Technical recruitment', 'Contract & contract-to-hire', 'Direct hire', 'Skill assessment & screening'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions for Staffing Solutions',
      showIndustriesInNav: true,
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Contingency IT Staffing: A Strategic Solution for Uncertain Times',
          items: [
            { text: "In today's fast-paced and ever-changing technology landscape, businesses face unprecedented challenges in maintaining a robust and agile IT workforce. Contingency IT staffing offers a flexible and effective solution to address these challenges, providing organizations with the ability to quickly adapt to shifting demands and unexpected needs." },
          ],
        },
        {
          id: 'approach', nav: 'Our Approach', layout: 'panelGrid',
          title: 'How We Do Contingency IT Staffing',
          intro: "Contingency IT staffing involves engaging temporary or contract IT professionals to supplement an organization's existing IT team on an as-needed basis. This approach allows businesses to rapidly respond to changing circumstances, such as:",
          items: [
            { icon: 'clipboard', text: 'Unexpected project requirements' },
            { icon: 'userminus', text: 'Staffing gaps due to illness or departure' },
            { icon: 'calendar', text: 'Increased workload or seasonal demands' },
            { icon: 'target', text: 'Specialized skill requirements' },
          ],
        },
        {
          id: 'benefits', nav: 'Benefits', layout: 'cards',
          title: 'Benefits of Contingency IT Staffing',
          items: [
            { icon: 'shuffle', title: 'Flexibility', text: 'Quickly scale up or down to meet changing demands' },
            { icon: 'piggy', title: 'Cost-effectiveness', text: 'Avoid long-term commitments and associated costs' },
            { icon: 'award', title: 'Access to specialized skills', text: 'Tap into a pool of experts with specific expertise' },
            { icon: 'zap', title: 'Enhanced productivity', text: 'Augment existing teams with fresh perspectives and skills' },
            { icon: 'shield', title: 'Risk mitigation', text: 'Reduce the impact of unexpected staffing disruptions' },
          ],
        },
        {
          id: 'use-cases', nav: 'Use Cases', layout: 'rows',
          title: 'When to Use Contingency IT Staffing',
          items: [
            { title: 'Project-based initiatives', text: 'Supplement teams for specific projects or initiatives' },
            { title: 'Peak periods', text: 'Address increased workload during seasonal or cyclical demands' },
            { title: 'Staffing gaps', text: 'Fill unexpected vacancies or absences' },
            { title: 'Technology migrations', text: 'Support transition to new technologies or systems' },
            { title: 'Disaster recovery', text: 'Ensure business continuity during unexpected disruptions' },
          ],
        },
        {
          id: 'closing', nav: 'Closing', layout: 'statement', hideInNav: true,
          title: 'Synetra Solutions enables organizations to navigate uncertainty with confidence, ensuring they have the right skills and expertise to drive success in an ever-changing technology landscape.',
          items: [],
        },
      ],
    },
  },

  /* ---------------------------------------------------- Executive Search */
  {
    slug: 'executive-search',
    title: 'Executive Search',
    hidden: !flags.showExecutiveSearch, // 10DLC: hidden, content kept
    icon: 'crown',
    summary: 'Confidential searches for the technology leaders who will set your direction.',
    offerings: ['CIO, CTO & CDO searches', 'Senior engineering leadership', 'Leadership assessment', 'Succession planning'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions for Executive Search',
      showIndustriesInNav: true,
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Finding the Right Leaders for Your Organization',
          items: [
            { text: 'We focus on identifying and attracting exceptional executive talent for leadership positions within organizations. Leveraging our deep industry knowledge and comprehensive search methodologies, we are dedicated to finding the perfect fit for your most critical roles.' },
          ],
        },
        {
          id: 'approach', nav: 'Our Approach', layout: 'roadmap',
          title: 'Our Executive Search Approach',
          items: [
            { title: 'Industry Expertise', text: "Our team brings a wealth of experience and deep understanding of various industries. This expertise allows us to navigate the talent landscape effectively and pinpoint executives who are not only skilled but also well-suited to your organization's specific needs." },
            { title: 'Comprehensive Search Methodologies', text: 'We employ a meticulous and multifaceted search process, utilizing both traditional and innovative methods to identify top-tier candidates. Our approach ensures that we reach the best talent available, whether they are actively seeking new opportunities or are passive candidates open to the right offer.' },
            { title: 'Rigorous Selection Process', text: 'Our thorough vetting process goes beyond reviewing resumes. We conduct in-depth interviews, assess leadership qualities, and evaluate cultural fit to ensure that each candidate meets your high standards and aligns with your organizational values.' },
            { title: 'Strategic Matching', text: "We focus on understanding your organization's unique culture, goals, and challenges. By aligning these with the skills and experiences of our candidates, we facilitate placements that foster long-term success for both the executive and your organization." },
            { title: 'Long-Term Success', text: "Our commitment extends beyond the placement. We strive to build enduring relationships by ensuring that the executives we place contribute meaningfully to your organization's growth and success." },
          ],
        },
        {
          id: 'closing', nav: 'Closing', layout: 'statement', hideInNav: true,
          title: 'At Synetra Solutions, we help you find the leaders who will guide your organization into the future, with a search process built on expertise, care and long-term partnership.',
          items: [],
        },
      ],
    },
  },

  /* ---------------------------------------------------- Data Intelligence */
  {
    slug: 'data-intelligence',
    title: 'Intelligence for Data Management',
    icon: 'database',
    summary: 'Clean, governed, connected data that your teams and your AI can trust.',
    offerings: ['Data strategy & governance', 'Data quality & MDM', 'Pipelines & engineering', 'BI dashboards & AI-ready data'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions for Intelligence for Data Management',
      showIndustriesInNav: true,
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Smarter Data Management with AI',
          items: [
            { text: "In today's data-driven world, managing vast amounts of information efficiently is crucial for success. At Synetra Solutions, we leverage the power of Artificial Intelligence (AI) and Machine Learning (ML) to revolutionize your data management processes, automate routine tasks, and uncover valuable insights." },
          ],
        },
        {
          id: 'services', nav: 'Our Services', layout: 'featureCards',
          title: 'Our AI-Driven Data Management Services',
          items: [
            { icon: 'database', title: 'Enhanced Data Management', text: 'Our AI solutions streamline data management by automating complex processes, improving data accuracy, and ensuring seamless integration across systems. From data cleansing and validation to intelligent data organization, we help you maintain a high-quality data environment that supports your business goals.' },
            { icon: 'workflow', title: 'Automated Routine Tasks', text: 'Free up valuable time and resources by automating repetitive and time-consuming data management tasks. Our AI technologies efficiently handle data entry, data migration, and routine updates, reducing human error and allowing your team to focus on strategic initiatives.' },
            { icon: 'trending', title: 'Advanced Data Insights', text: 'Unlock hidden patterns and trends within your data with our advanced AI and ML algorithms. We provide actionable insights that empower you to make data-driven decisions, optimize operations, and drive innovation. Our solutions turn raw data into a strategic asset, giving you a competitive edge.' },
          ],
        },
        {
          id: 'why-us', nav: 'Why Choose Us', layout: 'bigNumbers',
          title: 'Why Choose Our AI Solutions?',
          items: [
            { title: 'Innovative Technology', text: 'We utilize the latest advancements in AI and ML to provide cutting-edge data management solutions.' },
            { title: 'Tailored Solutions', text: 'Our services are customized to fit your unique data needs and business objectives, ensuring maximum impact.' },
            { title: 'Expert Team', text: 'Our skilled professionals bring extensive experience in AI and data management to deliver effective and reliable solutions.' },
          ],
        },
      ],
    },
  },

  /* ------------------------------------------------------- Environmental */
  {
    slug: 'environmental-data-science',
    title: 'Environmental Data Science Management',
    icon: 'leaf',
    summary: 'Environmental and sustainability data turned into reporting, insight and compliance.',
    offerings: ['Environmental monitoring data', 'ESG & sustainability reporting', 'Geospatial analytics', 'Regulatory compliance data'],
    hasDetail: true,
    detail: {
      tagline: 'Serving IT Solutions for Environmental Data Science Management',
      showIndustriesInNav: true,
      sections: [
        {
          id: 'overview', nav: 'Overview', layout: 'intro',
          title: 'Data That Drives Environmental Sustainability',
          items: [
            { text: 'We understand the critical role of data in advancing environmental sustainability. Our expertise in Environmental Data Science Management equips organizations with the tools and insights needed to address pressing environmental challenges. From data collection and analysis to actionable insights, we provide comprehensive solutions that support your efforts to protect and preserve our planet.' },
          ],
        },
        {
          id: 'services', nav: 'Our Services', layout: 'flow',
          title: 'Our Environmental Data Science Services',
          items: [
            { icon: 'satellite', title: 'Comprehensive Data Collection', text: 'Effective environmental management starts with accurate and comprehensive data. We offer advanced solutions for collecting environmental data from diverse sources, including sensors, satellite imagery, and field reports. Our methods ensure that you have a robust and reliable dataset to inform your environmental initiatives.' },
            { icon: 'chart', title: 'In-Depth Data Analysis', text: 'Transform raw data into meaningful insights with our sophisticated analytical techniques. We use state-of-the-art tools to analyze environmental data, identify trends, and assess impacts. Our analysis helps you understand complex environmental patterns and make informed decisions that drive sustainable practices.' },
            { icon: 'bulb', title: 'Actionable Insights', text: "Our goal is to turn data into actionable intelligence. We provide clear, actionable recommendations based on your environmental data analysis. Whether it's optimizing resource use, predicting environmental impacts, or enhancing conservation efforts, our insights support your strategic goals and promote positive environmental outcomes." },
          ],
        },
      ],
    },
  },
];

export const serviceImage = (s: Service) => s.image ?? `/images/service-${s.slug}.jpg`;

/** Services shown on the site. Use this everywhere services are listed, linked or offered (never `services` directly). */
export const visibleServices = services.filter((s) => !s.hidden);

/** Look up a service by slug, but only if it's visible. */
export const findVisibleService = (slug: string) => visibleServices.find((s) => s.slug === slug);

/** Hidden services link to the services overview, so no link ever points at a page that isn't built. */
export const serviceHref = (s: Service) => (s.hidden ? '/services/' : s.hasDetail ? `/services/${s.slug}/` : `/services/#${s.slug}`);
