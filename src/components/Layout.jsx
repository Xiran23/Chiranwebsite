import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { LanguageContext } from '../context/LanguageContext'
import { translations, techRow } from '../data/siteData'
import { hasWhatsApp, whatsappUrl } from '../config'
import '../portfolio.css'

function navClass({ isActive }) {
  return `underline-link${isActive ? ' nav-link-active' : ''}`
}

export default function Layout() {
  const [lang, setLang] = useState('en')
  const [navOpen, setNavOpen] = useState(false)
  const t = translations[lang]
  const ctx = useMemo(() => ({ lang, setLang, t }), [lang, t])

  const contactPrefill = 'Hi Chiran, I saw your portfolio and wanted to reach out.'
  const contactHref = hasWhatsApp()
    ? whatsappUrl(contactPrefill)
    : 'mailto:thapachiran88@gmail.com?subject=Portfolio%20inquiry&body=Hi%20Chiran%2C%0A%0A'
  const contactIsWhatsApp = hasWhatsApp()

  useEffect(() => {
    if (!navOpen) return
    const onResize = () => {
      if (window.innerWidth >= 768) setNavOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [navOpen])

  const closeNav = () => setNavOpen(false)

  return (
    <LanguageContext.Provider value={ctx}>
      <div className="site-root">
        <header>
          <nav className="navbar bg-[#525CEB] text-white font-bold" aria-label="Main">
            <div className="nav-inner">
              <div className="flex items-center gap-2 min-w-0">
                <Link to="/" className="underline-link shrink-0" onClick={closeNav}>
                  <img src="/c-1.svg" alt="" className="h-9 w-9 rounded-full" width={36} height={36} />
                </Link>
                <Link to="/" className="underline-link truncate" onClick={closeNav}>
                  <span className="text-lg">CHIRAN</span>
                </Link>
              </div>

              <div className="nav-desktop">
                <ul>
                  <li>
                    <NavLink to="/" end className={navClass}>
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/about" className={navClass}>
                      About
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/skills" className={navClass}>
                      Skill
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/blog" className={navClass}>
                      Blog
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/projects" className={navClass}>
                      My work
                    </NavLink>
                  </li>
                  <li title="Download Resume">
                    <a href="/uploads/resume.png" className="underline-link" download>
                      <img className="h-7 w-7" src="/downloads.svg" alt="Download resume" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="hidden md:flex items-center shrink-0">
                <a
                  href={contactHref}
                  {...(contactIsWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="underline-link"
                >
                  Contact me
                </a>
              </div>

              <button
                type="button"
                className="nav-burger md:hidden"
                aria-expanded={navOpen}
                aria-controls="mobile-nav"
                aria-label={navOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setNavOpen((o) => !o)}
              >
                {navOpen ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M3 12h18M3 18h18" />
                  </svg>
                )}
              </button>
            </div>

            {navOpen ? (
              <div id="mobile-nav" className="nav-mobile-panel md:hidden">
                <ul>
                  <li>
                    <NavLink to="/" end className={navClass} onClick={closeNav}>
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/about" className={navClass} onClick={closeNav}>
                      About
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/skills" className={navClass} onClick={closeNav}>
                      Skill
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/blog" className={navClass} onClick={closeNav}>
                      Blog
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/projects" className={navClass} onClick={closeNav}>
                      My work
                    </NavLink>
                  </li>
                  <li>
                    <a href="/uploads/resume.png" className="underline-link" download onClick={closeNav}>
                      Download resume
                    </a>
                  </li>
                <li>
                  <a
                    href={contactHref}
                    {...(contactIsWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="underline-link"
                    onClick={closeNav}
                  >
                    {contactIsWhatsApp ? 'Contact me (WhatsApp)' : 'Contact me (Email)'}
                  </a>
                </li>
                </ul>
              </div>
            ) : null}
          </nav>
        </header>

        <main className="page-content">
          <Outlet />
        </main>

        <footer className="pop">
          <div className="wrapper">
            {techRow.map((src, i) => (
              <div key={src + i} className={`item item${i + 1}`}>
                <img src={src} alt="" />
              </div>
            ))}
          </div>
          <div className="footer-bar">
            <div className="footer-brand">
              <Link to="/" className="underline-link shrink-0">
                <img src="/c-1.svg" alt="" className="h-9 w-9 rounded-full" width={36} height={36} />
              </Link>
              <p className="footer-text">{t.footer}</p>
            </div>

            <div className="footer-contact w-full md:w-auto">
              <ul>
                <li className="hidden md:block">
                  <a href="#" className="underline-link" aria-label="Email">
                    <img src="/uploads/icons8-mail-48.png" alt="" className="h-8 w-8" width={32} height={32} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=thapachiran88@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-link text-sm md:text-base break-all max-w-[min(100%,20rem)] md:max-w-none"
                  >
                    thapachiran88@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="language-switcher">
              <button type="button" className="underline-link" onClick={() => setLang('en')}>
                English
              </button>
              <button type="button" className="underline-link" onClick={() => setLang('es')}>
                Español
              </button>
              <button type="button" className="underline-link" onClick={() => setLang('fr')}>
                Français
              </button>
              <button type="button" className="underline-link" onClick={() => setLang('ne')}>
                नेपाली
              </button>
            </div>
          </div>
        </footer>
      </div>
    </LanguageContext.Provider>
  )
}
