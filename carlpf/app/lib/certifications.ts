export interface Certification {
  slug: string;
  name: string;
  issuer: string;
  year: string;
  category: string;
  image: string;
}

export const certifications: Certification[] = [
  {
    slug: 'oci-architect-associate',
    name: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issuer: 'Oracle',
    year: '2026',
    category: 'Cloud',
    image: '/certs/eCertificate_page-0001.jpg',
  },
  {
    slug: 'google-it-support',
    name: 'Google IT Support Professional',
    issuer: 'Google',
    year: '2025',
    category: 'IT Support',
    image: '/certs/Google_IT_Support_Professional_Cert.jpg',
  },
  {
    slug: 'google-cloud-computing-fundamentals',
    name: 'Google Cloud Computing Fundamentals',
    issuer: 'Google',
    year: '2025',
    category: 'Cloud',
    image: '/certs/Google_Cloud_Computing_Fundamentals.png',
  },
  {
    slug: 'ccp',
    name: 'Certified Cybersecurity Professional (CCP)',
    issuer: 'Appkademiya',
    year: '2026',
    category: 'Cybersec',
    image: '/certs/CCP.jpeg',
  },
  {
    slug: 'introduction-to-cybersecurity',
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    category: 'Cybersec',
    image: '/certs/netacad-introtocybersec_page-0001.jpg',
  },
  {
    slug: 'introduction-to-zero-trust',
    name: 'Introduction to Zero Trust',
    issuer: 'Microsoft',
    year: '2025',
    category: 'Cybersec',
    image: '/certs/microsoft_introduction_to_zero_trust.png',
  },
  {
    slug: 'claude-101',
    name: 'Claude 101',
    issuer: 'Anthropic',
    year: '2026',
    category: 'AI',
    image: '/certs/Claude_101.jpg',
  },
  {
    slug: 'claude-code-101',
    name: 'Claude Code 101',
    issuer: 'Anthropic',
    year: '2026',
    category: 'AI',
    image: '/certs/Claude_Caude_101.jpg',
  },
  {
    slug: 'introduction-to-sql',
    name: 'Introduction to SQL',
    issuer: 'DataCamp',
    year: '2025',
    category: 'Data',
    image: '/certs/datacamp-introtosql_page-0001.jpg',
  },
  {
    slug: 'introduction-to-data-literacy',
    name: 'Introduction to Data Literacy',
    issuer: 'DataCamp',
    year: '2025',
    category: 'Data',
    image: '/certs/datacamp-introductiontodataliteracy_page-0001.jpg',
  },
];

export const featuredCertSlugs = [
  'oci-architect-associate',
  'google-it-support',
  'ccp',
];

export const certCategories = ['Cloud', 'Cybersec', 'AI', 'Data', 'IT Support'];
