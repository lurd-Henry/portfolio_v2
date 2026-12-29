export type Project = {
  id: string
  name: string
  category: string
  description: string
  stack: string[]
  year: string
  color: string
  /** Optional real project URL. The local interactive demo is used by default. */
  liveUrl?: string
  /** Optional screenshot path, relative to public/, or a full image URL. */
  screenshot?: string
  challenge: string
  outcome: string
}

// Replace this sample content with your own profile and project information.
export const profile = {
  name: 'Henry Blessing',
  firstName: 'Henry',
  email: 'henrywrites.b@gmail.com',
  phone: '+234 9063736860',
  years: 5,
  availability: 'Available for work',
  bio: 'I build web apps from interface to infrastructure, with a focus on making complex workflows simple.',
  about: 'I’m Henry, a full-stack developer who enjoys bringing design and engineering together. I build accessible interfaces, model the data behind them, and take projects through deployment.',
}

export const projects: Project[] = [
  {
    id: 'finflow', name: 'FinFlow', category: 'Financial dashboard', year: '2025',
    description: 'A clear, real-time dashboard for tracking personal finances.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'], color: 'purple',
    challenge: 'Make financial information approachable while keeping balances, spending trends, and recent activity easy to scan.',
    outcome: 'A responsive dashboard with interactive date ranges, spending summaries, and a focused transaction view.',
  },
  {
    id: 'studioform', name: 'StudioForm', category: 'Creative workspace', year: '2024',
    description: 'A collaborative workspace for organizing creative projects.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma'], color: 'orange',
    challenge: 'Give creative teams a simple place to organize work across different stages of production.',
    outcome: 'A clean project board with movable tasks and a responsive layout for small screens.',
  },
  {
    id: 'atlas', name: 'Atlas Market', category: 'E-commerce', year: '2024',
    description: 'A modern storefront for independent lifestyle brands.',
    stack: ['React', 'PHP', 'MySQL', 'CSS'], color: 'green',
    challenge: 'Create a fast storefront that gives products room to breathe and makes browsing intuitive.',
    outcome: 'A responsive catalog with category filters and a lightweight shopping bag.',
  },
]

export const technologyGroups = [
  { name: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Next.js', 'Vite'] },
  { name: 'Backend & APIs', items: ['Node.js', 'Express', 'PHP', 'REST APIs'] },
  { name: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'] },
  { name: 'Cloud & tooling', items: ['AWS', 'Docker', 'Cloudinary', 'CI/CD', 'Render'] },
]

export function liveLink(project: Project) {
  return project.liveUrl || `#/live/${project.id}`
}
