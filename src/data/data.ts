/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — every piece of text on the site lives here.
 *  Edit this file to update the portfolio. Components only render data.
 * ─────────────────────────────────────────────────────────────
 */

/* ============================== Types ============================== */

export type IconName =
  | 'server'
  | 'network'
  | 'layers'
  | 'shield'
  | 'database'
  | 'rocket'
  | 'cloud'
  | 'code'
  | 'bug'
  | 'file'
  | 'graduation'
  | 'map'
  | 'target'
  | 'calendar'
  | 'users'
  | 'message'

export type SocialIcon = 'linkedin' | 'github' | 'x' | 'mail'

export interface Profile {
  name: string
  firstName: string
  lastName: string
  initials: string
  role: string
  city: string
  country: string
  openTo: string
  notice: string
  email: string
  phone: string
  resumeUrl: string
  devId: string
  since: string
  stack: string
  company: string
  client: string
  year: number
}

export interface Social {
  label: string
  href: string // leave empty ('') to hide
  icon: SocialIcon
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface HeadingParts {
  pre: string
  highlight: string // exactly one gradient word per heading
  post: string
}

export interface SectionMeta {
  id: string
  index: string
  label: string
  heading: HeadingParts
  intro?: string
}

export interface NavItem {
  id: string
  index: string
  label: string
}

export interface Hero {
  badge: string
  tagline: string
  intro: string
  primaryCta: string
  secondaryCta: string
  scrollLabel: string
  idCard: {
    title: string
    baseLabel: string
    stackLabel: string
    sinceLabel: string
    devIdLabel: string
    verified: string
  }
}

export interface InfoCard {
  icon: IconName
  label: string
  value: string
}

export interface About {
  codeLine: { keyword: string; name: string; value: string }
  /** Code-editor card shown beside the About text */
  codeCard: {
    fileName: string
    variable: string
    fields: { key: string; value: string | string[] | boolean }[]
  }
  /** Wrap phrases in **double asterisks** to bold them */
  paragraphs: string[]
  cards: InfoCard[]
}

export interface Service {
  index: string
  icon: IconName
  title: string
  description: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  current: boolean
  currentLabel: string
  employmentType?: string // e.g. 'Full-time', 'Internship'
  location?: string
  client?: string
  bullets: string[]
  /** Optional sub-projects within the same role, each with its own bullets */
  groups?: { title: string; status: string; bullets: string[] }[]
  /** Earlier titles at the same company, e.g. a trainee period before promotion */
  earlierRoles?: { role: string; period: string }[]
  projectTags?: string[]
  tech: string[]
}

export interface Skill {
  name: string
  value: number // 0–100
}

export interface SkillCategory {
  title: string
  icon: IconName
  /** Rated skills, shown as bars */
  skills: Skill[]
  /** Unrated skills, shown as chips */
  also?: string[]
}

export interface Degree {
  degree: string
  field: string
  school: string
  period: string
  grade: string
}

export interface WorkingStyle {
  icon: IconName
  title: string
  description: string
}

export interface Project {
  slug: string
  title: string
  subtitle?: string
  mockLabel?: string // short text shown on the generated screenshot
  category: string
  description: string
  tags: string[]
  featured: boolean
  status?: string
  image?: string // e.g. '/images/projects/royal-textiles.webp' — falls back to a generated mock
  liveUrl?: string
  sourceUrl?: string
  accent: [string, string]
}

export interface ContactInfo {
  heading: HeadingParts
  intro: string
  emailLabel: string
  phoneLabel: string
  locationLabel: string
  copyLabel: string
  copiedToast: string
  form: {
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submit: string
    sending: string
    successTitle: string
    mailTitle: string
    mailBody: string
    successBody: string
    errorTitle: string
    errors: { name: string; email: string; message: string }
  }
  endpoint: string // optional POST endpoint (Formspree etc.)
}

export interface ChatIntent {
  id: string
  keywords: string[]
  answer: string
}

export interface ChatConfig {
  title: string
  subtitle: string
  launcherLabel: string
  placeholder: string
  greeting: string
  suggestions: string[]
  fallback: string
  intents: ChatIntent[]
  apiUrl: string // optional LLM endpoint; empty = local engine
}

export interface Seo {
  siteUrl: string
  title: string
  description: string
  ogImage: string
  ogImageAlt: string
  keywords: string[]
  locale: string
}

/* ============================== Profile ============================== */

export const profile: Profile = {
  name: 'Fahd S.N',
  firstName: 'Fahd',
  lastName: 'S.N',
  initials: 'FS',
  role: '.NET Full-Stack Developer',
  city: 'Cuddalore, Tamil Nadu',
  country: 'India',
  openTo: 'Remote, UAE / GCC',
  notice: '30 days',
  email: 'fahdbinsyed@gmail.com',
  phone: '+919344557924',
  resumeUrl: '/Resume.pdf',
  devId: 'FD-01',
  since: '2023',
  stack: 'C# / .NET / React',
  company: 'Efforts Solutions IT',
  client: 'Etisalat (UAE)',
  year: 2026,
}

export const socials: Social[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sn-fahd', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/fahdbinsyed', icon: 'github' },
  { label: 'X', href: '', icon: 'x' }, // add your X profile URL to show it
]

