export const profile = {
  name: 'Zabiullah Azami',
  firstName: 'Zabiullah',
  lastName: 'Azami',
  title: 'Full-Stack Developer | Web & App Developer',
  tagline: 'Building Ideas Into Digital Reality.',
  intro: "I'm passionate about creating modern websites, applications, and intelligent digital solutions.",
  bio: "I'm a Full-Stack Developer passionate about building modern websites, web applications, mobile applications, and AI-powered digital solutions. I enjoy transforming creative ideas into functional, scalable, and user-friendly digital products.",
  aboutPoints: [
    {
      title: 'What I Build',
      text: 'Modern websites, web applications, mobile applications, and AI-powered digital solutions designed to be useful, scalable, and user-friendly.',
    },
    {
      title: 'How I Work',
      text: 'I focus on clean architecture, thoughtful user experience, and reliable development practices to turn ideas into real digital products.',
    },
    {
      title: 'What Drives Me',
      text: 'I enjoy solving problems through code and continuously learning new technologies to build better digital experiences.',
    },
  ],
  email: import.meta.env.VITE_PUBLIC_EMAIL || '',
  socials: [
    { platform: 'GitHub', url: '#', icon: 'github' },
    { platform: 'LinkedIn', url: '#', icon: 'linkedin' },
  ],
}

export const skillCategories = [
  {
    name: 'Frontend',
    skills: [
      'HTML5 & Semantic Markup',
      'CSS3 (Flexbox, Grid, Responsive Design)',
      'Tailwind CSS / Sass',
      'JavaScript (ES6+)',
      'TypeScript',
      'Vue.js (Pinia, Vue Router)',
      'React (Redux, Next.js)',
      'Nuxt.js (SSR/SSG)',
      'Vite / Webpack',
      'Web Accessibility (WCAG) & Core Web Vitals',
    ],
    icon: 'monitor',
  },
  {
    name: 'Backend',
    skills: [
      'PHP & Laravel',
      'Node.js & Express',
      'Python & Django',
      'RESTful APIs & GraphQL',
      'Authentication (OAuth2, JWT, Sessions)',
      'WebSockets / Real-time Events',
      'Queues & Background Jobs',
      'Web Security (OWASP Top 10, CORS, CSRF, XSS)',
    ],
    icon: 'server',
  },
  {
    name: 'Databases & Caching',
    skills: [
      'MySQL',
      'PostgreSQL',
      'Database Indexing & Query Optimization',
      'Redis (Caching & Session Storage)',
      'MongoDB (NoSQL)',
    ],
    icon: 'database',
  },
  {
    name: 'DevOps, Cloud & Servers',
    skills: [
      'Git & GitHub / GitLab',
      'Docker & Docker Compose',
      'CI/CD Pipelines (GitHub Actions)',
      'Linux CLI',
      'Nginx / Apache',
      'AWS / DigitalOcean / Google Cloud',
      'DNS, SSL/TLS & Reverse Proxies',
    ],
    icon: 'cloud',
  },
  {
    name: 'Testing & Monitoring',
    skills: [
      'PHPUnit / Jest / Vitest',
      'Playwright / Cypress (End-to-End Testing)',
      'Postman / Swagger (API Documentation & Testing)',
      'Sentry / Logging & Error Monitoring',
    ],
    icon: 'flask',
  },
  {
    name: 'Architecture & Engineering',
    skills: [
      'System Design & Scalability',
      'Design Patterns & SOLID Principles',
      'Microservices vs. Monolith Architecture',
      'Agile / Scrum & Code Reviews',
    ],
    icon: 'layers',
  },
]

export const projects = []

export const services = [
  { title: 'Website Development', description: 'Modern, responsive websites built with clean code, strong performance, and a polished user experience.', icon: 'globe' },
  { title: 'Web Application Development', description: 'Scalable web applications tailored to real business needs, from interface to backend logic.', icon: 'app-window' },
  { title: 'Backend & API Development', description: 'Secure, maintainable server-side systems and well-structured REST APIs.', icon: 'server' },
  { title: 'Database Development', description: 'Organized relational database structures built for clarity, integrity, and long-term growth.', icon: 'database' },
  { title: 'AI Integration', description: 'Practical AI-powered features integrated into products to enhance functionality and user value.', icon: 'bot' },
  { title: 'Mobile Application Development', description: 'Mobile-friendly digital products designed to deliver smooth and practical user experiences.', icon: 'smartphone' },
]
