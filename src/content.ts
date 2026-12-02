// All portfolio copy lives here. Every fact comes from the resume —
// edit this file (not the components) to change what the site says.

export const profile = {
  name: 'Sonu Gopinath Rajbhar',
  shortName: 'Sonu Rajbhar',
  initials: 'SR',
  role: 'Software Developer / .NET Developer',
  location: 'Mumbai, India',
  email: 'sonu2967902@gmail.com',
  phone: '+91 99690 79124',
  phoneHref: 'tel:+919969079124',
  linkedin: 'https://linkedin.com/in/sonu-rajbhar-9a6899265',
  linkedinLabel: 'linkedin.com/in/sonu-rajbhar-9a6899265',
  // Path inside /public. Replace the PDF file to update the resume.
  resume: 'Sonu-Gopinath-Rajbhar-Resume.pdf',
  // Photo in public/assets/. Set to null to show the "SR" monogram card instead.
  portrait: 'assets/portrait.webp' as string | null,
  languages: ['English', 'Hindi'],
}

export const hero = {
  eyebrow: 'Software Developer / .NET Developer',
  headline: ['I build', 'reliable', 'software for real-world business operations.'],
  summary:
    'Enterprise web applications with ASP.NET Core, C#, Web API, React, SQL Server and MySQL — from approval workflows and REST APIs to the production support that keeps them running.',
  status: 'Software Developer at Prosares Solutions Pvt. Ltd. since March 2023',
}

export const metrics = [
  { value: '3+', label: 'Years building & supporting enterprise web apps' },
  { value: '4,800+', label: 'Employees use the leave portal I support' },
  { value: '5', label: 'Countries the leave portal is deployed in' },
  { value: '~10', label: 'Production applications I help maintain' },
  { value: '5–10', label: 'Production issues resolved each month' },
]

export const metricsNote =
  'Figures describe the applications and users I support in my role at Prosares Solutions Pvt. Ltd.'

export const about = {
  paragraphs: [
    'I’m a Software Developer based in Mumbai with 3+ years of experience building and supporting enterprise web applications in ASP.NET Core, MVC, C#, Web API, React, SQL Server and MySQL.',
    'Most of my work sits where business process meets code: approval workflows, role-based access, database-driven modules and REST API integrations. I write and tune SQL, trace production issues to their root cause, and deliver change requests directly with clients and end users.',
    'Today I support a leave portal used by 4,800+ employees across five countries and help maintain around ten production applications.',
  ],
  focus: ['Enterprise applications', 'Approval workflows', 'REST APIs', 'SQL & stored procedures', 'Debugging & root-cause analysis', 'Production reliability'],
}

export const experience = {
  company: 'Prosares Solutions Pvt. Ltd.',
  role: 'Software Developer',
  dates: 'March 2023 – Present',
  location: 'Mumbai',
  bullets: [
    'Design, develop and maintain enterprise web applications using ASP.NET Core, MVC, C#, SQL Server and MySQL.',
    'Support a leave portal deployed in China, Hong Kong, Singapore, Taiwan and the Philippines, used by 4,800+ employees.',
    'Maintain ~10 production applications, resolving 5–10 production issues a month through debugging and root-cause analysis.',
    'Build database-driven modules, REST API integrations and optimised SQL for approval workflows.',
    'Deliver change requests and enhancements, working directly with clients and end users.',
  ],
  stack: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'Web API', 'React', 'SQL Server', 'MySQL'],
}

export type Project = {
  id: 'leave' | 'credit' | 'bid' | 'expense'
  name: string
  context?: string
  tech: string[]
  summary: string
  details: string[]
}

export const projects: Project[] = [
  {
    id: 'leave',
    name: 'Leave Management System',
    tech: ['ASP.NET Core', 'SQL Server', 'MySQL', 'jQuery'],
    summary: 'Leave and work-from-home application with an intranet portal, used in 5 countries.',
    details: [
      'Leave and work-from-home application with an integrated intranet portal.',
      'Used in 5 countries.',
      'Document movement history and audit logs.',
      'Responsive jQuery UI.',
    ],
  },
  {
    id: 'credit',
    name: 'Credit Society Application',
    context: 'Mahindra',
    tech: ['React', '.NET Web API'],
    summary: 'Production support and change requests on a React + .NET Web API application.',
    details: [
      'Production support on a React front end backed by a .NET Web API.',
      'Delivery of change requests on the application.',
    ],
  },
  {
    id: 'bid',
    name: 'Bid Management System',
    tech: ['ASP.NET Core', 'C#', 'SQL Server', 'JavaScript / jQuery'],
    summary: 'Approval, rejection and re-attempt workflows with role-based access.',
    details: [
      'Approval, rejection and re-attempt workflows.',
      'Role-based access.',
      'Automated workflow email notifications.',
      'Ongoing fixes and tuning.',
    ],
  },
  {
    id: 'expense',
    name: 'Expense Management System',
    tech: ['ASP.NET MVC', 'MySQL', 'jQuery'],
    summary: 'Role-based access, form templates, approvals and jQuery validations.',
    details: ['Role-based access.', 'Form templates.', 'Approval flows.', 'jQuery validations.'],
  },
]

export const organisations = [
  {
    kind: 'Current employer',
    name: 'Prosares Solutions Pvt. Ltd.',
    wordmark: 'Prosares',
    note: 'Software Developer · Mumbai · March 2023 – Present',
  },
  {
    kind: 'Project experience',
    name: 'Credit Society Application — Mahindra',
    wordmark: 'Mahindra',
    note: 'Production support and change requests on a React + .NET Web API application.',
  },
]

export const skills = [
  { group: 'Backend', icon: 'server', items: ['C#', 'ASP.NET Core', 'ASP.NET MVC', '.NET Web API', 'Node.js'] },
  { group: 'Frontend', icon: 'layout', items: ['React', 'JavaScript', 'jQuery', 'HTML', 'CSS'] },
  { group: 'Databases', icon: 'database', items: ['SQL Server', 'MySQL', 'Stored procedures', 'Query optimisation'] },
  { group: 'APIs & Security', icon: 'shield', items: ['REST APIs', 'JWT authentication', 'Third-party integration', 'Role-based access'] },
  { group: 'Tools & Hosting', icon: 'tool', items: ['Git', 'GitHub', 'IIS'] },
] as const

export const strengths = [
  'Production support',
  'Debugging & root-cause analysis',
  'SQL performance tuning',
  'Change requests & enhancements',
  'Client & end-user support',
]

export const education = {
  degree: 'Master of Science in Information Technology',
  short: 'MSc IT',
  school: 'DTSS College of Commerce, Mumbai',
  years: '2024–2025',
  grade: 'CGPA 8.58',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
