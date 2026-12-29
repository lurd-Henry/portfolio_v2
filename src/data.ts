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
  name: 'Alex Morgan',
  firstName: 'Alex',
  email: 'hello@alexmorgan.dev',
  location: 'London, UK',
  years: 5,
  availability: 'Available for work',
  bio: 'I’m a full stack developer focused on thoughtful interfaces, reliable APIs, and the little details that make the web feel effortless.',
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

export const technologies = [
  { name: 'React', group: 'Frontend', symbol: '⚛' },
  { name: 'TypeScript', group: 'Frontend', symbol: 'TS' },
  { name: 'Next.js', group: 'Frontend', symbol: 'N' },
  { name: 'Node.js', group: 'Backend', symbol: '⬡' },
  { name: 'PHP', group: 'Backend', symbol: 'php' },
  { name: 'PostgreSQL', group: 'Database', symbol: 'P' },
  { name: 'MySQL', group: 'Database', symbol: 'My' },
  { name: 'Git', group: 'Workflow', symbol: '◆' },
]

export function liveLink(project: Project) {
  return project.liveUrl || `#/live/${project.id}`
}
