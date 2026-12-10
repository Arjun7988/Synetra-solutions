export const site = {
  name: 'Synetra Solutions',
  short: 'Synetra',
  tagline: 'IT consulting, cloud, AI and technology talent.',
  email: 'info@synetras.com',
  // Phone: show it with the PhoneLink component (Brand.tsx), never as raw text.
  phone: '775-796-3872',
  phoneVanity: '775-SYNETRA',
  phoneDisplay: '775-SYNETRA (775-796-3872)',
  phoneHref: 'tel:+17757963872',
  phoneSchema: '+1-775-796-3872', // format for JSON-LD
  // US office (full postal address). Shown everywhere as addressText, linked to mapsUrl.
  address: { line1: '7320 East Fletcher', city: 'Tampa', state: 'FL', zip: '33637', country: 'USA' },
  addressText: '7320 East Fletcher, Tampa, FL 33637 (USA)',
  addressCountryCode: 'US', // ISO code for JSON-LD
  // India office (city only)
  indiaOffice: 'Hyderabad, India',
  linkedin: 'https://www.linkedin.com/in/synetra-solutions-921639455/',
};

/** Google Maps search link for the US address (opens in a new tab wherever it's used). */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${[site.address.line1, site.address.city, site.address.state, site.address.zip].join(' ').replace(/ /g, '+')}`;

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

