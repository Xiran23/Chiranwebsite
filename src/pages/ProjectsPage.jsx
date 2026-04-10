import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { defaultPortfolioProjects, graphicDesignProjects, PROJECT_CATEGORIES } from '../data/siteData'
import { loadUserProjects, saveUserProjects } from '../hooks/useUserProjects'

const emptyForm = {
  title: '',
  category: 'programming',
  description: '',
  href: '',
  image: '',
}

const VALID_CATEGORY_IDS = new Set(PROJECT_CATEGORIES.map((c) => c.id))

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [userProjects, setUserProjects] = useState(() => loadUserProjects())
  const [form, setForm] = useState(emptyForm)
  const [fileHint, setFileHint] = useState('')
  const [fileInputKey, setFileInputKey] = useState(0)

  const filter = useMemo(() => {
    const c = searchParams.get('category')
    if (c && VALID_CATEGORY_IDS.has(c)) return c
    return 'all'
  }, [searchParams])

  function setWorkFilter(next) {
    if (next === 'all') setSearchParams({}, { replace: true })
    else setSearchParams({ category: next }, { replace: true })
  }

  const allProjects = useMemo(
    () => [...defaultPortfolioProjects, ...graphicDesignProjects, ...userProjects],
    [userProjects],
  )

  const filtered = useMemo(() => {
    if (filter === 'all') return allProjects
    return allProjects.filter((p) => p.category === filter)
  }, [allProjects, filter])

  function onPickImage(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setFileHint('Choose an image file (PNG, JPG, WebP).')
      return
    }
    if (file.size > 1.2 * 1024 * 1024) {
      setFileHint('Max size 1.2MB when saving in the browser. Use an image URL instead for large files.')
      return
    }
    setFileHint('')
    const reader = new FileReader()
    reader.onload = () => {
      setForm((f) => ({ ...f, image: String(reader.result) }))
    }
    reader.readAsDataURL(file)
  }

  function onSubmit(e) {
    e.preventDefault()
    const title = form.title.trim()
    let href = form.href.trim()
    if (!title || !href) return
    if (!/^https?:\/\//i.test(href)) href = `https://${href}`

    const image = form.image.trim() || '/projects/task.png'

    const entry = {
      id: crypto.randomUUID(),
      title,
      category: form.category,
      description: form.description.trim() || 'Project added from My work.',
      href,
      image,
    }

    const next = [...userProjects, entry]
    saveUserProjects(next)
    setUserProjects(next)
    setForm({ ...emptyForm, category: form.category })
    setFileInputKey((k) => k + 1)
    setFileHint('')
  }

  function removeUser(id) {
    const next = userProjects.filter((p) => p.id !== id)
    saveUserProjects(next)
    setUserProjects(next)
  }

  function labelForCategory(id) {
    return PROJECT_CATEGORIES.find((c) => c.id === id)?.label ?? id
  }

  function ctaLabel(p) {
    if (p.ctaLabel) return p.ctaLabel
    if (/github\.com/i.test(p.href)) return 'View on GitHub'
    return 'Open link'
  }

  return (
    <div className="projects-page">
      <section className="inner-page" aria-labelledby="work-heading">
        <h1 id="work-heading" className="inner-page-title">
          My work
        </h1>
        <p className="inner-page-lead pop">
          Browse by category: programming, graphic design, 3D design, and video editing. Projects you
          add here are saved in this browser (localStorage).
        </p>

        <div className="filter-tabs pop" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            className={`filter-tab${filter === 'all' ? ' filter-tab-active' : ''}`}
            onClick={() => setWorkFilter('all')}
          >
            All
          </button>
          {PROJECT_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filter-tab${filter === c.id ? ' filter-tab-active' : ''}`}
              onClick={() => setWorkFilter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="projects-container projects-page-grid">
          {filtered.map((p) => {
            const isUser = userProjects.some((u) => u.id === p.id)
            return (
              <article key={p.id} className="project">
                <a href={p.href} target="_blank" rel="noreferrer" className="project-link">
                  <img src={p.image} alt="" className="project-image" loading="lazy" />
                  <div className="project-details">
                    <p className="project-category-tag">{labelForCategory(p.category)}</p>
                    <h3>{p.title}</h3>
                    {p.subtitle ? <p className="project-subtitle pop">{p.subtitle}</p> : null}
                    <p className="project-desc">{p.description}</p>
                    {Array.isArray(p.bullets) && p.bullets.length > 0 ? (
                      <ul className="project-bullets pop">
                        {p.bullets.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </a>
                <div className="project-actions">
                  <a href={p.href} target="_blank" rel="noreferrer" className="abutton">
                    {ctaLabel(p)}
                  </a>
                  {isUser ? (
                    <button type="button" className="project-remove pop" onClick={() => removeUser(p.id)}>
                      Remove
                    </button>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="inner-page-p pop text-center mt-8">No projects in this category yet.</p>
        ) : null}
      </section>

      <section className="inner-page upload-section" aria-labelledby="upload-heading">
        <h2 id="upload-heading" className="inner-page-h2">
          Add a project
        </h2>
        <p className="inner-page-p pop mb-6">
          Upload a thumbnail from your device (small images work best) or paste an image URL. Title and
          link are required.
        </p>

        <form className="upload-form pop" onSubmit={onSubmit}>
          <label className="upload-label">
            Title
            <input
              className="upload-input"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
              placeholder="e.g. Brand redesign"
            />
          </label>

          <label className="upload-label">
            Category
            <select
              className="upload-input"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {PROJECT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <label className="upload-label upload-label-full">
            Description
            <textarea
              className="upload-input upload-textarea"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              placeholder="Short summary"
            />
          </label>

          <label className="upload-label upload-label-full">
            Project link
            <input
              className="upload-input"
              type="text"
              inputMode="url"
              autoComplete="url"
              value={form.href}
              onChange={(e) => setForm((f) => ({ ...f, href: e.target.value }))}
              required
              placeholder="https://… or yoursite.com"
            />
          </label>

          <label className="upload-label upload-label-full">
            Image URL (optional if you upload a file below)
            <input
              className="upload-input"
              type="url"
              value={form.image.startsWith('data:') ? '' : form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
              placeholder="https://…"
            />
          </label>

          <div className="upload-label upload-label-full">
            <span className="upload-label-text">Image from device (optional, max ~1.2MB)</span>
            <input
              key={fileInputKey}
              className="upload-file"
              type="file"
              accept="image/*"
              onChange={onPickImage}
            />
            {fileHint ? <p className="upload-hint">{fileHint}</p> : null}
          </div>

          <div className="upload-actions">
            <button type="submit" className="upload-submit">
              Save project
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