/** Years of full-time experience. Change it here; the hero stat, Education counter and About lead line all use it. */
const yearsExp: Stat = { value: 3, suffix: '+', label: 'Years Exp' }

export const stats: Stat[] = [
  yearsExp,
  { value: 10, suffix: '+', label: 'Projects' },
  { value: 3, suffix: '', label: 'Companies' },
]

/* ============================== Navigation ============================== */

export const nav = {
  homeLabel: 'Home',
  blogLabel: 'Blog',
  blogUrl: '', // add your blog URL to show the link
  ctaLabel: 'Let’s talk',
  menuLabel: 'Menu',
  closeLabel: 'Close',
  skipLink: 'Skip to content',
  items: [
    { id: 'home', index: '00', label: 'Home' },
    { id: 'about', index: '01', label: 'About' },
    { id: 'services', index: '02', label: 'Services' },
    { id: 'experience', index: '03', label: 'Experience' },
    { id: 'skills', index: '04', label: 'Skills' },
    { id: 'projects', index: '05', label: 'Projects' },
    { id: 'contact', index: '06', label: 'Contact' },
  ] satisfies NavItem[],
  themeToLight: 'Switch to light theme',
  themeToDark: 'Switch to dark theme',
}

/* ============================== Intro gate ============================== */

export const intro = {
  kicker: 'Portfolio · 2026',
  button: 'Enter Portfolio',
  hint: 'Tap or press Enter',
}

/* ============================== Hero ============================== */

export const hero: Hero = {
  badge: 'Open to Opportunities',
  tagline: `// ${profile.role}`,
  intro:
    'I build secure, scalable backend systems in C# and .NET, and clean, fast frontends in React. 3+ years shipping production microservices for enterprise platforms.',
  primaryCta: 'View Projects',
  secondaryCta: 'Resume',
  scrollLabel: 'Scroll',
  idCard: {
    title: 'Developer ID',
    baseLabel: 'Base',
    stackLabel: 'Stack',
    sinceLabel: 'Since',
    devIdLabel: 'Dev ID',
    verified: 'Verified',
  },
}

/* ============================== Sections ============================== */

export const sections: Record<
  'about' | 'services' | 'experience' | 'skills' | 'education' | 'projects' | 'contact',
  SectionMeta
