// Identity and page-level copy. Components only handle layout, so edit text here.
// Anything shown as "[PLACEHOLDER]" is unknown and should be replaced with a verified fact.

export const site = {
  name: 'Abdena Belachew',
  title: 'Senior Full-Stack .NET Developer',
  subtitle: 'Enterprise Applications | Software Engineering',
  stack: ['C#', 'ASP.NET Core', 'React', 'SQL Server', 'Docker', 'Kubernetes'],
  url: 'https://abdena-belachew.vercel.app',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Available for selected projects',
  currentlyBuilding: 'Enterprise applications & integrations',
  seoTitle: 'Abdena Belachew — Senior Full-Stack .NET Developer | Enterprise Applications',
  seoDescription:
    'Abdena Belachew is a senior full-stack .NET developer building enterprise-grade applications for the banking sector: C#, ASP.NET Core, React, Node.js, SQL Server, PostgreSQL, Docker, Jenkins and Kubernetes.',
  // Set to null to show the editorial placeholder frame instead.
  photo: '/profile.jpg' as string | null,
  resume: '/resume.pdf',
};

export const hero = {
  eyebrow: 'Enterprise applications · Banking sector',
  lead: 'I design, build, deploy and support enterprise-grade applications — from requirements and architecture to CI/CD, production support and SAP ERP integration.',
  techLine: ['C#', 'ASP.NET Core', 'React', 'SQL Server', 'Docker', 'Kubernetes'],
};

export const about = {
  heading: 'Enterprise software, from requirements to production.',
  paragraphs: [
    'I am a full-stack and enterprise applications developer with professional experience designing, developing, deploying and maintaining enterprise-grade applications, particularly in the banking sector.',
    'My expertise includes C#, ASP.NET Core, ASP.NET MVC, React, Node.js, REST APIs, SQL Server, PostgreSQL, Docker, Jenkins, Kubernetes and enterprise system integration.',
    'I have worked across the complete software development lifecycle — requirements analysis and system architecture, implementation, testing, CI/CD, deployment and production support — and I have supported SAP ERP environments and contributed to enterprise digital transformation initiatives.',
  ],
  focus: ['Enterprise applications', 'REST APIs & integrations', 'CI/CD & Kubernetes', 'SAP ERP support', 'Production reliability'],
  // The path my work has followed; the last step is where it's heading.
  path: [
    'SAP ERP & enterprise support',
    'Enterprise application development',
    'Full-stack engineering',
    'DevOps & infrastructure',
    'Enterprise architecture',
  ],
};

export const education = [
  {
    degree: 'MBA',
    school: 'Maryland International College',
    period: '2022 — 2024',
    detail: 'CGPA 4.00',
  },
  {
    degree: 'BSc, Computer Science & Engineering',
    school: 'Adama Science & Technology University',
    period: '2016 — 2021',
    detail: 'CGPA 3.53',
  },
];

export type ImpactItem = {
  title: string;
  text: string;
  icon: 'building' | 'blocks' | 'repeat' | 'container';
  // Optional verified metric. Leave null until you can back it with a real number,
  // e.g. '[PLACEHOLDER] monthly reports automated'.
  metric: string | null;
};

export const impact: ImpactItem[] = [
  {
    title: 'Enterprise systems',
    text: 'Built and supported applications used for day-to-day operational business workflows.',
    icon: 'building',
    metric: null,
  },
  {
    title: 'ERP',
    text: 'Hands-on experience across SAP ERP implementation, user and role support, and enterprise systems.',
    icon: 'blocks',
    metric: null,
  },
  {
    title: 'Automation',
    text: 'Reduced repetitive manual reporting by moving it into application-based workflows.',
    icon: 'repeat',
    metric: null,
  },
  {
    title: 'DevOps',
    text: 'Containerized applications and automated deployment workflows with CI/CD pipelines.',
    icon: 'container',
    metric: null,
  },
];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'devops', label: 'DevOps' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
