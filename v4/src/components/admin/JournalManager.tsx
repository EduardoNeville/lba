import { useEffect, useState, type FormEvent } from 'react'
import {
  adminCreatePost,
  adminUpdatePost,
  adminDeletePost,
  adminUploadImage,
  getPublishedPosts,
} from '../../lib/api'
import { renderMarkdown } from '../../lib/markdown'
import { slugify } from '../../lib/format'
import type { Post } from '../../data/posts'
import { AdminField, AdminNotice, AdminPanel } from './ui'
import ImageManager from './ImageManager'

const EMPTY = {
  slug: '',
  title: '',
  excerpt: '',
  topic: 'Buying',
  body: '',
  status: 'published' as 'draft' | 'published',
  cover: '',
}

export default function JournalManager() {
  const [form, setForm] = useState(EMPTY)
  const [posts, setPosts] = useState<Post[]>([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [preview, setPreview] = useState(false)

  const refresh = () => {
    getPublishedPosts().then(setPosts).catch(() => undefined)
  }

  useEffect(() => {
    refresh()
  }, [])

  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  const upload = async (file: File) => {
    try {
      const result = await adminUploadImage(file)
      if (result.url) update('cover', result.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    }
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setMessage('')
    setError('')
    if (!form.title.trim()) {
      setError('A title is required.')
      return
    }
    setBusy(true)
    try {
      const payload = {
        slug: form.slug || slugify(form.title),
        title: form.title.trim(),
        excerpt: form.excerpt.trim(),
        topic: form.topic,
        body: form.body,
        status: form.status,
        cover: form.cover || undefined,
      }
      const existing = posts.some((post) => post.slug === payload.slug)
      if (existing) await adminUpdatePost(payload.slug, payload)
      else await adminCreatePost(payload)
      setMessage('Post saved.')
      refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the post.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (slug: string) => {
    setError('')
    try {
      await adminDeletePost(slug)
      setMessage('Post deleted.')
      refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the post.')
    }
  }

  return (
    <AdminPanel title="Journal">
      <form className="admin-form" onSubmit={save}>
        <div className="admin-form__grid">
          <AdminField label="Title">
            <input
              className="admin-input"
              value={form.title}
              onChange={(event) => update('title', event.target.value)}
              required
            />
          </AdminField>
          <AdminField label="Slug">
            <input
              className="admin-input"
              value={form.slug}
              onChange={(event) => update('slug', event.target.value)}
              placeholder={form.title ? slugify(form.title) : 'post-slug'}
            />
          </AdminField>
          <AdminField label="Topic">
            <select className="admin-select" value={form.topic} onChange={(event) => update('topic', event.target.value)}>
              {['Buying', 'Selling', 'Tax', 'News', 'Journal'].map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Status">
            <select
              className="admin-select"
              value={form.status}
              onChange={(event) => update('status', event.target.value)}
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </AdminField>
        </div>
        <AdminField label="Excerpt">
          <textarea
            className="admin-textarea"
            rows={2}
            value={form.excerpt}
            onChange={(event) => update('excerpt', event.target.value)}
          />
        </AdminField>
        <AdminField label="Cover image">
          <input
            className="admin-input"
            value={form.cover}
            onChange={(event) => update('cover', event.target.value)}
            placeholder="Upload an image or paste a URL"
          />
        </AdminField>
        <div className="admin-upload-row">
          <label className="admin-btn admin-btn--outline admin-btn--sm">
            Upload cover
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void upload(file)
              }}
            />
          </label>
          {form.cover && <img className="admin-upload-thumb" src={form.cover} alt="" />}
        </div>
        <AdminField label="Body (Markdown)">
          <textarea
            className="admin-textarea admin-textarea--code"
            rows={10}
            value={form.body}
            onChange={(event) => update('body', event.target.value)}
          />
        </AdminField>
        <div className="admin-row">
          <label className="admin-checkbox">
            <input type="checkbox" checked={preview} onChange={(event) => setPreview(event.target.checked)} />
            <span>Preview</span>
          </label>
          <div className="admin-form__actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={busy}>
              {busy ? 'Saving...' : 'Save post'}
            </button>
          </div>
        </div>
        {preview && (
          <div className="admin-preview admin-prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(form.body) }} />
        )}
        {message && <AdminNotice tone="success">{message}</AdminNotice>}
        {error && <AdminNotice tone="error">{error}</AdminNotice>}
      </form>

      <ul className="admin-list">
        {posts.map((post) => (
          <li key={post.slug} className="admin-list__row">
            <div>
              <strong>{post.title}</strong>
              <span className="admin-meta">{post.slug}</span>
            </div>
            <div className="admin-list__actions">
              <button
                className="admin-textbtn"
                type="button"
                onClick={() => {
                  setForm({
                    slug: post.slug,
                    title: post.title,
                    excerpt: post.excerpt,
                    topic: post.topic,
                    body: post.body,
                    status: 'published',
                    cover: post.cover,
                  })
                  setPreview(false)
                }}
              >
                Edit
              </button>
              <button className="admin-textbtn admin-textbtn--danger" type="button" onClick={() => remove(post.slug)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </AdminPanel>
  )
}
