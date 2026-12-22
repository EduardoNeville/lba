import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedPosts } from '../lib/api'
import type { Post } from '../data/posts'
import { Icon } from '../components/ui'

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    document.title = 'Journal · Legal Boutique Advisers'
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute(
      'content',
      'Notes on property, law and life in Spain from the Legal Boutique Advisers team in Marbella.'
    )
    let active = true
    getPublishedPosts()
      .then((list) => {
        if (active) setPosts(list)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <section className="blog-page blog-hero s-paper">
        <div className="container">
          <header className="page-head" data-reveal="rise">
            <p className="page-eyebrow label">Journal</p>
            <h1 className="title page-title">
              <span className="l">
                <span>Notes on property</span>
              </span>
              <span className="l">
                <span className="dim">and law in Spain.</span>
              </span>
            </h1>
            <p className="page-lede text">
              Articles for international buyers, owners and families: practical notes on property,
              contracts, tax and life in Spain.
            </p>
          </header>
        </div>
      </section>

      <section className="blog-page blog-listing s-paper">
        <div className="container">
          {failed && <p className="blog-status">The journal could not be loaded. Please try again.</p>}
          {posts === null && !failed && <p className="blog-status">Loading journal...</p>}
          {posts && posts.length > 0 && (
            <div className="blog-grid">
              {posts.map((post, index) => (
                <article className="blog-card" data-reveal="photo" key={post.slug}>
                  <Link className="photo blog-card__media" to={`/blog/${post.slug}`}>
                    <img
                      src={post.cover}
                      width="640"
                      height="427"
                      alt={post.imageAlt || post.title}
                      loading="eager"
                     
                      data-parallax="1"
                    />
                  </Link>
                  <div className="blog-card__body">
                    <p className="label blog-card__meta">
                      {post.topic} · {post.date}
                    </p>
                    <h2 className="blog-card__title">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                    <div className="blog-card__foot">
                      <span className="blog-card__read">{post.readingTime}</span>
                      <Link className="link group-underline" to={`/blog/${post.slug}`}>
                        <span className="link__txt">Read article</span>
                        <span className="blog-card__arrow" aria-hidden="true">
                          <Icon name="i-arrow" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          {posts && posts.length === 0 && !failed && (
            <p className="blog-status">New notes will appear here soon.</p>
          )}

          <div className="page-cta glass">
            <div>
              <p className="label">A question about your own plans?</p>
              <h2>Speak with an adviser before you decide.</h2>
            </div>
            <Link className="btn" to="/contact">
              <span className="btn__txt">Make a private enquiry</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
