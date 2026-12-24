import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { galleryItems } from '../../data/index.js'
import { Container } from '../layout/index.js'
import { AutoCarousel } from '../ui/index.js'

const MOBILE_QUERY = '(max-width: 767px)'

function getInitialIsMobile() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(MOBILE_QUERY).matches
}

export default function ProjectsGallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [isMobile, setIsMobile] = useState(getInitialIsMobile)
  const closeBtnRef = useRef(null)
  const triggerRefs = useRef([])

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = (event) => setIsMobile(event.matches)
    setIsMobile(mq.matches)
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    mq.addListener(onChange)
    return () => mq.removeListener(onChange)
  }, [])

  const closeLightbox = useCallback(() => {
    const returnIndex = activeIndex
    setActiveIndex(null)
    if (returnIndex !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[returnIndex]?.focus()
      })
    }
  }, [activeIndex])

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length,
    )
  }, [])

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length,
    )
  }, [])

  useEffect(() => {
    if (activeIndex === null) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus()
    })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox()
      } else if (event.key === 'ArrowLeft') {
        showPrevious()
      } else if (event.key === 'ArrowRight') {
        showNext()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, closeLightbox, showPrevious, showNext])

  const renderTile = (item, index, isClone = false) => (
    <button
      ref={
        isClone
          ? undefined
          : (el) => {
              triggerRefs.current[index] = el
            }
      }
      type="button"
      className="gallery-tile"
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone ? 'true' : undefined}
      onClick={() => setActiveIndex(index)}
      aria-label={isClone ? undefined : `View larger illustrative image: ${item.category}`}
    >
      <img
        src={item.image}
        alt={isClone ? '' : item.imageAlt}
        className="gallery-tile__image"
        loading={isClone ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
      <span className="gallery-tile__expand" aria-hidden="true">
        <Maximize2 size={16} />
      </span>
      <span className="gallery-tile__caption">
        <span className="gallery-tile__category">{item.category}</span>
        <span className="gallery-tile__text">{item.caption}</span>
      </span>
    </button>
  )

  return (
    <section
      id="projects"
      className="home-gallery"
      aria-labelledby="projects-heading"
    >
      <Container width="wide">
        <header className="home-section-header">
          <p className="home-pill-eyebrow home-pill-eyebrow--orange">Our Work</p>
          <h2 id="projects-heading" className="home-section-header__title">
            Solar Installations &amp;{' '}
            <span className="home-heading-accent">Applications</span>
          </h2>
          <p className="home-section-header__description">
            An overview of typical solar energy applications across residential,
            commercial, agricultural and utility environments.
          </p>
        </header>

        {isMobile ? (
          <AutoCarousel
            items={galleryItems}
            getKey={(item) => item.id}
            ariaLabel="Solar installations and applications gallery carousel"
            listLabel="Solar application gallery"
            asList
            className="gallery-carousel"
            speed={42}
            direction="left"
            renderItem={(item, { index, isClone }) =>
              renderTile(item, index, isClone)
            }
          />
        ) : (
          <ul className="home-gallery__grid">
            {galleryItems.map((item, index) => (
              <li
                key={item.id}
                className={[
                  'gallery-item',
                  item.layout === 'wide'
                    ? 'gallery-item--wide'
                    : 'gallery-item--standard',
                ].join(' ')}
              >
                {renderTile(item, index, false)}
              </li>
            ))}
          </ul>
        )}
      </Container>

      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={closeLightbox}
        >
          <div
            className="gallery-lightbox__panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gallery-lightbox__header">
              <div>
                <p className="gallery-lightbox__eyebrow">
                  Illustrative Application ({activeIndex + 1} of {galleryItems.length})
                </p>
                <h3 id="gallery-lightbox-title" className="gallery-lightbox__title">
                  {activeItem.category}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="gallery-lightbox__close"
                aria-label="Close image viewer"
                onClick={closeLightbox}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="gallery-lightbox__media">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="gallery-lightbox__image"
              />
            </div>

            <div className="gallery-lightbox__footer">
              <p className="gallery-lightbox__caption">
                {activeItem.caption}{' '}
                <span className="gallery-lightbox__disclaimer">
                  (Illustrative example — not a completed Shreshta Associates project.)
                </span>
              </p>

              <div className="gallery-lightbox__nav">
                <button
                  type="button"
                  className="gallery-lightbox__nav-btn"
                  onClick={showPrevious}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="gallery-lightbox__nav-btn"
                  onClick={showNext}
                  aria-label="Next image"
                >
                  <span>Next</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
