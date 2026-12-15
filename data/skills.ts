export type SkillGroup = {
  title: string;
  icon: 'code' | 'server' | 'blocks' | 'container' | 'database' | 'compass';
  summary: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    icon: 'server',
    summary: 'The business rules and APIs behind every screen.',
    items: ['C#', 'ASP.NET Core', 'ASP.NET MVC', 'Node.js', 'Express.js', 'Spring Boot', 'REST APIs'],
  },
  {
    title: 'Frontend',
    icon: 'code',
    summary: 'Interfaces for people who work inside the application all day.',
    items: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Material UI'],
  },
  {
    title: 'Databases',
    icon: 'database',
    summary: 'Schemas, queries and reporting for transactional data.',
    items: ['PostgreSQL', 'SQL Server', 'MySQL'],
  },
  {
    title: 'DevOps & Infrastructure',
    icon: 'container',
    summary: 'Getting software to production the same way every time.',
    items: ['Docker', 'Jenkins', 'CI/CD', 'Kubernetes', 'K3s', 'Rancher', 'Harbor', 'Linux', 'Nginx'],
  },
  {
    title: 'Enterprise Systems',
    icon: 'blocks',
    summary: 'Where software meets the business process it runs.',
    items: ['SAP ERP', 'SAP ABAP', 'SAP Basis', 'LDAP', 'Active Directory'],
  },
  {
    title: 'Engineering',
    icon: 'compass',
    summary: 'The practice around the code.',
    items: [
      'System Architecture',
      'API Design',
      'Database Design',
      'System Integration',
      'QA Testing',
      'Troubleshooting',
      'Production Support',
    ],
  },
];
