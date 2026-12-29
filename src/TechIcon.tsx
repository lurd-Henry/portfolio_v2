import React from 'react'

// Local vector marks keep the stack usable without a CDN.
const marks: Record<string, { color: string; shape: React.ReactNode }> = {
  'Three.js': { color: '#dedbee', shape: <g fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M16 2L2 27h28zM16 2l2 19L2 27m16-6 12 6M16 2l-6 19 8 0 3-11M10 21l-8 6"/></g> },
  'Tailwind CSS': { color: '#38bdf8', shape: <path fill="currentColor" d="M16 5q-7 0-9 8 3-4 7-2 2 1 4 4 3 4 8 3 5-1 6-8-3 4-7 2-2-1-4-4-2-3-5-3zM7 15q-6 0-7 8 3-4 7-2 2 1 4 4 3 4 8 3 5-1 7-8-3 4-7 2-2-1-4-4-3-3-8-3z"/> },
  Prisma: { color: '#a5b4fc', shape: <><path d="M18 2L4 24l7 6 18-6z" fill="none" stroke="currentColor" strokeWidth="2.5"/><path d="M18 2l-7 28 18-6z" fill="currentColor"/></> },
  React: { color: '#61dafb', shape: <g fill="none" stroke="currentColor" strokeWidth="1.6"><ellipse cx="16" cy="16" rx="14" ry="5.3"/><ellipse cx="16" cy="16" rx="14" ry="5.3" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="14" ry="5.3" transform="rotate(120 16 16)"/><circle cx="16" cy="16" r="2.5" fill="currentColor"/></g> },
  TypeScript: { color: '#3178c6', shape: <><rect x="2" y="2" width="28" height="28" rx="3" fill="currentColor"/><text x="5" y="24" fill="white" fontSize="15" fontWeight="bold">TS</text></> },
  JavaScript: { color: '#f7df1e', shape: <><rect x="2" y="2" width="28" height="28" rx="3" fill="currentColor"/><text x="6" y="24" fill="#242424" fontSize="15" fontWeight="bold">JS</text></> },
  HTML: { color: '#e75b2a', shape: <><path fill="currentColor" d="M3 2h26l-3 25-10 3-10-3z"/><path fill="#fff" d="M9 8h15l-1 4H13l1 3h8l-1 8-5 2-6-2-1-4h4l1 2 3 1 2-1 1-3H10z"/></> },
  CSS: { color: '#3699dc', shape: <><path fill="currentColor" d="M3 2h26l-3 25-10 3-10-3z"/><path fill="#fff" d="M9 8h15l-1 4-8 4h7l-1 7-5 2-6-2-1-4h4l1 2 3 1 2-1 1-3H10l1-3 8-4H9z"/></> },
  'Next.js': { color: '#e6e4f5', shape: <><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M10 23V9l15 17M21 9v10" fill="none" stroke="currentColor" strokeWidth="2.5"/></> },
  Vite: { color: '#a875ff', shape: <><path fill="currentColor" d="M2 5l14 25L30 5 17 8z"/><path fill="#ffdf60" d="M18 2l-8 15 6-2-2 12 10-17-7 2z"/></> },
  'Node.js': { color: '#79bd55', shape: <><path d="M16 2l12 7v14l-12 7-12-7V9z" fill="none" stroke="currentColor" strokeWidth="2.5"/><text x="7" y="21" fill="currentColor" fontSize="13" fontWeight="bold">JS</text></> },
  Express: { color: '#dedbee', shape: <text x="1" y="22" fill="currentColor" fontSize="18" fontWeight="300">ex</text> },
  PHP: { color: '#8993cf', shape: <><ellipse cx="16" cy="16" rx="15" ry="10" fill="currentColor"/><text x="4" y="20" fill="#171827" fontStyle="italic" fontWeight="bold" fontSize="12">php</text></> },
  'REST APIs': { color: '#bfa6ff', shape: <g fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 7L2 16l8 9m12-18 8 9-8 9m-4-21-5 24"/></g> },
  MySQL: { color: '#64a9d1', shape: <><path d="M2 22q7-14 19-12l-2-6 6 6 5 3-5 1q-5 2-9 8l-5 5 2-7-8 4z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="23" cy="12" r="1" fill="currentColor"/></> },
  PostgreSQL: { color: '#68a9d6', shape: <><path d="M8 6q8-6 16 0l3 8-4 9-5 1-2 6-5-2 1-8-5-4z" fill="currentColor"/><path d="M12 10q7-4 10 2l-2 9-3 5-1-9m-6-5 3 2" fill="none" stroke="#192b42" strokeWidth="1.8"/></> },
  MongoDB: { color: '#57bb73', shape: <><path d="M16 2q-15 16 0 26Q31 18 16 2z" fill="currentColor"/><path d="M16 9v22" stroke="#b9e0a3" strokeWidth="1.5"/></> },
  Firebase: { color: '#ffad32', shape: <><path d="M4 24L9 2l7 12 5-10 7 21-12 6z" fill="currentColor"/><path d="M4 24l17-20 7 21-12 6z" fill="#f47b20"/></> },
  AWS: { color: '#ffb14a', shape: <><text x="1" y="19" fill="currentColor" fontSize="14" fontWeight="bold">aws</text><path d="M3 23q13 8 25-1m-5 0 6-2-1 6" fill="none" stroke="currentColor" strokeWidth="2"/></> },
  Docker: { color: '#39a8ef', shape: <><path d="M2 16h24q3-4 5-2-1 5-6 6-4 10-15 8Q3 27 2 16z" fill="currentColor"/><g fill="currentColor">{[0,1,2,3,4,5].map((n) => <rect key={n} x={4+(n%3)*5} y={n<3?10:5} width="4" height="4" rx=".5"/>)}</g></> },
  Cloudinary: { color: '#679aff', shape: <path d="M8 25a7 7 0 0 1-1-14 10 10 0 0 1 19 3 6 6 0 0 1-1 12z" fill="currentColor"/> },
  'CI/CD': { color: '#bd9cff', shape: <path d="M16 9C7-3 1 10 3 17s8 8 13-1 11-12 14-3-5 16-14 3" fill="none" stroke="currentColor" strokeWidth="3"/> },
  Render: { color: '#62e4bc', shape: <><path d="M3 26L20 3l9 15-7 9-9-9-6 10z" fill="currentColor"/><path d="M13 18l8-11 8 11-7 9z" fill="#2d806c"/></> },
}

export function TechIcon({ name }: { name: string }) {
  const mark = marks[name]
  return <span className="tech-icon" role="img" tabIndex={0} aria-label={name} style={{ color: mark?.color || '#bfa6ff' }}>
    <svg viewBox="0 0 32 32" aria-hidden="true">{mark?.shape || <text x="3" y="22" fill="currentColor" fontSize="12">⌘</text>}</svg>
    <span className="tech-tooltip" aria-hidden="true">{name}</span>
  </span>
}
