import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  LifeBuoy,
  MessageSquare,
} from 'lucide-react'
import { whyChooseItems } from '../../data/index.js'
import { handleAnchorClick } from '../../utils/scrollToSection.js'
import { Container } from '../layout/index.js'

const ICON_MAP = {
  layers: Layers,
  compass: Compass,
  'check-circle': CheckCircle2,
  'life-buoy': LifeBuoy,
  building: Building2,
  'message-square': MessageSquare,
}

const TOTAL = whyChooseItems.length
const TAIL_CLONE_COUNT = 3
const AUTO_INTERVAL_MS = 4500
const TRANSITION_MS = 450
const SWIPE_THRESHOLD_PX = 42

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function WhyChooseUs() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const cloneTailRef = useRef([])
  const resetTimerRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startY: 0, lockedAxis: null })

  const [trackIndex, setTrackIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [stepWidth, setStepWidth] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    getInitialReducedMotion
  )
  const [isInView, setIsInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocusWithin, setIsFocusWithin] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const activeDot = ((trackIndex % TOTAL) + TOTAL) % TOTAL

  // Listen to prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setPrefersReducedMotion(event.matches)
    setPrefersReducedMotion(mq.matches)
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    mq.addListener(onChange)
    return () => mq.removeListener(onChange)
  }, [])

  // Mark tail clone items inert reliably
  useEffect(() => {
    cloneTailRef.current.forEach((el) => {
      if (el) el.inert = true
    })
  }, [prefersReducedMotion])

  // Start auto-advance only while section is visible
  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver !== 'function') {
      setIsInView(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting))
      },
      { threshold: 0.12 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Measure viewport width & single-card step width
  const measure = useCallback(() => {
    const vp = viewportRef.current
    const track = trackRef.current
    if (!vp || !track) return

    const vw = vp.clientWidth
    vp.style.setProperty('--why-vw', `${vw}px`)

    const first = track.firstElementChild
    if (first) {
      const styles = window.getComputedStyle(track)
      const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0
      setStepWidth(first.getBoundingClientRect().width + gap)
    }
  }, [])

  useEffect(() => {
    measure()
    const vp = viewportRef.current
    if (!vp || typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(vp)
    return () => ro.disconnect()
  }, [measure])

  const clearResetTimer = useCallback(() => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }
  }, [])

  useEffect(() => clearResetTimer, [clearResetTimer])

  const goNext = useCallback(() => {
    clearResetTimer()
    if (prefersReducedMotion) {
      setAnimate(false)
      setTrackIndex((prev) => (prev + 1) % TOTAL)
      return
    }
    setAnimate(true)
    setTrackIndex((prev) => {
      const next = prev >= TOTAL ? 0 : prev + 1
      if (next === TOTAL) {
        resetTimerRef.current = window.setTimeout(() => {
          setAnimate(false)
          setTrackIndex(0)
        }, TRANSITION_MS + 30)
      }
      return next
    })
  }, [clearResetTimer, prefersReducedMotion])

  const goPrev = useCallback(() => {
    clearResetTimer()
    if (prefersReducedMotion) {
      setAnimate(false)
      setTrackIndex((prev) => (prev - 1 + TOTAL) % TOTAL)
      return
    }
    setTrackIndex((prev) => {
      if (prev > 0) {
        setAnimate(true)
        return prev - 1
      }
      // Seamless jump to clone position TOTAL, then animate backward to TOTAL - 1
      setAnimate(false)
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setAnimate(true)
          setTrackIndex(TOTAL - 1)
        })
      })
      return TOTAL
    })
  }, [clearResetTimer, prefersReducedMotion])

  const goToIndex = useCallback(
    (index) => {
      clearResetTimer()
      setAnimate(!prefersReducedMotion)
      setTrackIndex(index)
    },
    [clearResetTimer, prefersReducedMotion]
  )

  // Auto-advance timer (pauses on hover, focus, drag, user pause, or reduced motion)
  useEffect(() => {
    const canAutoAdvance =
      isInView &&
      !prefersReducedMotion &&
      !isHovered &&
      !isFocusWithin &&
      !isDragging

    if (!canAutoAdvance) return undefined

    const timerId = window.setInterval(goNext, AUTO_INTERVAL_MS)
    return () => window.clearInterval(timerId)
  }, [
    goNext,
    isDragging,
    isFocusWithin,
    isHovered,
    isInView,
    prefersReducedMotion,
  ])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    }
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocusWithin(false)
    }
  }

  // Touch / pointer swipe
  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      lockedAxis: null,
    }
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (!drag.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.active = false
        return
      }
      drag.lockedAxis = 'x'
      setIsDragging(true)
    }
  }

  const handlePointerEnd = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    drag.active = false
    drag.lockedAxis = null
    setIsDragging(false)

    if (dx <= -SWIPE_THRESHOLD_PX) {
      goNext()
    } else if (dx >= SWIPE_THRESHOLD_PX) {
      goPrev()
    }
  }

  const isAutoPaused =
    prefersReducedMotion || !isInView || isHovered || isFocusWithin

  const tailClones = prefersReducedMotion ? [] : whyChooseItems.slice(0, TAIL_CLONE_COUNT)
  const translateX = -(trackIndex * stepWidth)

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="home-why-us"
      aria-labelledby="why-us-heading"
    >
      <Container width="wide">
        <div className="why-intro">
          <div className="why-intro__content">
            <p className="home-pill-eyebrow home-pill-eyebrow--indigo">
              Why Choose Us
            </p>
            <h2 id="why-us-heading" className="why-intro__title">
              Why Choose{' '}
              <span className="home-heading-accent">Shreshta Associates?</span>
            </h2>
            <p className="why-intro__description">
              An overview of the solar categories, services and practical support
              offered to homes, businesses and industrial customers.
            </p>
          </div>
        </div>

        <div
          className="why-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Reasons to choose Shreshta Associates"
          data-paused={isAutoPaused ? 'true' : 'false'}
          data-reduced-motion={prefersReducedMotion ? 'true' : 'false'}
          data-active-index={activeDot}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocusWithin(true)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        >
          <div
            ref={viewportRef}
            className="why-carousel__viewport"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
          >
            <ul
              ref={trackRef}
              className="why-carousel__track"
              style={{
                transform: `translate3d(${translateX}px, 0, 0)`,
                transition:
                  animate && !prefersReducedMotion
                    ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                    : 'none',
              }}
            >
              {whyChooseItems.map((item) => {
                const Icon = ICON_MAP[item.icon] || CheckCircle2
                return (
                  <li key={item.id} className="why-carousel__slide">
                    <div className="why-card">
                      <span
                        className={`why-card__icon why-card__icon--${item.tone}`}
                        aria-hidden="true"
                      >
                        <Icon size={20} strokeWidth={1.9} />
                      </span>
                      <div className="why-card__body">
                        <h3 className="why-card__title">{item.title}</h3>
                        <p className="why-card__text">{item.description}</p>
                      </div>
                    </div>
                  </li>
                )
              })}

              {tailClones.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || CheckCircle2
                return (
                  <li
                    key={`clone-${item.id}`}
                    ref={(el) => {
                      cloneTailRef.current[idx] = el
                    }}
                    className="why-carousel__slide why-carousel__slide--clone"
                    aria-hidden="true"
                  >
                    <div className="why-card">
                      <span
                        className={`why-card__icon why-card__icon--${item.tone}`}
                        aria-hidden="true"
                      >
                        <Icon size={20} strokeWidth={1.9} />
                      </span>
                      <div className="why-card__body">
                        <h3 className="why-card__title">{item.title}</h3>
                        <p className="why-card__text">{item.description}</p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="why-carousel__bar">
            <div
              className="why-carousel__dots"
              role="group"
              aria-label="Choose a benefit slide"
            >
              {whyChooseItems.map((item, index) => {
                const isActive = index === activeDot
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`why-carousel__dot ${isActive ? 'why-carousel__dot--active' : ''}`}
                    aria-label={`Show benefit ${index + 1} of ${TOTAL}: ${item.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => goToIndex(index)}
                  />
                )
              })}
            </div>

            <div className="why-carousel__controls">
              <button
                type="button"
                className="why-carousel__btn"
                aria-label="Previous benefit"
                onClick={goPrev}
              >
                <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="why-carousel__btn"
                aria-label="Next benefit"
                onClick={goNext}
              >
                <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="why-us__cta">
          <a
            href="#about"
            className="why-us__cta-link"
            onClick={(event) => handleAnchorClick(event, '#about')}
          >
            <span>Learn More About Us</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  )
}
