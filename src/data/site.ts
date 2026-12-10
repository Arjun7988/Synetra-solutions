export const site = {
  name: 'Synetra Solutions',
  short: 'Synetra',
  tagline: 'IT consulting, cloud, AI and technology talent.',
  email: 'info@synetras.com',
  phone: '+1 (346) 769-3872',
  phoneHref: 'tel:+13467693872',
  phoneSchema: '+1-346-769-3872', // E.164-style format for JSON-LD
  locations: ['Tampa, FL, USA', 'Hyderabad, India'],
  address: { line1: '7320 East Fletcher', city: 'Tampa', state: 'FL', zip: '33637', country: 'USA' },
  legalUpdated: 'December 10, 2026', // Effective Date on the Privacy Policy and Terms of Service pages
  linkedin: 'https://www.linkedin.com/in/synetra-solutions-921639455/',
};

/** One-line postal address, e.g. "7320 East Fletcher, Tampa, FL 33637". */
export const addressLine = `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

export const stats = [
  // TODO: client — replace with real numbers
  { value: '10+', label: 'Years of combined IT leadership' },
  { value: '250+', label: 'Technology professionals placed' },
  { value: '3', label: 'Core industries served' },
];

export const capabilities = [
  'AI Strategy', 'AI Agents', 'Cloud Migration', 'AWS & Azure', 'DevOps', 'System Integration',
  'Cloud Security', 'Data Governance', 'BI & Analytics', 'Executive Search', 'Contract Staffing',
  'ESG Data', 'Geospatial Analytics', 'Managed Delivery',
];

export const steps = [
  { title: 'Discover', text: 'We understand your needs and goals.' },
  { title: 'Plan', text: 'We suggest the right solution and team.' },
  { title: 'Deliver', text: 'We build and deliver, with regular updates.' },
  { title: 'Support', text: 'We help you after go-live.' },
];