> = {
  about: {
    id: 'about',
    index: '01',
    label: 'About',
    heading: { pre: 'Engineering systems that ', highlight: 'scale', post: ' and stay secure.' },
  },
  services: {
    id: 'services',
    index: '02',
    label: 'Services',
    heading: { pre: 'What I ', highlight: 'build', post: ' for teams.' },
    intro: 'From hardened APIs to full products — end-to-end ownership across backend, frontend and data.',
  },
  experience: {
    id: 'experience',
    index: '03',
    label: 'Experience',
    heading: { pre: 'Where I’ve ', highlight: 'shipped', post: ' production code.' },
  },
  skills: {
    id: 'skills',
    index: '04',
    label: 'Skills',
    heading: { pre: 'My tech ', highlight: 'stack', post: ', measured honestly.' },
  },
  education: {
    id: 'education',
    index: '04.5',
    label: 'Education',
    heading: { pre: 'Foundations & ways of ', highlight: 'working', post: '.' },
  },
  projects: {
    id: 'projects',
    index: '05',
    label: 'Projects',
    heading: { pre: 'Selected ', highlight: 'work', post: '.' },
    intro: 'Scroll to explore →',
  },
  contact: {
    id: 'contact',
    index: '06',
    label: 'Contact',
    heading: { pre: 'Let’s build something ', highlight: 'together', post: '.' },
  },
}

/* ============================== About ============================== */

export const about: About = {
  codeLine: { keyword: 'const', name: 'passion', value: '"building"' },
  codeCard: {
    fileName: 'developer.ts',
    variable: 'fahd',
    fields: [
      { key: 'role', value: profile.role },
      { key: 'base', value: `${profile.city.split(',')[0]}, ${profile.country}` },
      { key: 'stack', value: ['C#', '.NET', 'ASP.NET Core', 'React'] },
      { key: 'focus', value: ['microservices', 'payments'] },
      { key: 'since', value: profile.since },
      { key: 'openToWork', value: true },
    ],
  },
  paragraphs: [
    // Lead line (shown larger). Years come from the "Years Exp" stat so they never drift apart.
    `**${yearsExp.value}${yearsExp.suffix ?? ''} years** building **payment systems** for **Etisalat (UAE)**: the Etisalat Payment Gateway, AANI instant payments (ISO 20022), HSM security and SoftPOS.`,
    `Software Developer at **${profile.company}** since ${profile.since}, building payment backend services in **C#/.NET** on contract for Etisalat.`,
    'I currently work on the **Etisalat Payment Gateway**, and before that **AANI Instant Payments**: microservices, secure APIs, HSM cryptography and ISO 20022 messaging — systems where correctness matters more than cleverness.',
    'On the side I build **front-end products**: a luxury e-commerce storefront, a video library app and **GrapheneUI**, my own CSS component library.',
  ],
  cards: [
    { icon: 'graduation', label: 'Education', value: 'MCA, Jain University' },
    { icon: 'map', label: 'Location', value: `${profile.city}, ${profile.country}` },
    { icon: 'target', label: 'Focus', value: '.NET backend & full-stack' },
    { icon: 'calendar', label: 'Availability', value: `${profile.notice} notice` },
  ],
}

/* ============================== Services ============================== */

export const services: Service[] = [
  {
    index: '01',
    icon: 'server',
    title: 'Backend API Development',
    description: 'Fast, well-documented REST APIs in ASP.NET Core with validation, auth and observability.',
  },
  {
    index: '02',
    icon: 'network',
    title: 'Microservices Architecture',
    description: 'Splitting monoliths into independently deployable services with clear contracts.',
  },
  {
    index: '03',
    icon: 'layers',
    title: 'Full-Stack Web Apps',
    description: 'React + .NET applications with typed APIs, clean UI and production-ready deploys.',
  },
  {
    index: '04',
    icon: 'shield',
    title: 'Secure Systems & Cryptography',
    description: 'HSM integrations, key management, HMAC and encryption flows done the right way.',
  },
  {
    index: '05',
    icon: 'database',
    title: 'Database Design & Data Access',
    description: 'Oracle schema design and tuned queries, with data access through Entity Framework and Dapper.',
  },
  {
    index: '06',
    icon: 'code',
    title: 'Frontend & UI Engineering',
    description: 'Responsive React and Next.js interfaces with clean state management, SEO and polished motion.',
  },
]

/* ============================== Experience ============================== */

