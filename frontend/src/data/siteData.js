export const profile = {
  name: 'Zabi Azami',
  firstName: 'Zabi',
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
  email: '',
  socials: [
    { platform: 'GitHub', url: '#', icon: 'github' },
    { platform: 'LinkedIn', url: '#', icon: 'linkedin' },
  ],
}

export const skillCategories = [
  { name: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Tailwind CSS'] },
  { name: 'Backend', skills: ['PHP', 'Laravel', 'REST APIs'] },
  { name: 'Database', skills: ['MySQL'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
  { name: 'Other Interests', skills: ['AI Integration', 'Mobile App Development'] },
]

export const projects = [
  {
    id: 1,
    slug: 'project-placeholder-1',
    title: 'Project Title',
    description: 'Project details will be added here. This placeholder represents a future project showcase entry.',
    image: null,
    technologies: ['Vue.js', 'Laravel', 'MySQL'],
    githubUrl: '',
    liveUrl: '',
    featured: true,
  },
  {
    id: 2,
    slug: 'project-placeholder-2',
    title: 'Project Title',
    description: 'Project details will be added here. This placeholder represents a future project showcase entry.',
    image: null,
    technologies: ['JavaScript', 'PHP', 'REST API'],
    githubUrl: '',
    liveUrl: '',
    featured: false,
  },
  {
    id: 3,
    slug: 'project-placeholder-3',
    title: 'Project Title',
    description: 'Project details will be added here. This placeholder represents a future project showcase entry.',
    image: null,
    technologies: ['Vue.js', 'Tailwind CSS'],
    githubUrl: '',
    liveUrl: '',
    featured: false,
  },
]

export const services = [
  { title: 'Website Development', description: 'Modern, responsive websites built with clean code, strong performance, and a polished user experience.', icon: 'globe' },
  { title: 'Web Application Development', description: 'Scalable web applications tailored to real business needs, from interface to backend logic.', icon: 'app-window' },
  { title: 'Mobile Application Development', description: 'Mobile-friendly digital products designed to deliver smooth and practical user experiences.', icon: 'smartphone' },
  { title: 'Backend Development', description: 'Secure and maintainable server-side systems that power reliable digital products.', icon: 'server' },
  { title: 'API Development', description: 'Well-structured REST APIs that connect applications, services, and data efficiently.', icon: 'cable' },
  { title: 'AI Integration', description: 'Practical AI-powered features integrated into products to enhance functionality and user value.', icon: 'bot' },
  { title: 'Database Design', description: 'Organized relational database structures built for clarity, integrity, and long-term growth.', icon: 'database' },
]
