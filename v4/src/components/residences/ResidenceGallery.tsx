import { useEffect, useState } from 'react'
import type { ResidenceImage } from '../../data/residences'
import { lockScroll, unlockScroll } from '../../motion/scroll'
import { Icon } from '../ui'

type Props = {
  images: ResidenceImage[]
  title: string
}

export function ResidenceGallery({ images, title }: Props) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const current = images[active] ?? images[0]

  useEffect(() => {
    if (!open) return
    lockScroll()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowRight') setActive((value) => (value + 1) % images.length)
      if (event.key === 'ArrowLeft') setActive((value) => (value - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open, images.length])

  if (!current) return null

  return (
    <div className="res-gallery">
      <button
        className="photo res-gallery__main"
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open gallery for ${title}`}
      >
        <img src={current.src} alt={current.alt} />
        <span className="res-gallery__count">
          {active + 1} / {images.length}
        </span>
      </button>
      <div className="res-gallery__thumbs" role="tablist" aria-label="Property photographs">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            className={`photo res-gallery__thumb${index === active ? ' active' : ''}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={`Photograph ${index + 1}`}
            onClick={() => setActive(index)}
          >
            <img src={image.src} alt="" />
          </button>
        ))}
      </div>

      {open && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
        >
          <div className="gallery-lightbox__backdrop" onClick={() => setOpen(false)} />
          <div className="gallery-lightbox__panel">
            <button
              className="arrow gallery-lightbox__close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close gallery"
            >
              <Icon name="i-close" />
            </button>
            <img src={current.src} alt={current.alt} />
            <div className="gallery-lightbox__bar">
              <button
                className="gallery-lightbox__nav"
                type="button"
                onClick={() => setActive((value) => (value - 1 + images.length) % images.length)}
              >
                Previous
              </button>
              <span>
                {active + 1} / {images.length}
              </span>
              <button
                className="gallery-lightbox__nav"
                type="button"
                onClick={() => setActive((value) => (value + 1) % images.length)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResidenceGallery
