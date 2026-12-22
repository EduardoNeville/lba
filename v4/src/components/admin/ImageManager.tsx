import { useState, type ChangeEvent } from 'react'
import { adminUploadImage } from '../../lib/api'

type Props = {
  images: string[]
  onChange: (next: string[]) => void
}

export default function ImageManager({ images, onChange }: Props) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    if (!files.length) return
    setBusy(true)
    setError('')
    try {
      const uploaded: string[] = []
      for (const file of files) {
        const result = await adminUploadImage(file)
        if (result.url) uploaded.push(result.url)
      }
      if (uploaded.length) onChange([...images, ...uploaded])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
      event.target.value = ''
    }
  }

  const makeCover = (index: number) => {
    if (index <= 0) return
    const next = [...images]
    const [picked] = next.splice(index, 1)
    onChange([picked, ...next])
  }

  const remove = (index: number) => onChange(images.filter((_, i) => i !== index))

  return (
    <div className="admin-images">
      <div className="admin-images__actions">
        <label className="admin-btn admin-btn--outline">
          {busy ? 'Uploading...' : 'Upload images'}
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={upload} hidden />
        </label>
      </div>
      {error && <p className="admin-notice admin-notice--error">{error}</p>}
      {images.length === 0 ? (
        <div className="admin-empty">No images yet. Upload a JPEG, PNG or WebP under 4 MB.</div>
      ) : (
        <ul className="admin-images__grid">
          {images.map((src, index) => (
            <li className="admin-images__item" key={`${src}-${index}`}>
              <img src={src} alt="" />
              <div className="admin-images__meta">
                <span className="admin-meta">{index === 0 ? 'Cover' : `Image ${index + 1}`}</span>
                <div className="admin-images__links">
                  {index > 0 && (
                    <button className="admin-textbtn" type="button" onClick={() => makeCover(index)}>
                      Make cover
                    </button>
                  )}
                  <button className="admin-textbtn admin-textbtn--danger" type="button" onClick={() => remove(index)}>
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
