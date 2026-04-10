import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import TxtRotate from '../components/TxtRotate'
import {
  TYPEWRITER_WORDS,
  ROTATE_ADJECTIVES,
  circleLinks,
  defaultPortfolioProjects,
  graphicDesignProjects,
} from '../data/siteData'

export default function HomePage() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [twIndex, setTwIndex] = useState(0)
  const [nameHover, setNameHover] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setTwIndex((i) => (i + 1) % TYPEWRITER_WORDS.length)
    }, 1400)
    return () => window.clearInterval(id)
  }, [])

  const programmingProjects = defaultPortfolioProjects
  const designPreview = graphicDesignProjects.slice(0, 8)

  return (
    <>
      <section className="hero" aria-label="Introduction">
        <div className="hero-row">
          <div className="hero-copy">
            <span className="text-[#797676] text-sm sm:text-base">start/&gt;</span>
            <p className="hero-headline font-bold text-[#797676]">
              <span className="greeting">{t.greeting}</span>, I am{' '}
              <span className="text-[#525CEB]">
                <a
                  id="get"
                  href="#"
                  className={nameHover ? 'hover' : ''}
                  onMouseEnter={() => setNameHover(true)}
                  onMouseLeave={() => setNameHover(false)}
                >
                  Chiran Raj Thapa
                </a>
              </span>
            </p>
            <p className="hero-subline font-bold">
              <span className="text-[#797676]">a</span>{' '}
              <span id="typewriter" className="text-[#525CEB] sec-text underline-linked">
                {TYPEWRITER_WORDS[twIndex]}
              </span>
            </p>
            <p id="autowrite" className="intro-block text-[#797676] font-bold pop">
              <span className="intro">{t.intro}</span>{' '}
              <span className="txt-rotate text-[#525CEB]" data-period="2000">
                <TxtRotate words={ROTATE_ADJECTIVES} period={2000} />
              </span>{' '}
              <span className="job">{t.job}</span>
              <br /> <span className="enjoy">{t.enjoy}</span>
              {t.next ? (
                <>
                  <br /> <span className="next">{t.next}</span>
                </>
              ) : null}
            </p>

            <div className="hero-actions mt-8">
              <button type="button" className="pop glow-on-hover" onClick={() => navigate('/projects')}>
                View my work
              </button>
              <div className="hero-social">
                <a className="below-icon" target="_blank" rel="noopener noreferrer" href="#">
                  <img src="/uploads/discord.png" alt="Discord" />
                </a>
                <a
                  className="below-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/xiran23"
                >
                  <img src="/uploads/git.png" alt="GitHub" />
                </a>
                <a
                  className="below-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/chiran-raj-thapa-29b185212/"
                >
                  <img src="/uploads/linkdin.png" alt="LinkedIn" />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="circle-container-wrap">
              <div className="circle-container">
                <div className="circle">
                  {circleLinks.map((link, idx) => (
                    <div key={idx} className="item" style={{ '--i': idx }}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        <img src={link.img} alt="" />
                      </a>
                    </div>
                  ))}
                </div>
                <div className="center-image w-[min(300px,85vw)] h-[min(300px,85vw)] max-w-[300px] max-h-[300px]">
                  <img
                    src="/uploads/profile.webp"
                    alt="Profile"
                    className="h-full w-full object-cover"
                    width={300}
                    height={300}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio" id="portfolio" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Programming projects</h2>
        <p className="text-[#666] pop mb-8 max-w-xl mx-auto text-sm md:text-base">
          All code and app work in one place. For design galleries and other categories, scroll down or
          open{' '}
          <Link to="/projects" className="text-[#525CEB] font-semibold underline">
            My work
          </Link>
          .
        </p>
        <div className="projects-container">
          {programmingProjects.map((p) => (
            <article key={p.id} className="project">
              <a href={p.href} target="_blank" rel="noreferrer" className="project-link">
                <img src={p.image} alt="" className="project-image" loading="lazy" />
                <div className="project-details">
                  <h3>{p.title}</h3>
                  {p.subtitle ? <p className="project-subtitle pop">{p.subtitle}</p> : null}
                  <p className="project-desc">{p.description}</p>
                </div>
              </a>
              <a href={p.href} target="_blank" rel="noreferrer" className="abutton">
                {/github\.com/i.test(p.href) ? 'View on GitHub' : 'Open project'}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        className="portfolio home-design-preview"
        aria-labelledby="design-preview-heading"
      >
        <h2 id="design-preview-heading">Graphic design</h2>
        <p className="text-[#666] pop mb-6 max-w-xl mx-auto text-sm md:text-base">
          A sample of static and poster-style work.{' '}
          <Link
            to="/projects?category=graphic-design"
            className="text-[#525CEB] font-semibold underline"
          >
            View the full graphic design gallery
          </Link>{' '}
          ({graphicDesignProjects.length} pieces).
        </p>
        <div className="graphic-gallery-grid home-design-grid">
          {designPreview.map((p) => (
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
    </>
  )
}
