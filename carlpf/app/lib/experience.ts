export interface ExperienceRole {
  slug: string;
  org: string;
  title: string;
  period: string;
  duration?: string;
  points?: string[];
}

export const experiences: ExperienceRole[] = [
  {
    slug: 'junior-cloud-infrastructure-governance-engineer',
    org: 'Agama (Project Anino)',
    title: 'Junior Cloud Infrastructure & Governance Engineer',
    period: 'Apr 2026 – Present',
    points: [
      'Provision and manage AWS environments using infrastructure as code, CI/CD, and security governance as part of Team Aegis.',
      'Designed and deployed GLPI as the IT service management platform, covering service desk ticketing, asset tracking, automated inventory, and contract and warranty records, aligned with ITIL practices.',
    ],
  },
  {
    slug: 'stellarph-tech-intern',
    org: 'StellarPH – Venture Building Internship Program',
    title: 'Tech Intern',
    period: 'Dec 2026 – Present',
    points: [
      'Selected to support early-stage venture building alongside startup founders and engineers.',
    ],
  },
  {
    slug: 'it-infrastructure-intern',
    org: 'AAI Worldwide Logistics',
    title: 'IT Infrastructure Intern',
    period: 'Jul 2026 – Sep 2026',
    duration: '3 mos',
    points: [
      'Provided onsite IT support for the entire Muntinlupa branch, resolving internet, router, and network printer issues.',
      'Troubleshot printer hardware and office peripherals, and maintained hardware documentation.',
    ],
  },
  {
    slug: 'chapter-president',
    org: 'ICPEP Student Edition – PUP Manila',
    title: 'Chapter President',
    period: '2026–2027',
    points: [
      'Lead chapter operations and strategy, coordinating activities across 100+ members.',
    ],
  },
  {
    slug: 'director-of-engineering',
    org: 'CyberPH Quezon City',
    title: 'Director of Engineering',
    period: '2026–Present',
    points: [
      'Lead architecture planning for software and hardware projects.',
      'Standardize development workflows, improving code maintainability and scalability across teams.',
    ],
  },
  {
    slug: 'research-and-development-team-member',
    org: 'CyberPH',
    title: 'Research and Development Team Member',
    period: 'Sep 2025 – Present',
  },
  {
    slug: 'web-infrastructure-specialist',
    org: 'Arduino Day Philippines National',
    title: 'Web Infrastructure Specialist',
    period: '2025–2026',
    points: [
      'Co-built and deployed the national registration site, handling 25,000+ requests and 1,000+ concurrent users.',
      "Launched the event's online merch store, which received orders nationwide, including from Mindanao.",
      'Designed database schemas and optimized queries, resolving peak-usage bottlenecks to keep the system stable.',
      'Managed CI/CD pipelines with separate staging and production environments.',
    ],
  },
  {
    slug: 'vice-president-for-technology',
    org: 'ICPEP Student Edition – PUP Manila',
    title: 'Vice President For Technology',
    period: '2025–2026',
    points: [
      "Oversaw the organization's technological initiatives and digital projects, ensuring that technology solutions effectively supported organizational goals.",
      'Led technical teams, coordinated development efforts, and promoted innovation among Computer Engineering students through technology-driven programs and activities.',
    ],
  },
  {
    slug: 'head-of-technology-department',
    org: 'ICPEP Student Edition – PUP Manila',
    title: 'Head of Technology Department',
    period: 'Apr 2024 – Sep 2025',
    duration: '1 yr 6 mos',
    points: [
      'Managed technology-related projects and supervised the execution of technical initiatives within the organization.',
      "Worked closely with department members to develop digital solutions, organize technical events, and strengthen the organization's technological capabilities.",
    ],
  },
  {
    slug: 'iot-co-head',
    org: 'Google Developer Groups on Campus PUP',
    title: 'IoT Co-head',
    period: 'Jan 2026 – Present',
    points: [
      'Helped lead the Internet of Things (IoT) community by organizing learning sessions, workshops, and technical activities.',
      'Collaborated with student developers and industry professionals to promote hands-on learning and encourage innovation through connected technologies.',
    ],
  },
  {
    slug: 'iot-learning-head',
    org: 'Google Developer Groups on Campus PUP',
    title: 'IoT Learning Head',
    period: 'Sep 2025 – Present',
    points: [
      'Designed and facilitated educational initiatives focused on IoT concepts, embedded systems, and smart technologies.',
      'Supported members in developing technical skills through workshops, mentorship, and project-based learning experiences.',
    ],
  },
  {
    slug: 'cybersecurity-cadet',
    org: 'Google Developer Groups on Campus PUP',
    title: 'Cybersecurity Cadet',
    period: 'Oct 2024 – Sep 2025',
    duration: '1 yr',
    points: [
      'Actively participated in cybersecurity training programs and technical activities focused on network security, ethical hacking, and security best practices.',
      'Strengthened practical skills through hands-on exercises, collaborative learning, and continuous exploration of cybersecurity concepts.',
    ],
  },
];
