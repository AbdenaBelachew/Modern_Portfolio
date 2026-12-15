export type ExperienceEntry = {
  // Short label shown on the timeline rail.
  marker: string;
  period: string;
  role: string;
  organization: string;
  focus: string[];
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    marker: 'Now',
    period: '2022 — Present',
    role: 'Full-Stack Developer',
    organization: 'Cooperative Bank of Oromia',
    focus: ['Full-stack', 'DevOps', 'Integrations'],
    highlights: [
      'Enterprise full-stack application development.',
      'Backend development using C# and .NET.',
      'REST API architecture and system integrations.',
      'React frontend development.',
      'SQL Server and PostgreSQL database management.',
      'Docker and Jenkins CI/CD pipelines.',
      'Kubernetes-based deployment environments.',
      'LDAP and Active Directory integration.',
      'Production troubleshooting and application support.',
    ],
  },
];