export const experience: ExperienceItem[] = [
  {
    role: 'Software Developer',
    company: profile.company,
    employmentType: 'Full-time',
    period: 'Dec 2023 – Present',
    current: true,
    currentLabel: 'Current',
    location: 'Abu Dhabi, UAE · Remote',
    client: 'Contract – Etisalat, payroll via Efforts Solutions IT',
    bullets: [],
    groups: [
      {
        title: 'Etisalat Payment Gateway (EPG)',
        status: 'Current',
        bullets: [
          'Develop and maintain backend services for the Etisalat Payment Gateway using ASP.NET Core Web API and C#.',
          'Build secure RESTful APIs for payment processing and financial services.',
          'Integrate with Hardware Security Modules (HSM) for cryptographic operations: key generation, encryption/decryption, Key Check Value (KCV) validation, HMAC validation and secure key management.',
          'Develop SoftPOS backend services with secure cryptographic workflows, transaction key management and payment-terminal security.',
          'Implement payment integration enhancements, including PayPal Wallet services and shipping-address processing.',
          'Troubleshoot production issues across microservices by analysing logs and debugging APIs, finding root causes and shipping permanent fixes.',
          'Investigate and optimise SQL queries to resolve reporting issues such as duplicate records and data inconsistencies.',
        ],
      },
      {
        title: 'AANI Instant Payments',
        status: 'Previous',
        bullets: [
          'Developed backend services for the AANI Instant Payments platform using ASP.NET Core Web API and C#.',
          'Implemented ISO 20022 financial messaging, including XML serialization/deserialization and XSD schema validation.',
          'Designed and maintained ISO-compliant DTOs and XML generation for payment transactions.',
          'Integrated IBAN verification and transaction status updates with external payment participants.',
          'Automated API testing with SpecFlow, RestSharp and Postman to validate payment scenarios and error handling.',
          'Supported end-to-end integration, testing and deployment of real-time payment processing.',
          'Optimised database access and application performance using Dapper.',
          'Collaborated with cross-functional Agile teams to deliver scalable, secure, high-performance backends.',
        ],
      },
    ],
    earlierRoles: [{ role: 'Trainee', period: 'Oct 2023 – Nov 2023' }],
    projectTags: ['EPG', 'SoftPOS', 'HSM', 'PayPal Wallet', 'AANI', 'ISO 20022'],
    tech: ['C#', 'ASP.NET Core', 'Web API', 'Microservices', 'REST', 'SQL', 'Dapper', 'SpecFlow', 'RestSharp', 'Postman'],
  },
  {
    role: 'Application Developer Trainee',
    company: 'Pixel Avatar',
    employmentType: 'Full-time',
    period: 'Jan 2023 – Jun 2023',
    current: false,
    currentLabel: 'Current',
    location: 'Chennai, India · Hybrid',
    bullets: [
      'Built responsive, reusable UI components with React, Next.js, Tailwind CSS and JavaScript across multiple client projects.',
      'Worked across the full lifecycle: requirements, design, development, testing, deployment and post-launch support.',
      'Ran cross-browser and cross-device testing to keep the experience consistent and fast.',
      'Wrote clean, maintainable, component-based code following modern web standards and UI/UX best practices.',
      'Debugged, optimised performance and shipped feature enhancements with designers, developers and stakeholders.',
    ],
    projectTags: ['Agdiagnostics', 'GbsSystems', '7HillsWebsite'],
    tech: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'CSS', 'JavaScript'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Shiash Info Solutions Private Limited',
    employmentType: 'Internship',
    period: 'Jun 2021 – Aug 2021',
    current: false,
    currentLabel: 'Current',
    bullets: [
      'Built a full-stack web application with Java, JDBC, MySQL, HTML and CSS from defined business requirements.',
      'Designed and implemented both the frontend and backend as one integrated, user-friendly app.',
      'Managed database access with JDBC and MySQL for efficient storage and retrieval.',
    ],
    tech: ['Java', 'JDBC', 'MySQL', 'HTML', 'CSS'],
  },
]

