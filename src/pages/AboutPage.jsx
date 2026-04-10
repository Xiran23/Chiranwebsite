import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <section className="inner-page" aria-labelledby="about-heading">
      <h1 id="about-heading" className="inner-page-title">
        About me
      </h1>
      <p className="inner-page-lead pop">
        I am <strong>Chiran Raj Thapa</strong>—a developer and creative who enjoys building useful
        products, learning new tools, and turning ideas into something people can use.
      </p>

      <div className="inner-page-section">
        <h2 className="inner-page-h2">Background</h2>
        <p className="inner-page-p pop">
          I work across <strong>programming</strong>, <strong>graphic design</strong>,{' '}
          <strong>3D</strong>, and <strong>video editing</strong>. Whether it is a web app, a brand
          visual, a render, or an edit, I care about clarity, craft, and iteration.
        </p>
        <p className="inner-page-p pop">
          I am always eager to learn new things and adapt to new challenges. In my free time I enjoy
          coding, personal projects, and recharging so I can stay focused and productive.
        </p>
      </div>

      <div className="inner-page-section">
        <h2 className="inner-page-h2">What I do</h2>
        <ul className="inner-page-list pop">
          <li>Front-end development with React and modern tooling</li>
          <li>UI/UX-minded layouts, typography, and visual design</li>
          <li>3D and motion-oriented assets where projects need them</li>
          <li>Video editing and storytelling for promos and social content</li>
        </ul>
      </div>

      <div className="inner-page-section">
        <h2 className="inner-page-h2">Let’s connect</h2>
        <p className="inner-page-p pop">
          Want to collaborate or say hello? Use <strong>Contact me</strong> in the navigation to
          open WhatsApp, or browse{' '}
          <Link to="/projects" className="inner-link">
            My work
          </Link>{' '}
          to see projects by category.
        </p>
      </div>
    </section>
  )
}
