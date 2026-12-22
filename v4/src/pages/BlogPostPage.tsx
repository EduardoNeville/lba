import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPublishedPost } from '../lib/api'
import { renderMarkdown } from '../lib/markdown'
import type { Post } from '../data/posts'
import { Icon } from '../components/ui'

export default function BlogPostPage() {
  const { slug = '' } = useParams()
  const [post, setPost] = useState<Post | null | undefined>(undefined)

  useEffect(() => {
    document.title = 'Journal · Legal Boutique Advisers'
    let active = true
    getPublishedPost(slug).then((result) => {
      if (!active) return
      setPost(result)
      if (result) {
        document.title = `${result.title} · Legal Boutique Advisers`
        const meta = document.querySelector('meta[name="description"]')
        meta?.setAttribute('content', result.excerpt)
      }
    })
    return () => {
      active = false
    }
  }, [slug])

  if (post === undefined) {
    return (
      <section className="blog-post-page s-paper">
        <div className="container blog-post__container">
          <p className="blog-status">Loading article...</p>
        </div>
      </section>
    )
  }

  if (post === null) {
    return (
      <section className="blog-post-page s-paper">
        <div className="container blog-post__container">
          <p className="page-eyebrow label">Journal</p>
          <h1 className="title page-title">Article not found.</h1>
          <p className="page-lede text">This note has moved or is not published yet.</p>
          <Link className="btn" to="/blog">
            <span className="btn__txt">Back to the journal</span>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <article className="blog-post-page s-paper">
      <div className="container blog-post__container">
        <p className="blog-post__back">
          <Link className="link group-underline" to="/blog">
            <span className="link__txt">Journal</span>
          </Link>
        </p>
        <header className="blog-post__head">
          <p className="page-eyebrow label">
            {post.topic} · {post.date} · {post.readingTime}
          </p>
          <h1 className="title page-title">{post.title}</h1>
          <p className="page-lede text">{post.excerpt}</p>
        </header>
        <figure className="photo blog-post__cover">
          <img src={post.cover} width="1280" height="800" alt={post.imageAlt || post.title} />
        </figure>
        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
        <footer className="blog-post__foot">
          <p className="label">{post.author}</p>
          <div className="actions">
            <Link className="btn" to="/contact">
              <span className="btn__txt">Ask about your own plans</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
            <Link className="link group-underline" to="/blog">
              <span className="link__txt">Back to the journal</span>
            </Link>
          </div>
        </footer>
      </div>
    </article>
  )
}
