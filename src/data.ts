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
  repoUrl?: string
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
  years: 6,
  availability: 'Available for work',
  bio: 'I build web apps from interface to infrastructure, with a focus on making complex workflows simple.',
  about: 'I’m Henry, a full-stack developer who enjoys bringing design and engineering together. I build accessible interfaces, model the data behind them, and take projects through deployment.',
}

export const projects: Project[] = [
  {
    id: 'moregains', name: 'Moregains Services', category: 'Microfinance platform', year: '2026',
    description: 'A digital loan management platform connecting customers, field agents, and administrators.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Render'], color: 'green',
    liveUrl: 'https://moregains-services.onrender.com',
    repoUrl: 'https://github.com/lurd-Henry/moregains-services',
    screenshot: './project-shots/moregains.png',
    challenge: 'Bring loan applications, customer verification, agent assignments, and repayment tracking into a shared workflow.',
    outcome: 'Dedicated customer, agent, and administration portals support loan processing, disbursement, and repayment management.',
  },
  {
    id: 'kwiqeat', name: 'kwiqEat', category: 'Food delivery platform', year: '2026',
    description: 'A Nigerian food delivery platform for restaurant discovery, ordering, and menu management.',
    stack: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Cloudinary', 'CI/CD'], color: 'orange',
    liveUrl: 'https://kwiqeat.onrender.com',
    repoUrl: 'https://github.com/lurd-Henry/kwiqEat',
    screenshot: './project-shots/kwiqeat.png',
    challenge: 'Connect customers and restaurants through a clear ordering experience with separate management tools.',
    outcome: 'Customers can browse menus and track orders, while restaurant and admin dashboards manage platform activity.',
  },
  {
    id: 'mystock', name: 'MyStock', category: 'Restaurant inventory', year: '2026',
    description: 'Role-based restaurant inventory tracking for stock receipts, kitchen usage, and restocking.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Render'], color: 'purple',
    liveUrl: 'https://mystock-chi.vercel.app',
    repoUrl: 'https://github.com/lurd-Henry/mystock',
    screenshot: './project-shots/mystock.png',
    challenge: 'Give restaurant teams a reliable view of inventory across staff roles and different stock measures.',
    outcome: 'The workspace records stock movements and daily supplies, supports low-stock tracking, and integrates Shopify order deductions.',
  },
  {
    id: 'lagos-legend', name: 'Lagos Legends', category: 'Browser-based game', year: '2026',
    description: 'A mobile-first open-world life simulator inspired by Lagos, with vehicles, jobs, and a game economy.',
    stack: ['JavaScript', 'Three.js', 'Node.js', 'Express', 'PostgreSQL', 'Docker'], color: 'orange',
    liveUrl: 'https://lagos-legend.onrender.com',
    repoUrl: 'https://github.com/lurd-Henry/Lagos_Legend',
    screenshot: './project-shots/lagos-legend.png',
    challenge: 'Build an interactive city experience with approachable controls and persistent player systems.',
    outcome: 'The active project includes character customization, driving, jobs, inventory, and banking systems.',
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
