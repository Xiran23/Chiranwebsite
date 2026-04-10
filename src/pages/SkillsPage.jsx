import { Link } from 'react-router-dom'
import { graphicDesignProjects } from '../data/siteData'

const technicalExpertise = [
  {
    icon: '</>',
    title: 'React / SPA',
    desc: 'Components, hooks, routing, and client-side state.',
  },
  {
    icon: '◆',
    title: 'UI / UX',
    desc: 'Tailwind CSS, responsive layouts, motion-friendly design.',
  },
  {
    icon: '◇',
    title: 'Backend APIs',
    desc: 'Django REST, Go services, PostgreSQL, Redis.',
  },
  {
    icon: '◎',
    title: 'Maps & data viz',
    desc: 'SVG, dashboards, charts, election & geo-style UIs.',
  },
  {
    icon: '⎘',
    title: 'APIs & integration',
    desc: 'REST, third-party APIs (e.g. TMDB), environment-based config.',
  },
  {
    icon: '⛨',
    title: 'Security-minded',
    desc: 'JWT, roles, rate limits where projects require them.',
  },
  {
    icon: '☁',
    title: 'Deploy',
    desc: 'Vercel, GitHub Pages, static and serverless-friendly builds.',
  },
  {
    icon: '⚡',
    title: 'Performance',
    desc: 'Lazy loading, caching awareness, lean bundles.',
  },
]

const skillGroups = [
  {
    title: 'Programming & web',
    items: ['JavaScript', 'React', 'HTML / CSS', 'Python', 'Django', 'Git'],
  },
  {
    title: 'Graphic & UI',
    items: ['Figma', 'Layout & typography', 'Brand visuals', 'Social assets'],
  },
  {
    title: '3D & motion',
    items: ['3D workflows', 'Lighting & composition', 'Renders for web & video'],
  },
  {
    title: 'Video',
    items: ['Editing & pacing', 'Color', 'Sound basics', 'Exports for web'],
  },
]

export default function SkillsPage() {
  return (
    <section className="inner-page" aria-labelledby="skills-heading">
      <h1 id="skills-heading" className="inner-page-title">
        Skills
      </h1>
      <p className="inner-page-lead pop">
        A snapshot of what I use most often. I pick tools based on the project—code, pixels, 3D, or
        timeline.
      </p>

      <h2 className="inner-page-h2">Technical expertise</h2>
      <p className="inner-page-p pop mb-4 max-w-2xl">
        Card-style overview—similar to a skill dashboard—with areas that match my programming work.
      </p>
      <div className="expertise-grid" role="list">
        {technicalExpertise.map((row) => (
          <div key={row.title} className="expertise-card pop" role="listitem">
            <span className="expertise-icon" aria-hidden>
              {row.icon}
            </span>
            <h3 className="expertise-title">{row.title}</h3>
            <p className="expertise-desc">{row.desc}</p>
          </div>
        ))}
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skills-card pop">
            <h2 className="skills-card-title">{group.title}</h2>
            <ul className="skills-card-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="inner-page-section graphic-design-section" aria-labelledby="graphic-gallery-heading">
        <h2 id="graphic-gallery-heading" className="inner-page-h2">
          Graphic design gallery
        </h2>
        <p className="inner-page-p pop">
          Work from my <code className="text-sm bg-[#f0f0f5] px-1 rounded">public/graphic desing</code>{' '}
          folder. Also listed under{' '}
          <Link to="/projects" className="inner-link">
            My work → Graphic design
          </Link>
          .
        </p>
        <div className="graphic-gallery-grid">
          {graphicDesignProjects.map((p) => (
            <a
              key={p.id}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="graphic-gallery-item"
              title={p.title}
            >
              <img src={p.image} alt={p.title} loading="lazy" />
              <span className="graphic-gallery-caption">{p.title}</span>
            </a>
          ))}
        </div>
      </section>
    </section>
  )
}
