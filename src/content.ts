// All portfolio copy lives here. Every fact comes from the resume —
// edit this file (not the components) to change what the site says.

export const profile = {
  name: 'Sonu Gopinath Rajbhar',
  shortName: 'Sonu Rajbhar',
  role: 'Software Developer',
  location: 'Mumbai, India',
  email: 'sonu2967902@gmail.com',
  phone: '+91 99690 79124',
  phoneHref: 'tel:+919969079124',
  linkedin: 'https://linkedin.com/in/sonu-rajbhar-9a6899265',
  linkedinLabel: 'linkedin.com/in/sonu-rajbhar-9a6899265',
  // Path inside /public. Replace the PDF file to update the resume.
  resume: 'Sonu-Gopinath-Rajbhar-Resume.pdf',
  // Photo in public/assets/.
  portrait: 'assets/portrait.webp',
  // Signature logo (transparent WebP) shown in the navigation.
  logo: 'assets/logo.webp',
  languages: ['English', 'Hindi'],
}

export const hero = {
  eyebrow: 'Software Developer · .NET · ASP.NET Core · Web API · React · SQL',
  headline: ['Building', 'dependable', 'software for teams that rely on it every day.'],
  summary:
    '3+ years building and supporting enterprise web applications using ASP.NET Core, MVC, C#, Web API, React, SQL Server and MySQL.',
  status: 'Software Developer at Prosares Solutions Pvt. Ltd. · March 2023 – Present',
}

export const metrics = [
  { value: '3+', label: 'Years building & supporting enterprise web apps' },
  { value: '~10', label: 'Production applications I help maintain' },
  { value: '4,800+', label: 'Employees use the leave portal I support' },
  { value: '5', label: 'Countries the leave portal is deployed in' },
]

export const metricsNote =
  'Figures describe the applications and users I support in my role at Prosares Solutions Pvt. Ltd.'

export const about = {
  title: 'Dependable software for teams that rely on it every day.',
  paragraphs: [
    'I’m a Software Developer based in Mumbai with 3+ years of experience building and supporting enterprise web applications in ASP.NET Core, MVC, C#, Web API, React, SQL Server and MySQL.',
    'Most of my work sits where business process meets code: approval workflows, role-based access, database-driven modules and REST API integrations. I write and tune SQL, trace production issues to their root cause, and deliver change requests directly with clients and end users.',
  ],
}

/** Conceptual pipeline for the pinned "how it connects" sequence. */
export const workflow = {
  title: 'How enterprise software connects',
  note: 'A conceptual view of the kind of systems I work on — not a claim that every project shares one architecture.',
  stages: [
    {
      label: 'Employee request',
      title: 'A request enters the system',
      body: 'Someone applies for leave, submits an expense or places a bid through a web form with validations.',
    },
    {
      label: 'Approval workflow',
      title: 'Business rules decide the route',
      body: 'Role-based access and approval logic move the request forward — approve, reject or re-attempt.',
    },
    {
      label: 'REST API',
      title: 'APIs connect the pieces',
      body: 'ASP.NET Core and .NET Web API endpoints carry data between the UI, the database and third-party services.',
    },
    {
      label: 'Database',
      title: 'Data is stored and queried',
      body: 'SQL Server and MySQL, with stored procedures and optimised SQL for approval workflows.',
    },
    {
      label: 'Notification & audit',
      title: 'People are told, actions are recorded',
      body: 'Workflow email notifications, document movement history and audit logs close the loop.',
    },
  ],
}

export const experience = {
  company: 'Prosares Solutions Pvt. Ltd.',
  role: 'Software Developer',
  dates: 'March 2023 – Present',
  location: 'Mumbai',
  // First and last entries are dated; the rest are areas of work, not dated events.
  milestones: [
    { tag: 'March 2023', title: 'Joined Prosares Solutions', body: 'Software Developer, Mumbai.' },
    {
      tag: 'Development',
      title: 'Enterprise application development',
      body: 'Design, develop and maintain enterprise web applications using ASP.NET Core, MVC, C#, SQL Server and MySQL.',
    },
    {
      tag: 'Scale',
      title: 'A leave portal in five countries',
      body: 'Support a leave portal deployed in China, Hong Kong, Singapore, Taiwan and the Philippines, used by 4,800+ employees.',
    },
    {
      tag: 'Production support',
      title: 'Debugging & root-cause analysis',
      body: 'Maintain ~10 production applications, resolving 5–10 production issues a month through debugging and root-cause analysis.',
    },
    {
      tag: 'APIs & SQL',
      title: 'Modules, integrations, tuned SQL',
      body: 'Build database-driven modules, REST API integrations and optimised SQL for approval workflows.',
    },
    {
      tag: 'Present',
      title: 'Change requests with clients',
      body: 'Deliver change requests and enhancements, working directly with clients and end users.',
    },
  ],
  stack: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'Web API', 'React', 'SQL Server', 'MySQL'],
}

export type Project = {
  id: 'leave' | 'credit' | 'bid' | 'expense'
  name: string
  context?: string
  metaphor: string
  tech: string[]
  domain: string
  work: string[]
}

export const projects: Project[] = [
  {
    id: 'leave',
    name: 'Leave Management System',
    metaphor: 'Leave & attendance workflow',
    tech: ['ASP.NET Core', 'SQL Server', 'MySQL', 'jQuery'],
    domain: 'Leave and work-from-home application with an intranet portal, used in five countries.',
    work: ['Document movement history.', 'Audit logs.', 'Responsive jQuery UI.'],
  },
  {
    id: 'credit',
    name: 'Credit Society Application',
    context: 'Mahindra',
    metaphor: 'Application dashboard & Web API',
    tech: ['React', '.NET Web API'],
    domain: 'A React application backed by a .NET Web API.',
    work: ['Production support.', 'Change requests.'],
  },
  {
    id: 'bid',
    name: 'Bid Management System',
    metaphor: 'Approval & re-attempt pipeline',
    tech: ['ASP.NET Core', 'C#', 'SQL Server', 'JavaScript / jQuery'],
    domain: 'Bid handling with approval, rejection and re-attempt workflows.',
    work: ['Approval, rejection and re-attempt workflows with role-based access.', 'Automated workflow email notifications.', 'Ongoing fixes and tuning.'],
  },
  {
    id: 'expense',
    name: 'Expense Management System',
    metaphor: 'Expense approval & form workflow',
    tech: ['ASP.NET MVC', 'MySQL', 'jQuery'],
    domain: 'Expense submission and approval.',
    work: ['Role-based access.', 'Form templates.', 'Approvals.', 'jQuery validations.'],
  },
]

export const skills = [
  { group: 'Backend', icon: 'server', items: ['C#', 'ASP.NET Core', 'ASP.NET MVC', '.NET Web API', 'Node.js'] },
  { group: 'Frontend', icon: 'layout', items: ['React', 'JavaScript', 'jQuery', 'HTML', 'CSS'] },
  { group: 'Databases', icon: 'database', items: ['SQL Server', 'MySQL', 'Stored procedures', 'Query optimisation'] },
  { group: 'APIs & Security', icon: 'shield', items: ['REST APIs', 'JWT authentication', 'Third-party integration', 'Role-based access'] },
  { group: 'Tools & Hosting', icon: 'tool', items: ['Git', 'GitHub', 'IIS'] },
] as const

/** Shown emphasised in the stack and as larger nodes in the constellation. */
export const prioritySkills = ['C#', 'ASP.NET Core', '.NET Web API', 'React', 'SQL Server', 'MySQL']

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
