export type Service = {
  slug: string;
  title: string;
  icon: 'brain' | 'crown' | 'users' | 'server' | 'database' | 'leaf';
  image?: string;
  summary: string;
  offerings: string[];
  hasDetail?: boolean;
  detail?: ServiceDetail;
};

/** A signature section that makes each service page different. */
export type Highlight = {
  kind: 'models' | 'roadmap' | 'stack' | 'journey' | 'impact';
  label: string;
  title: string;
  intro: string;
  items: { title: string; text?: string; points?: string[]; tag?: string }[];
};

export type ServiceDetail = {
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
      tagline: 'Practical AI that earns its place in your business: planned carefully, built properly and measured honestly.',
      titles: { overview: 'From pilot projects to production results.', offer: 'Capabilities across the AI lifecycle.', useCases: 'Where AI pays off first.' },
      overview: [
        'Plenty of companies have tried AI. Far fewer have it running reliably inside the processes that matter. Synetra closes that gap. We help you pick the use cases worth funding, prepare the data behind them, and build solutions that fit your existing systems instead of sitting beside them.',
        'You choose how we work with you. We can run the whole programme, work alongside your engineers, or add specialist AI talent to your team. Either way, we use cloud infrastructure so you can start without a heavy upfront investment.',
      ],
      offer: [
        { title: 'AI strategy & roadmap', text: 'Prioritise use cases by value and feasibility, and plan the path to production.' },
        { title: 'Custom models & fine-tuning', text: 'Adapt leading models to your data, language and quality bar.' },
        { title: 'Task-specific AI agents', text: 'Agents that complete defined jobs end to end, with guardrails and human review.' },
        { title: 'Workflow automation', text: 'Remove repetitive steps across departments and connect the tools you already use.' },
        { title: 'Knowledge assistants (RAG)', text: 'Secure assistants that answer from your own documents, policies and data.' },
        { title: 'Conversational & voice AI', text: 'Chat and voice experiences that support customers around the clock.' },
        { title: 'Predictive analytics', text: 'Forecasting, scoring and recommendations built on your historical data.' },
        { title: 'Systems & cloud integration', text: 'Connect AI into your ERP, CRM and data platforms on AWS or Azure.' },
      ],
      approach: [
        { title: 'Assess readiness', text: 'Goals, data, infrastructure and risk, reviewed in a short discovery.' },
        { title: 'Design & prototype', text: 'A working prototype on real data to prove value early.' },
        { title: 'Build & integrate', text: 'Production-grade engineering, security and integration.' },
        { title: 'Monitor & improve', text: 'Tracking accuracy, cost and adoption, and refining over time.' },
      ],
      useCases: [
        { icon: 'phone', title: 'Call intelligence', text: 'Transcribe, summarise and score support calls, and flag the ones that need a supervisor.' },
        { icon: 'shield', title: 'Fraud & anomaly detection', text: 'Spot unusual transactions in real time and cut hours of manual review.' },
        { icon: 'cart', title: 'Smart recommendations', text: 'Suggest the next best product based on what similar customers bought.' },
        { icon: 'scan', title: 'Visual inspection', text: 'Detect defects from images or drone footage instead of costly site visits.' },
      ],
      outcomes: [
        { value: 'Lower', label: 'operating costs through automation' },
        { value: 'Faster', label: 'time to market for new capabilities' },
        { value: 'Scalable', label: 'operations without matching headcount' },
        { value: 'Better', label: 'customer experience and retention' },
      ],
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
      tagline: 'Technology projects delivered on time and on budget, by one team that owns the outcome.',
      titles: { overview: 'One accountable team, from plan to go-live.', offer: 'What we deliver.', useCases: 'Typical projects.' },
      overview: [
        'Many IT projects stall because ownership is split between too many vendors. With Synetra, one managed team takes responsibility for the result: planning, architecture, delivery, testing and handover.',
        'We modernise infrastructure, move workloads to the cloud, connect systems that don’t talk to each other, and automate how software is built and released. You get regular progress reports and a single point of contact throughout.',
      ],
      offer: [
        { title: 'Cloud migration', text: 'Move applications and data to AWS or Azure with a clear plan and minimal downtime.' },
        { title: 'Infrastructure modernisation', text: 'Replace ageing servers and networks with secure, scalable platforms.' },
        { title: 'System integration', text: 'Connect ERP, CRM and in-house systems so data flows without manual work.' },
        { title: 'DevOps & CI/CD', text: 'Automated build, test and release pipelines for faster, safer updates.' },
        { title: 'Cloud security', text: 'Identity, access, encryption and monitoring set up to industry standards.' },
        { title: 'Performance optimisation', text: 'Tune systems and cloud spend so applications run faster and cost less.' },
      ],
      highlight: {
        kind: 'stack',
        label: 'Technology we work with',
        title: 'Proven platforms, chosen to fit your needs.',
        intro: 'We are vendor-neutral. We recommend the tools that suit your goals, skills and budget.',
        items: [
          { title: 'Cloud', points: ['Amazon Web Services', 'Microsoft Azure', 'Google Cloud', 'Hybrid & private cloud'] },
          { title: 'DevOps', points: ['Docker & Kubernetes', 'Terraform', 'GitHub Actions', 'Azure DevOps & Jenkins'] },
          { title: 'Integration', points: ['REST & GraphQL APIs', 'Event streaming', 'Integration platforms', 'Legacy connectors'] },
          { title: 'Security & monitoring', points: ['Identity & access management', 'SIEM & logging', 'Backup & recovery', 'Cost & performance dashboards'] },
        ],
      },
      approach: [
        { title: 'Assess', text: 'Review your current systems, risks and goals.' },
        { title: 'Plan', text: 'Agree scope, architecture, milestones and budget.' },
        { title: 'Deliver', text: 'Build and migrate in stages, with testing at every step.' },
        { title: 'Hand over', text: 'Documentation, training and ongoing support.' },
      ],
      useCases: [
        { icon: 'server', title: 'Data centre to cloud', text: 'Move on-premise servers to AWS or Azure and cut hardware costs.' },
        { icon: 'network', title: 'Connected systems', text: 'Link sales, finance and operations systems into one reliable flow.' },
        { icon: 'gauge', title: 'Faster releases', text: 'Go from monthly releases to weekly with automated pipelines.' },
        { icon: 'shield', title: 'Security upgrade', text: 'Close gaps found in audits and meet compliance requirements.' },
      ],
      outcomes: [
        { value: 'One', label: 'accountable team and point of contact' },
        { value: 'Lower', label: 'infrastructure and running costs' },
        { value: 'Faster', label: 'and safer software releases' },
        { value: 'Stronger', label: 'security and compliance posture' },
      ],
    },
  },

  /* ------------------------------------------------------------ Staffing */
  {
    slug: 'staffing-solutions',
    title: 'Staffing Solutions',
    icon: 'users',
    summary: 'Skilled IT professionals when you need them, on contract, contract-to-hire or permanent terms.',
    offerings: ['Technical recruitment', 'Contract & contract-to-hire', 'Direct hire', 'Skill assessment & screening'],
    hasDetail: true,
    detail: {
      tagline: 'The right IT talent, screened and ready to contribute from day one.',
      titles: { overview: 'Hiring made simpler for technology teams.', offer: 'How we support your hiring.', useCases: 'Roles we fill every day.' },
      overview: [
        'Finding skilled IT professionals takes time your projects don’t have. Synetra maintains a network of pre-screened engineers, analysts and specialists, so we can put qualified candidates in front of you quickly.',
        'Every candidate is checked for technical skills, experience and fit before you meet them. Whether you need one specialist for three months or a full team for a long-term programme, we scale with you.',
      ],
      offer: [
        { title: 'Technical recruitment', text: 'Targeted searches for developers, architects, analysts and IT specialists.' },
        { title: 'Contract staffing', text: 'Skilled professionals for short or long-term projects, ready to start quickly.' },
        { title: 'Contract-to-hire', text: 'Try the fit on real work before making a permanent offer.' },
        { title: 'Direct hire', text: 'Permanent hires for roles that are core to your business.' },
        { title: 'Skill assessment', text: 'Technical tests and structured interviews before you meet anyone.' },
        { title: 'Team scaling', text: 'Add several people at once for a project launch or seasonal peak.' },
      ],
      highlight: {
        kind: 'models',
        label: 'Engagement models',
        title: 'Choose the hiring model that fits.',
        intro: 'Three flexible ways to bring in talent. You can switch as your needs change.',
        items: [
          { title: 'Contract', tag: 'Flexible', text: 'Skilled professionals for a fixed period or project.', points: ['Fast start', 'No long-term commitment', 'Scale up or down easily'] },
          { title: 'Contract-to-hire', tag: 'Most popular', text: 'Start on contract, then convert to permanent.', points: ['Test the fit on real work', 'Lower hiring risk', 'Smooth transition to staff'] },
          { title: 'Direct hire', tag: 'Long term', text: 'We find permanent employees for key roles.', points: ['Thorough screening', 'Culture and skills fit', 'Replacement guarantee period'] },
        ],
      },
      approach: [
        { title: 'Understand', text: 'Clarify the role, skills, team and timeline.' },
        { title: 'Source', text: 'Search our network and the wider market.' },
        { title: 'Screen', text: 'Technical tests, interviews and reference checks.' },
        { title: 'Place & support', text: 'Onboarding help and regular check-ins.' },
      ],
      useCases: [
        { icon: 'brain', title: 'AI & data', text: 'Data engineers, data scientists, ML engineers and BI analysts.' },
        { icon: 'server', title: 'Cloud & infrastructure', text: 'Cloud architects, DevOps engineers and system administrators.' },
        { icon: 'network', title: 'Software development', text: 'Full-stack, back-end, front-end and mobile developers.' },
        { icon: 'target', title: 'Project & business', text: 'Project managers, business analysts, scrum masters and QA testers.' },
      ],
      outcomes: [
        { value: 'Faster', label: 'time to hire for technical roles' },
        { value: 'Vetted', label: 'candidates, tested before you meet them' },
        { value: 'Flexible', label: 'models that change with your needs' },
        { value: 'Lower', label: 'risk of a wrong hire' },
      ],
    },
  },

  /* ---------------------------------------------------- Executive Search */
  {
    slug: 'executive-search',
    title: 'Executive Search',
    icon: 'crown',
    summary: 'Confidential searches for the technology leaders who will set your direction.',
    offerings: ['CIO, CTO & CDO searches', 'Senior engineering leadership', 'Leadership assessment', 'Succession planning'],
    hasDetail: true,
    detail: {
      tagline: 'Find the leaders who will shape your technology future, discreetly and thoroughly.',
      titles: { overview: 'Leadership hiring done with care.', offer: 'Our executive search services.', useCases: 'Leadership roles we search for.' },
      overview: [
        'A senior hire changes the direction of a business. Synetra runs focused, confidential searches for technology and business leaders, reaching people who are not actively looking but are right for the role.',
        'We take time to understand your strategy, culture and team before we search. Each shortlisted candidate is assessed on leadership, track record and fit, so you choose with confidence.',
      ],
      offer: [
        { title: 'C-suite search', text: 'CIO, CTO, CDO, CISO and other senior technology leaders.' },
        { title: 'Senior leadership', text: 'Heads of engineering, data, security, product and delivery.' },
        { title: 'Confidential searches', text: 'Discreet searches for sensitive or replacement roles.' },
        { title: 'Leadership assessment', text: 'Structured evaluation of experience, style and potential.' },
        { title: 'Market mapping', text: 'A clear picture of available talent and competitor teams.' },
        { title: 'Succession planning', text: 'Identify and prepare future leaders before you need them.' },
      ],
      highlight: {
        kind: 'roadmap',
        label: 'The search roadmap',
        title: 'A clear path from brief to appointment.',
        intro: 'A typical search takes 8 to 12 weeks. You get an update at every stage.',
        items: [
          { tag: 'Week 1', title: 'Briefing', text: 'We learn your strategy, culture and what success looks like in the role.' },
          { tag: 'Weeks 2–4', title: 'Research & outreach', text: 'Market mapping and confidential approaches to strong candidates.' },
          { tag: 'Weeks 5–7', title: 'Assessment', text: 'In-depth interviews, leadership assessment and referencing.' },
          { tag: 'Weeks 8–10', title: 'Shortlist & offer', text: 'A shortlist with detailed reports, plus support with the offer.' },
          { tag: 'After hire', title: 'Onboarding', text: 'Check-ins during the first months to make sure the leader settles in well.' },
        ],
      },
      approach: [
        { title: 'Brief', text: 'Agree the role, profile and search plan.' },
        { title: 'Search', text: 'Research and approach the right people.' },
        { title: 'Assess', text: 'Interview, evaluate and check references.' },
        { title: 'Appoint', text: 'Support the offer, the move and onboarding.' },
      ],
      useCases: [
        { icon: 'crown', title: 'Technology executives', text: 'CIO, CTO, Chief Data Officer and CISO appointments.' },
        { icon: 'network', title: 'Engineering leaders', text: 'VP and Head of Engineering, Architecture and Platform.' },
        { icon: 'target', title: 'Transformation leaders', text: 'Leaders for digital, cloud and AI transformation programmes.' },
        { icon: 'award', title: 'Board & advisory', text: 'Non-executive directors and technology advisors.' },
      ],
      outcomes: [
        { value: 'Wider', label: 'reach to candidates not actively looking' },
        { value: 'Discreet', label: 'and confidential process' },
        { value: 'Assessed', label: 'shortlist with detailed reports' },
        { value: 'Lasting', label: 'appointments that fit your culture' },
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
      tagline: 'Turn scattered data into a reliable asset that drives better decisions.',
      titles: { overview: 'Data you can trust, in one place.', offer: 'Our data management services.', useCases: 'What clients use it for.' },
      overview: [
        'Most organisations have plenty of data but struggle to trust it. It sits in different systems, in different formats, with no clear owner. Synetra helps you organise, clean and connect it, so reports agree and decisions are based on facts.',
        'We set up the right governance, build reliable data pipelines and deliver dashboards people actually use. We also prepare your data for AI, so new projects start on solid ground.',
      ],
      offer: [
        { title: 'Data strategy', text: 'A practical roadmap for how data supports your business goals.' },
        { title: 'Data governance', text: 'Clear ownership, policies and standards for your data.' },
        { title: 'Data quality & MDM', text: 'Clean, consistent master data for customers, products and suppliers.' },
        { title: 'Data engineering', text: 'Reliable pipelines that bring data together from every source.' },
        { title: 'BI & dashboards', text: 'Reports and dashboards that give leaders a clear view.' },
        { title: 'AI-ready data', text: 'Prepare and structure data so AI models can use it safely.' },
      ],
      highlight: {
        kind: 'journey',
        label: 'Data maturity journey',
        title: 'From scattered data to smart decisions.',
        intro: 'We meet you where you are and move you forward one level at a time.',
        items: [
          { title: 'Scattered', text: 'Data lives in silos and spreadsheets. Reports often disagree.' },
          { title: 'Organised', text: 'Key data is collected in one place with basic standards.' },
          { title: 'Governed', text: 'Clear ownership, quality checks and trusted reporting.' },
          { title: 'Intelligent', text: 'Data powers analytics, forecasting and AI across the business.' },
        ],
      },
      approach: [
        { title: 'Assess', text: 'Map your data sources, quality and gaps.' },
        { title: 'Design', text: 'Define the architecture, governance and priorities.' },
        { title: 'Build', text: 'Create pipelines, clean data and dashboards.' },
        { title: 'Sustain', text: 'Monitor quality and improve over time.' },
      ],
      useCases: [
        { icon: 'gauge', title: 'Single source of truth', text: 'One trusted set of numbers for finance, sales and operations.' },
        { icon: 'users', title: 'Customer 360', text: 'A complete view of each customer across every channel.' },
        { icon: 'shield', title: 'Compliance reporting', text: 'Accurate, auditable data for regulators and auditors.' },
        { icon: 'brain', title: 'AI foundations', text: 'Clean, well-labelled data ready for machine learning.' },
      ],
      outcomes: [
        { value: 'Trusted', label: 'numbers across every department' },
        { value: 'Faster', label: 'reporting and decision-making' },
        { value: 'Clear', label: 'ownership and data standards' },
        { value: 'Ready', label: 'foundation for analytics and AI' },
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
      tagline: 'Use data and science to measure, report and improve your environmental impact.',
      titles: { overview: 'Better environmental decisions, backed by data.', offer: 'Our environmental data services.', useCases: 'Where it makes a difference.' },
      overview: [
        'Environmental and sustainability reporting now matters to regulators, investors and customers alike. But the data behind it often comes from sensors, field teams, suppliers and spreadsheets that were never designed to work together.',
        'Synetra brings that data into one managed platform, applies analytics and modelling, and turns it into clear reports and dashboards. You can track progress, meet compliance requirements and plan improvements with confidence.',
      ],
      offer: [
        { title: 'Environmental monitoring', text: 'Collect and manage data from sensors, sites and field teams.' },
        { title: 'ESG reporting', text: 'Accurate data and dashboards for sustainability and ESG reports.' },
        { title: 'Carbon & emissions tracking', text: 'Measure emissions across operations and supply chains.' },
        { title: 'Geospatial analytics', text: 'Maps and location insights from satellite and GIS data.' },
        { title: 'Compliance data management', text: 'Organised, auditable records for environmental regulations.' },
        { title: 'Predictive modelling', text: 'Forecast environmental risks and the effect of planned changes.' },
      ],
      highlight: {
        kind: 'impact',
        label: 'Impact areas',
        title: 'What we help you measure and improve.',
        intro: 'We focus on the areas that matter most to your regulators, investors and communities.',
        items: [
          { title: 'Air & emissions', text: 'Greenhouse gases, air quality and carbon footprint.' },
          { title: 'Water', text: 'Water usage, quality and discharge monitoring.' },
          { title: 'Energy', text: 'Consumption, efficiency and renewable energy tracking.' },
          { title: 'Land & biodiversity', text: 'Land use, site impact and habitat monitoring.' },
          { title: 'Waste', text: 'Waste volumes, recycling rates and circular economy goals.' },
          { title: 'Compliance', text: 'Permits, inspections and regulatory reporting.' },
        ],
      },
      approach: [
        { title: 'Collect', text: 'Connect sensors, systems and field data.' },
        { title: 'Organise', text: 'Clean, validate and store data in one platform.' },
        { title: 'Analyse', text: 'Apply analytics, modelling and mapping.' },
        { title: 'Report', text: 'Deliver dashboards and compliance-ready reports.' },
      ],
      useCases: [
        { icon: 'leaf', title: 'ESG disclosure', text: 'Reliable figures for annual sustainability and ESG reports.' },
        { icon: 'globe', title: 'Site monitoring', text: 'Live dashboards for air, water and noise across sites.' },
        { icon: 'gauge', title: 'Emissions reduction', text: 'Find the biggest sources and track progress on targets.' },
        { icon: 'shield', title: 'Regulatory audits', text: 'Organised evidence ready for inspections and audits.' },
      ],
      outcomes: [
        { value: 'Accurate', label: 'environmental and ESG reporting' },
        { value: 'Lower', label: 'compliance risk and audit effort' },
        { value: 'Clear', label: 'view of impact across sites' },
        { value: 'Measurable', label: 'progress on sustainability goals' },
      ],
    },
  },
];

export const serviceImage = (s: Service) => s.image ?? `/images/service-${s.slug}.jpg`;

export const serviceHref = (s: Service) => (s.hasDetail ? `/services/${s.slug}/` : `/services/#${s.slug}`);
