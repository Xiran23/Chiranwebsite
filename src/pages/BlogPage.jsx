import { blogPosts } from '../data/siteData'

export default function BlogPage() {
  return (
    <section className="inner-page" aria-labelledby="blog-heading">
      <h1 id="blog-heading" className="inner-page-title">
        Blog
      </h1>
      <p className="inner-page-lead pop">
        Short notes on building, designing, and learning. More posts coming as I document projects.
      </p>

      <ul className="blog-list">
        {blogPosts.map((post) => (
          <li key={post.id} className="blog-card pop">
            <p className="blog-card-date">{post.date}</p>
            <h2 className="blog-card-title">{post.title}</h2>
            <p className="blog-card-excerpt">{post.excerpt}</p>
            <span className="blog-card-soon">Full article — add your CMS or markdown later</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
