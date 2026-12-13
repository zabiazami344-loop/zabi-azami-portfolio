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
  email: import.meta.env.VITE_PUBLIC_EMAIL || '',
  socials: [
    { platform: 'GitHub', url: '#', icon: 'github' },
    { platform: 'LinkedIn', url: '#', icon: 'linkedin' },
  ],
}

export const skillCategories = [
  { name: 'Frontend Development', skills: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js 3', 'Tailwind CSS'], icon: 'monitor' },
  { name: 'Backend Development', skills: ['PHP', 'Laravel', 'REST APIs', 'Node.js'], icon: 'server' },
  { name: 'Databases', skills: ['MySQL', 'PostgreSQL', 'SQLite'], icon: 'database' },
  { name: 'Tools & Technologies', skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Figma'], icon: 'wrench' },
  { name: 'AI & Application Development', skills: ['AI Integration', 'Web Apps', 'Mobile Apps', 'LLM Prompting'], icon: 'sparkles' },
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
