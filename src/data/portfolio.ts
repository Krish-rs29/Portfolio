export interface DemoCredentials {
  email: string;
  password: string;
}

export interface ProjectItem {
  id: 'vexa' | 'virasat' | 'scanin';
  title: string;
  subtitle: string;
  category: string;
  status: string;
  highlight?: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  demoCredentials?: DemoCredentials;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; detail: string }[];
}

export interface AchievementItem {
  id: string;
  year: string;
  badge: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

export const PROFILE = {
  name: 'Krishikaa',
  monogram: 'K',
  role: 'Full-Stack Developer & CS Undergrad',
  headline: 'Engineering reliable software with precision & intent.',
  intro:
    'Second-year Computer Science & Engineering student at Rajalakshmi Engineering College (9.31 CGPA). I design and build full-stack web applications, FinTech solutions, and backend systems that turn complex workflows into clean digital products.',
  location: 'Chennai, Tamil Nadu, India',
  institution: 'Rajalakshmi Engineering College',
  degree: 'B.E. Computer Science & Engineering',
  year: 'Second Year',
  cgpa: '9.31',
  availability: 'Open to SWE & Full-Stack Internships',
  email: 'krishikaarshappy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/krishikaa-rs-256800388/',
  github: 'https://github.com/Krish-rs29',
};

export const SKILLS: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core systems, object-oriented & scripting foundations',
    items: [
      { name: 'Java', detail: 'OOP, Jakarta EE, Backend Logic' },
      { name: 'TypeScript', detail: 'Type-safe frontend architecture' },
      { name: 'JavaScript', detail: 'ES6+, DOM, Async workflows' },
      { name: 'Python', detail: 'Scripting & problem solving' },
      { name: 'C', detail: 'Memory & algorithmic fundamentals' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive interfaces, state & modern component systems',
    items: [
      { name: 'React', detail: 'Modular UI & hooks' },
      { name: 'Tailwind CSS', detail: 'Design systems & utility styling' },
      { name: 'HTML5', detail: 'Semantic, accessible markup' },
      { name: 'CSS3', detail: 'Grid, Flexbox & micro-interactions' },
      { name: 'Responsive UI', detail: 'Mobile-first fluid layouts' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'Server-side architecture, persistence & data integrity',
    items: [
      { name: 'Jakarta Servlets & JSP', detail: 'Java enterprise web apps' },
      { name: 'JDBC', detail: 'Parameterized relational access' },
      { name: 'SQL', detail: 'Schema design & querying' },
      { name: 'TiDB Cloud / MySQL', detail: 'Distributed & relational DBs' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Engineering',
    subtitle: 'Deployment, version control & software craftsmanship',
    items: [
      { name: 'Git & GitHub', detail: 'Version control & collaboration' },
      { name: 'Docker', detail: 'Containerized app environments' },
      { name: 'Apache Tomcat', detail: 'Servlet container deployment' },
      { name: 'Vercel & Render', detail: 'Cloud hosting & CI deploys' },
      { name: 'Technical Documentation', detail: 'Clear specs & architecture notes' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vexa',
    title: 'VEXA',
    subtitle: 'Personal Finance Management Application',
    category: 'Full-Stack Product',
    status: 'Deployed on Vercel',
    description:
      'A personal finance management application that helps users manage transactions, track expenses, organize finances and monitor their spending.',
    highlights: [
      'Real-time income and expense tracking with categorized transactions',
      'Clear spending summaries and organized financial monitoring',
      'Clean, responsive interface built for everyday money management',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://vexa-tracker.vercel.app/',
    demoCredentials: {
      email: 'demo@vexa.app',
      password: 'VexaPublicDemo@2026!',
    },
  },
  {
    id: 'virasat',
    title: 'Virasat',
    subtitle: 'Family Financial Asset Discovery & Claim Readiness',
    category: 'FinTech Solution',
    status: 'Deployed on Vercel',
    highlight: '1st Place · FinTech Domain @ PEC Hacks 4.0',
    description:
      'Built to help families discover and organize potentially unclaimed financial assets—spanning bank deposits, provident funds, insurance policies, and mutual funds—while clarifying missing documentation and next claim steps.',
    highlights: [
      'Guided discovery workflow for fragmented family financial records',
      'Document readiness checklist & step-by-step claim preparation',
      '100% client-side privacy: visitor-entered data stays inside the browser',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'FinTech Workflows', 'Client-Side Privacy', 'Vercel'],
    liveUrl: 'https://virasatweb-seven.vercel.app',
    note: 'Public demo uses fictional sample data; guides claim preparation without submitting claims.',
  },
  {
    id: 'scanin',
    title: 'ScanIn',
    subtitle: 'Smart Attendance Management System',
    category: 'Enterprise Web System',
    status: 'Deployed on Render',
    description:
      'An attendance management platform utilizing dynamically rotating, digitally signed QR codes to make classroom verification tamper-resistant, paired with dedicated faculty and student workflows.',
    highlights: [
      'Dynamically rotating & digitally signed QR code verification',
      'Duplicate scan prevention, real-time validation & attendance history',
      'Containerized Java 21 backend backed by TiDB Cloud (MySQL)',
    ],
    stack: ['Java 21', 'Jakarta Servlets', 'JSP', 'JDBC', 'TiDB Cloud', 'Docker', 'Apache Tomcat'],
    liveUrl: 'https://scanin-attendance.onrender.com/',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'pec-hacks',
    year: 'Hackathon Winner',
    badge: '1st Place · FinTech',
    title: 'Winner — FinTech Domain at PEC Hacks 4.0',
    organization: 'PEC Hacks 4.0',
    description:
      'Awarded 1st place in the FinTech domain for conceptualizing, architecting, and shipping Virasat — a family asset discovery platform tackling unclaimed financial holdings and unorganized paperwork across Indian institutions.',
    tags: ['1st Place FinTech', 'Product Prototyping', 'Team Collaboration', 'Rapid Delivery'],
    featured: true,
  },
  {
    id: 'academic-standing',
    year: '2024 – Present',
    badge: 'Academic Excellence',
    title: '9.31 / 10 CGPA · B.E. Computer Science & Engineering',
    organization: 'Rajalakshmi Engineering College, Chennai',
    description:
      'Maintaining a 9.31 cumulative GPA in Computer Science & Engineering while actively translating coursework in data structures, databases, and object-oriented systems into deployed full-stack applications.',
    tags: ['9.31 CGPA', 'Core CS Foundations', 'Systems & Databases'],
  },
  {
    id: 'production-deploys',
    year: 'Engineering',
    badge: 'Production Shipping',
    title: 'End-to-End Cloud & Containerized Deployments',
    organization: 'Vercel · Render · TiDB Cloud',
    description:
      'Shipped multiple live web applications from architecture to production—spanning containerized Java 21 / Jakarta Servlet systems with Docker on Render and privacy-first FinTech web apps on Vercel.',
    tags: ['Docker', 'Java 21', 'Cloud Databases', 'Full-Stack Delivery'],
  },
];
