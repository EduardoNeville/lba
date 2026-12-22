import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../../data/posts'

const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'
const LATEST = posts.slice(0, 3)

export default function KobuJournal() {
  return (
    <section className="kh-band kh-journal" id="journal">
      <div className="kh-container kh-journal__inner">
        <header className="kh-journal__head">
          <p className="kh-eyebrow kh-journal__eyebrow">The Journal</p>
          <p className="kh-journal__desc">
            Notes, guides and conversations on buying, owning and living in Spain.
          </p>
        </header>

        <div className="kh-journal__grid">
          {LATEST.map((post, postIndex) => (
            <Link
              className={`kh-post kh-post--${postIndex + 1}`}
              key={post.slug}
              to={`/blog/${post.slug}`}
            >
              <div className="kh-photo kh-post__photo" data-reveal="photo">
                <img
                  src={post.cover}
                  width="640"
                  height="427"
                  alt={post.imageAlt}
                 
                 
                  data-parallax="1"
                />
              </div>
              <div
                className="kh-post__body"
                data-reveal="rise"
                style={{ '--i': postIndex } as CSSProperties}
              >
                <p className="kh-mono kh-post__topic">{post.topic}</p>
                <h3 className="kh-post__title">{post.title}</h3>
                <p className="kh-post__excerpt">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="kh-journal__foot" data-reveal="rise">
          <Link className="kh-biglink" to="/blog">
            View the Journal
            <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={ARROW_PATH} fill="currentColor" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