export const experienceLabels = {
  projectsLabel: 'Projects',
  techLabel: 'Tech',
  earlierLabel: 'Joined as',
  showAll: (n: number) => `Show ${n} more`,
  showLess: 'Show less',
}

/* ============================== Skills ============================== */

export const skills: SkillCategory[] = [
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'C# (.NET)', value: 90 },
      { name: 'ASP.NET Core', value: 88 },
      { name: 'ASP.NET Web API', value: 88 },
      { name: 'RESTful API Design', value: 85 },
      { name: 'OpenAPI / Swagger', value: 80 },
      { name: 'Java · Python (basic)', value: 45 },
    ],
    also: ['.NET 8', '.NET Framework', 'ASP.NET MVC', 'Microservices', 'LINQ', 'async / await'],
  },
  {
    title: 'Frontend',
    icon: 'layers',
    skills: [
      { name: 'React', value: 85 },
      { name: 'JavaScript (ES6+)', value: 82 },
      { name: 'Responsive UI', value: 85 },
      { name: 'Tailwind CSS', value: 80 },
      { name: 'Next.js', value: 65 },
    ],
    also: ['HTML5', 'CSS3', 'Redux Toolkit', 'Context API', 'React Router', 'Vite'],
  },
  {
    title: 'Data & Payments',
    icon: 'database',
    skills: [
      { name: 'ISO 20022 (PACS) · XML / XSD', value: 85 },
      { name: 'Oracle DB', value: 80 },
      { name: 'Dapper', value: 78 },
      { name: 'Entity Framework', value: 75 },
      { name: 'HSM · Thales payShield 10K', value: 75 },
    ],
    also: ['MySQL', 'SQL', 'Payment Gateway Integration', 'Payment Processing', 'XML Serialization'],
  },
  {
    title: 'Testing & Tools',
    icon: 'bug',
    skills: [
      { name: 'Git / GitHub / Bitbucket', value: 85 },
      { name: 'Postman', value: 85 },
      { name: 'SpecFlow (BDD)', value: 75 },
      { name: 'RestSharp', value: 75 },
      { name: 'JIRA', value: 75 },
    ],
    also: ['API Testing', 'Visual Studio', 'VS Code', 'IIS', 'Netlify', 'Vercel', 'Cloudinary'],
  },
  {
    title: 'Architecture & Practices',
    icon: 'network',
    skills: [],
    also: ['Clean Architecture', 'Object-Oriented Programming', 'Error Handling & Logging', 'Agile / Scrum'],
  },
]

export const skillLabels = { also: 'Also work with' }

export const marquee: string[] = [
  'C#',
  '.NET',
  'ASP.NET Core',
  'Web API',
  'REST',
  'Swagger',
  'React',
  'Next.js',
  'JavaScript',
  'Tailwind CSS',
  'Oracle',
  'Entity Framework',
  'Dapper',
  'ISO 20022',
  'XML / XSD',
  'SpecFlow',
  'RestSharp',
  'Postman',
  'Git',
  'JIRA',
  'Vercel',
  'Netlify',
]

/* ============================== Education ============================== */

export const education = {
  degreesTitle: 'Degrees',
  stylesTitle: 'Ways of working',
  countersTitle: 'By the numbers',
  gradeLabel: 'CGPA',
  degrees: [
    {
      degree: 'MCA',
      field: 'Master of Computer Applications',
      school: 'Jain (Deemed-to-be University)',
      period: '2021 – 2023',
      grade: '8.9 · First Class with Distinction',
    },
    {
      degree: 'BCA',
      field: 'Bachelor of Computer Applications',
      school: 'BSA Crescent Institute of Science and Technology',
      period: '2018 – 2021',
      grade: '8.7 · First Class with Distinction',
    },
  ] satisfies Degree[],
  counters: [
    { ...yearsExp, label: 'Years' },
    { value: 10, suffix: '+', label: 'Projects' },
    { value: 70, suffix: '+', label: 'APIs shipped' },
    { value: 3, suffix: '', label: 'Companies' },
  ] satisfies Stat[],
}

