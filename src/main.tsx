import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { profile, projects, technologyGroups, liveLink, type Project } from './data'
import { TechIcon } from './TechIcon'
import './styles.css'
import './theme.css'

type IconName = 'arrow' | 'external' | 'window' | 'code' | 'menu' | 'close' | 'mail' | 'pin' | 'back' | 'layers' | 'check'
const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  external: <><path d="M13 5h6v6M19 5l-9 9"/><path d="M19 14v5H5V5h5"/></>,
  window: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M6 7h.1M9 7h.1"/></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  back: <><path d="M19 12H5m6-6-6 6 6 6"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
}
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
function Brand() {
  return <a className="brand" href="#/" aria-label={`${profile.name} home`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span className="brand-mark">hb.</span><span>{profile.name}</span></a>
}
function Header() {
  const [open, setOpen] = useState(false)
  function go(section: string) {
    setOpen(false)
    if (location.hash.startsWith('#/projects/') || location.hash.startsWith('#/live/')) {
      location.hash = '/'
      setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' }), 60)
    } else document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
  }
  return <header className="site-header"><div className="header-inner"><Brand/>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
      {['Work', 'About', 'Contact'].map(item => <button key={item} onClick={() => go(item === 'Work' ? 'projects' : item.toLowerCase())}>{item}</button>)}
    </nav>
    <button className="header-contact" onClick={() => go('contact')}>Get in touch <Icon name="external" size={16}/></button>
  </div></header>
}
function CodeArt() {
  return <div className="code-art" aria-hidden="true">
    <span className="art-caption">01 / BUILD MODE</span><span className="art-glyph">&lt;/&gt;</span>
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
    <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
    <div className="code-window">
      <div className="window-bar"><span className="dots"><i/><i/><i/></span><span>developer.ts</span><span className="window-grid">▦</span></div>
      <div className="code-body">
        <div><em>01</em><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {'{'}</div>
        <div><em>02</em>&nbsp; <span className="syntax-blue">name</span>: <span className="syntax-green">'{profile.firstName}'</span>,</div>
        <div><em>03</em>&nbsp; <span className="syntax-blue">role</span>: <span className="syntax-green">'Full Stack'</span>,</div>
        <div><em>04</em>&nbsp; <span className="syntax-blue">passion</span>: <span className="syntax-green">'Building'</span>,</div>
        <div><em>05</em>&nbsp; <span className="syntax-blue">curiosity</span>: <span className="syntax-purple">true</span></div>
        <div><em>06</em>{'}'};</div>
      </div>
    </div>
    <span className="art-footer">FIG. 01 &nbsp;/&nbsp; THE STACK IN MOTION</span>
  </div>
}
function Hero() {
  return <section className="hero" id="home">
    <div className="hero-main"><div className="hero-copy">
      <div className="availability"><span className="status-dot"/>{profile.availability}</div>
      <div className="eyebrow">HEY, I’M {profile.name.toUpperCase()}</div>
      <h1>Full-stack<br/><span>developer.</span></h1>
      <p>{profile.bio}</p>
      <div className="hero-actions"><a className="primary-button" href="#projects" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>View projects ↓</a>
        <a className="hero-link" href={`mailto:${profile.email}`}>Get in touch <Icon name="external" size={15}/></a></div>
    </div><CodeArt/></div>
    <div className="hero-stats">
      <div><strong>{profile.years}+</strong><span>Years of experience</span></div>
      <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Featured projects</span></div>
      <div><strong>{technologyGroups.length.toString().padStart(2, '0')}</strong><span>Areas of focus</span></div>
    </div>
  </section>
}
function Stack() {
  return <section id="about" className="stack-section"><div><div className="section-kicker">02 / ABOUT & STACK</div><h2>A little about me</h2><p>{profile.about}</p></div>
    <div className="tech-groups" id="stack">{technologyGroups.map(group => <div className="tech-group" key={group.name}>
      <div className="group-label">{group.name}</div><div className="tech-list">{group.items.map(name => <TechIcon key={name} name={name}/>)}</div>
    </div>)}</div>
  </section>
}

// The same miniature application views are used in cards and in the live demos.
function AppScreen({ project, interactive = false }: { project: Project; interactive?: boolean }) {
  const [range, setRange] = useState('Month')
  const [tasks, setTasks] = useState([0, 1, 2])
  const [filter, setFilter] = useState('All')
  const [bag, setBag] = useState(0)
  if (project.id === 'finflow') return <div className="app-screen finance">
    <div className="mini-top"><b><span className="mini-logo">◈</span> FinFlow</b><span>◉</span></div>
    <div className="finance-body"><div className="mini-sidebar"><b>◈</b><span>▦</span><span>▤</span><span>◷</span></div>
      <div className="finance-content"><div className="mini-title"><div><small>OVERVIEW</small><h3>Dashboard</h3></div>
        {interactive ? <select value={range} onChange={e => setRange(e.target.value)}><option>Month</option><option>Week</option><option>Year</option></select> : <span className="mini-pill">This month ▾</span>}</div>
        <div className="finance-panels"><div className="balance"><small>Total balance</small><strong>{range === 'Week' ? '$4,280.00' : range === 'Year' ? '$68,450.00' : '$12,840.50'}</strong><span>↗ 12.8%</span></div><div className="spend"><small>Spending</small><div className="donut"/></div></div>
        <div className="chart"><small>Cash flow</small><svg viewBox="0 0 300 65" preserveAspectRatio="none"><path d="M0 54L30 44 55 49 80 30 105 36 132 20 160 29 185 12 210 22 240 9 265 16 300 3V65H0Z" fill="#ded8ff"/><path d="M0 54L30 44 55 49 80 30 105 36 132 20 160 29 185 12 210 22 240 9 265 16 300 3" fill="none" stroke="#7354e9" strokeWidth="3"/></svg></div>
      </div>
    </div>
  </div>
  if (project.id === 'studioform') return <div className="app-screen studio">
    <div className="mini-top"><b><span className="mini-logo">✳</span> StudioForm</b><span>◉</span></div>
    <div className="studio-body"><small>WORKSPACE / PROJECTS</small><div className="mini-title"><h3>Creative board</h3><span className="mini-pill">•••</span></div>
      <div className="board">{['To do', 'In progress', 'Done'].map((col, i) => <div className="board-col" key={col}><b><i className={`board-dot dot-${i}`}/>{col}</b>
        {tasks.map((stage, index) => stage === i && <div className="task" key={index}><span className={`task-art art-${index}`}/><strong>{['Brand direction', 'Website concepts', 'Launch assets'][index]}</strong>
          {interactive && <button onClick={() => setTasks(old => old.map((s, n) => n === index ? (s + 1) % 3 : s))}>Move →</button>}</div>)}
      </div>)}</div>
    </div>
  </div>
  const items = [{ name: 'Ceramic vessel', type: 'Home', art: 0 }, { name: 'Canvas carryall', type: 'Everyday', art: 1 }, { name: 'Oak desk light', type: 'Home', art: 2 }]
  return <div className="app-screen market"><div className="mini-top"><b><span className="mini-logo">△</span> Atlas Market</b><span>Bag {interactive ? bag : '◡'}</span></div>
    <div className="market-body"><small>CURATED COLLECTION</small><h3>Objects for living.</h3>
      {interactive && <div className="filters">{['All', 'Home', 'Everyday'].map(f => <button className={filter === f ? 'selected' : ''} key={f} onClick={() => setFilter(f)}>{f}</button>)}</div>}
      <div className="market-grid">{items.filter(i => filter === 'All' || i.type === filter).map(i => <div key={i.name}><div className={`product-art product-${i.art}`}><i/></div><b>{i.name}</b>{interactive && <button onClick={() => setBag(b => b + 1)}>Add to bag</button>}</div>)}</div>
    </div>
  </div>
}
function ProjectCard({ project, onPreview }: { project: Project; onPreview: (p: Project) => void }) {
  return <article className="project-card">
    <a className={`project-image ${project.color}`} href={liveLink(project)} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live site in a new tab`}>
      {project.screenshot ? <img className="project-screenshot" src={project.screenshot} alt={`${project.name} screenshot`}/> : <div className="shot-window"><AppScreen project={project}/></div>}<span className="image-external"><Icon name="external" size={15}/></span>
    </a>
    <div className="card-content"><div className="card-category">{project.category} <span>·</span> {project.year}</div>
      <h3>{project.name}</h3><p>{project.description}</p>
      <div className="tags icon-tags">{project.stack.map(s => <TechIcon key={s} name={s}/>)}</div>
      <div className="card-actions"><button onClick={() => onPreview(project)}><Icon name="window" size={16}/> Quick preview</button>
        <a href={`#/projects/${project.id}`}>Case study <Icon name="arrow" size={16}/></a></div>
    </div>
  </article>
}
function Preview({ project, close }: { project: Project; close: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', key); previous?.focus() }
  }, [close])
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) close() }}>
    <div className="preview-modal" role="dialog" aria-modal="true" aria-label={`${project.name} preview`}>
      <div className="preview-bar"><div><Icon name="window"/><b>{project.name}</b><span>Project preview</span></div>
        <div><a href={liveLink(project)} target="_blank" rel="noreferrer" aria-label="Open demo in new tab"><Icon name="external"/></a>
          <button ref={closeRef} onClick={close} aria-label="Close preview"><Icon name="close"/></button></div></div>
      <div className="browser-address"><span className="dots"><i/><i/><i/></span><span className="address-text">{project.liveUrl || `portfolio / live / ${project.id}`}</span></div>
      <iframe ref={frameRef} className="preview-frame" title={`${project.name} interactive demo`} src={liveLink(project)}
        onLoad={() => {
          try {
            frameRef.current?.contentWindow?.addEventListener('keydown', e => {
              if (e.key === 'Escape') close()
            })
          } catch { /* External previews may be cross-origin. */ }
        }}/>
      <div className="preview-foot">{project.category} · If the site cannot be embedded, use the open-in-new-tab button.</div>
    </div>
  </div>
}
function Contact() {
  return <section id="contact" className="contact-section"><div><div className="section-kicker"><Icon name="mail" size={15}/> CONTACT</div>
    <h2>Let’s build something<span>.</span></h2><p>Have a project in mind? Tell me what you’re working on.</p><a className="phone-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></div>
    <a className="primary-button" href={`mailto:${profile.email}`}>{profile.email} <Icon name="external" size={17}/></a>
  </section>
}
function Home() {
  const [preview, setPreview] = useState<Project | null>(null)
  const close = React.useCallback(() => setPreview(null), [])
  return <><Header/><main className="page-wrap"><Hero/>
    <section id="projects" className="projects-section"><div className="section-heading"><div><div className="section-kicker">01 / SELECTED WORK</div><h2>Projects in practice</h2></div><span className="project-count">Selected projects and the stacks behind them.</span></div>
      <div className="project-grid">{projects.map(p => <ProjectCard key={p.id} project={p} onPreview={setPreview}/>)}</div>
    </section><Stack/><Contact/>
  </main><Footer/>{preview && <Preview project={preview} close={close}/>}</>
}
function Footer() {
  return <footer className="footer"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#/">Back to home <Icon name="arrow" size={15}/></a></footer>
}
function Detail({ project }: { project: Project }) {
  const [preview, setPreview] = useState(false)
  const close = React.useCallback(() => setPreview(false), [])
  return <><Header/><main className="page-wrap detail-page"><a className="back-link" href="#/"><Icon name="back"/> All projects</a>
    <div className="section-kicker">{project.category} · {project.year}</div><h1>{project.name}<span>.</span></h1><p className="detail-intro">{project.description}</p>
    <div className="tags icon-tags">{project.stack.map(s => <TechIcon key={s} name={s}/>)}</div>
    <div className="detail-actions"><button className="dark-button" onClick={() => setPreview(true)}><Icon name="window"/> Quick preview</button><a className="outline-button" href={liveLink(project)} target="_blank" rel="noreferrer">Open live site <Icon name="external"/></a>
      {project.repoUrl && <a className="outline-button" href={project.repoUrl} target="_blank" rel="noreferrer">GitHub repository <Icon name="external"/></a>}</div>
    <div className={`detail-visual ${project.color}`}>
      {project.screenshot ? <img className="detail-screenshot" src={project.screenshot} alt={`${project.name} screenshot`}/> : <AppScreen project={project}/>}
    </div>
    <div className="case-copy"><div><h2>The challenge</h2><p>{project.challenge}</p></div><div><h2>The result</h2><p>{project.outcome}</p></div></div>
    <Contact/>
  </main><Footer/>{preview && <Preview project={project} close={close}/>}</>
}
function App() {
  const [route, setRoute] = useState(location.hash || '#/')
  useEffect(() => {
    const update = () => { setRoute(location.hash || '#/'); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  const match = route.match(/^#\/(projects|live)\/([^/]+)$/)
  if (match) {
    const project = projects.find(p => p.id === match[2])
    if (project) return match[1] === 'live'
      ? <main className={`live-page ${project.color}`}><div className="live-container"><AppScreen project={project} interactive/></div><a href={`#/projects/${project.id}`}>Project case study <Icon name="arrow"/></a></main>
      : <Detail key={project.id} project={project}/>
  }
  return <Home/>
}
createRoot(document.getElementById('root')!).render(<App/>)