export const workingStyles: WorkingStyle[] = [
  {
    icon: 'rocket',
    title: 'Agile development',
    description: 'Scrum sprints, stand-ups and retrospectives. Comfortable owning stories end-to-end.',
  },
  {
    icon: 'users',
    title: 'Team collaboration',
    description: 'Cross-functional teamwork with designers, QA and product managers.',
  },
  {
    icon: 'cloud',
    title: 'Remote discipline',
    description: 'Self-managed, with async communication and a documentation-first approach.',
  },
  {
    icon: 'message',
    title: 'Clear communication',
    description: 'Technical writing, code reviews and stakeholder updates.',
  },
  {
    icon: 'code',
    title: 'Clean, testable code',
    description: 'Small units, explicit contracts and code reviewers actually enjoy reading.',
  },
  {
    icon: 'bug',
    title: 'Debug to root cause',
    description: 'I fix the reason, not the symptom — and leave a note so it stays fixed.',
  },
]

/* ============================== Projects ============================== */

export const projectLabels = {
  featured: 'Featured',
  live: 'Live site',
  source: 'Source code',
  nda: 'Client project · Private',
  carouselLabel: 'Featured projects',
}

export const projects: Project[] = [
  {
    slug: 'etisalat-epg',
    title: 'Etisalat Payment Gateway (EPG)',
    mockLabel: 'EPG',
    category: 'Client work · Etisalat',
    description:
      'Backend services and secure REST APIs for Etisalat’s payment gateway, including PayPal Wallet integration, shipping-address processing and production troubleshooting across microservices.',
    tags: ['C#', 'ASP.NET Core', 'Microservices', 'SQL'],
    featured: true,
    accent: ['#970578', '#3562E9'],
  },
  {
    slug: 'hsm-softpos',
    title: 'HSM & SoftPOS Security',
    mockLabel: 'HSM',
    category: 'Client work · Etisalat',
    description:
      'HSM-backed cryptography for payments: key generation, encryption/decryption, KCV and HMAC validation and secure key management, plus SoftPOS transaction key workflows.',
    tags: ['.NET', 'HSM', 'SoftPOS', 'Cryptography'],
    featured: true,
    accent: ['#233E91', '#3562E9'],
  },
  {
    slug: 'aani',
    title: 'AANI Instant Payments',
    mockLabel: 'AANI',
    category: 'Client work · Etisalat',
    description:
      'Real-time payments backend built on ISO 20022 messaging: XML/XSD validation, IBAN verification and transaction status updates, with SpecFlow test automation.',
    tags: ['C#', 'ASP.NET Core', 'ISO 20022', 'Dapper', 'SpecFlow'],
    featured: true,
    accent: ['#0E7C66', '#233E91'],
  },
  {
    slug: 'royal-textiles',
    title: 'E-commerce Frontend Web App',
    subtitle: 'Royal Textiles',
    mockLabel: 'Royal Textiles',
    category: 'Personal project · E-commerce',
    description:
      'Luxury e-commerce storefront SPA with persistent cart and recently-viewed state, dynamic SEO meta tags and an animated mobile filter drawer.',
    tags: ['React', 'Vite', 'Redux Toolkit', 'Tailwind CSS', 'Framer Motion'],
    featured: true,
    liveUrl: 'https://royaltextiles.vercel.app/',
    accent: ['#970578', '#E0802E'],
  },
  {
    slug: 'video-library',
    title: 'Video Library',
    mockLabel: 'Video Library',
    category: 'Personal project · Streaming',
    description:
      'Video streaming front end with JWT auth, playlists, likes, watch later and history, built on Context + useReducer and a MirageJS mock REST API.',
    tags: ['React', 'Vite', 'Context API', 'MirageJS', 'CSS'],
    featured: true,
    liveUrl: 'https://videolibrary-lime.vercel.app/',
    accent: ['#3562E9', '#22A7C9'],
  },
  {
    slug: 'grapheneui',
    title: 'GrapheneUI',
    mockLabel: 'GrapheneUI',
    category: 'Personal project · CSS library',
    description:
      'Lightweight CSS component library built from scratch: 15+ responsive components themed with CSS variables, plus interactive documentation with live previews.',
    tags: ['HTML5', 'CSS', 'JavaScript'],
    featured: true,
    liveUrl: 'https://grapheneui.netlify.app/',
    accent: ['#233E91', '#970578'],
  },
]

/* ============================== Contact ============================== */

export const contact: ContactInfo = {
  heading: sections.contact.heading,
  intro:
    'Have a role, a project or a gnarly backend problem? I usually reply within a day.',
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  locationLabel: 'Based in',
  copyLabel: 'Copy email address',
  copiedToast: 'Email copied to clipboard',
  form: {
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about the role or project…',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message sent!',
    /** Shown when there is no form endpoint and the visitor's mail app opens instead */
    mailTitle: 'Opening your mail app',
    mailBody: `Press send there to finish. No mail app? Write to ${profile.email}.`,
    successBody: 'Thanks for reaching out — I’ll get back to you soon.',
    errorTitle: 'Something went wrong. Please email me directly.',
    errors: {
      name: 'Please enter your name (at least 2 characters).',
      email: 'Please enter a valid email address.',
      message: 'Please write a message (at least 10 characters).',
    },
  },
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
}

/* ============================== Ask AI chat ============================== */

const skillSummary = skills
  .map((c) => `${c.title}: ${(c.skills.length ? c.skills.map((s) => s.name) : c.also ?? []).slice(0, 5).join(', ')}`)
  .join('; ')

const projectSummary = projects.map((p) => `${p.title} (${p.tags.slice(0, 2).join(', ')})`).join(' · ')

export const chatFAQ: ChatConfig = {
  title: `Ask ${profile.firstName} AI`,
  subtitle: 'Answers from my portfolio data',
  launcherLabel: `Ask ${profile.firstName} AI`,
  placeholder: 'Ask about skills, projects…',
  greeting: `Hi! I’m ${profile.firstName}’s portfolio assistant. Ask me about skills, experience, projects or availability.`,
  suggestions: [
    'What are your skills?',
    'Tell me about your experience',
    'Show me projects',
    'Are you open to work?',
  ],
  fallback: `I’m not sure about that one — but ${profile.firstName} would love to answer directly. Email ${profile.email} or try asking about skills, experience, projects or availability.`,
  intents: [
    {
      id: 'greeting',
      keywords: ['hi', 'hello', 'hey', 'salam', 'assalamu', 'good morning', 'good evening'],
      answer: `Hello! 👋 I can tell you about ${profile.firstName}’s skills, experience, projects or availability.`,
    },
    {
      id: 'skills',
      keywords: ['skill', 'skills', 'stack', 'tech', 'technologies', 'know', 'language', 'languages', 'tools', 'expertise'],
      answer: `Core: C#, ASP.NET Core and Web API on the backend, React and Next.js on the frontend, plus ISO 20022 messaging and HSM integration. Highlights — ${skillSummary}. Ask about any one, or see the Skills section for the full list.`,
    },
    {
      id: 'experience',
      keywords: ['experience', 'work history', 'worked', 'job', 'company', 'career', 'etisalat', 'epg', 'aani', 'iso 20022', 'softpos', 'efforts', 'background', 'role', 'current'],
      answer: `${profile.firstName} is a Software Developer at ${profile.company} (Dec 2023 – present, joined as a trainee in Oct 2023), on contract with Etisalat in the UAE, working remotely. Current: the Etisalat Payment Gateway (EPG) — secure payment APIs, HSM cryptography (key generation, KCV/HMAC validation), SoftPOS and PayPal Wallet integration. Previous: AANI Instant Payments — ISO 20022 messaging, IBAN verification and SpecFlow test automation. Before that: Application Developer Trainee at Pixel Avatar (Jan–Jun 2023) and a Software Engineer internship at Shiash Info Solutions (2021).`,
    },
    {
      id: 'projects',
      keywords: ['project', 'projects', 'portfolio', 'built', 'build', 'show', 'work samples', 'apps'],
      answer: `Featured projects: ${projectSummary}. Scroll to the Projects section for details.`,
    },
    {
      id: 'hire',
      keywords: ['open to work', 'open', 'available', 'availability', 'hire', 'hiring', 'opportunity', 'opportunities', 'notice', 'relocate', 'uae', 'gcc', 'dubai', 'remote'],
      answer: `Yes! Open to .NET backend / full-stack roles · India (remote/hybrid), ${profile.openTo} · ${profile.notice} notice.`,
    },
    {
      id: 'contact',
      keywords: ['contact', 'email', 'reach', 'phone', 'call', 'mail', 'linkedin', 'connect'],
      answer: `Email ${profile.email} or call ${profile.phone}. LinkedIn: linkedin.com/in/sn-fahd.`,
    },
    {
      id: 'education',
      keywords: ['education', 'degree', 'mca', 'bca', 'university', 'college', 'study', 'studied', 'cgpa'],
      answer: 'MCA from Jain (Deemed-to-be University), 2021–2023, CGPA 8.9; and BCA from BSA Crescent Institute of Science and Technology, 2018–2021, CGPA 8.7 — both First Class with Distinction.',
    },
    {
      id: 'security',
      keywords: ['hsm', 'crypto', 'cryptography', 'security', 'secure', 'payshield', 'thales', 'encryption', 'hmac', 'pin', 'kcv', 'softpos', 'key management'],
      answer: 'Security is a speciality: on the Etisalat Payment Gateway, Fahd integrates with Hardware Security Modules for key generation, encryption/decryption, KCV and HMAC validation and secure key management, and builds SoftPOS transaction key workflows.',
    },
    {
      id: 'location',
      keywords: ['where', 'location', 'based', 'live', 'city', 'country', 'india', 'timezone'],
      answer: `Based in ${profile.city}, ${profile.country} (IST, UTC+5:30) — comfortable overlapping with GCC hours.`,
    },
    {
      id: 'services',
      keywords: ['service', 'services', 'offer', 'help', 'freelance', 'do you do'],
      answer: `Services: ${services.map((s) => s.title).join(' · ')}.`,
    },
    {
      id: 'resume',
      keywords: ['resume', 'cv', 'pdf', 'download'],
      answer: 'You can open the résumé from the “Resume” button in the hero section.',
    },
  ],
  apiUrl: import.meta.env.VITE_CHAT_API_URL ?? '',
}

/* ============================== Footer ============================== */

export const footer = {
  tagline: 'Secure backends. Fast frontends. Shipped.',
  quickLinksTitle: 'Quick links',
  sitemapTitle: 'Sitemap',
  socialsTitle: 'Elsewhere',
  quickLinks: [
    { label: 'Resume', href: profile.resumeUrl },
    { label: 'Email me', href: `mailto:${profile.email}` },
    { label: 'Ask AI', href: '#ask-ai' },
  ],
  copyright: `© ${profile.year} ${profile.name}. Built with React & Three.js`,
  backToTop: 'Back to top',
}

/* ============================== SEO ============================== */

const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://fahdsn-portfolio.vercel.app').replace(/\/$/, '')

export const seo: Seo = {
  siteUrl,
  title: `${profile.name} — ${profile.role} | C#, ASP.NET Core, React`,
  description:
    '.NET full-stack developer from India building secure, scalable microservices and modern React apps. Open to remote and UAE/GCC roles.',
  ogImage: `${siteUrl}/og-image.png`,
  ogImageAlt: `${profile.name} — ${profile.role}. C#, .NET, ASP.NET Core, React and microservices.`,
  keywords: ['.NET developer', 'C#', 'ASP.NET Core', 'React developer', 'microservices', 'full-stack developer India', 'UAE'],
  locale: 'en_US',
}
