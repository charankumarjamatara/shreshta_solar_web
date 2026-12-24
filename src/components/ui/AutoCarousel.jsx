import { useCallback, useEffect, useRef, useState } from 'react'

const DRAG_THRESHOLD_PX = 6

function normalizeOffset(value, period) {
  if (period <= 0) return 0
  let next = value % period
  if (next >= 0) next -= period
  return next
}

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Reusable seamless horizontal auto-carousel.
 *
 * - Drives continuous translation via direct transform mutations inside
 *   requestAnimationFrame (zero per-frame React re-renders).
 * - Renders an accessible primary group alongside aria-hidden, inert clone
 *   group(s) so looping has no jump or blank gap while screen readers and
 *   keyboard navigation only see the original items once.
 * - Starts automatically when visible (IntersectionObserver), pauses on hover,
 *   keyboard focus-within, active drag, or prefers-reduced-motion.
 * - Supports pointer dragging and touch swiping (vertical scrolling stays free).
 */
export default function AutoCarousel({
  items,
  getKey,
  renderItem,
  ariaLabel,
  listLabel,
  asList = false,
  className = '',
  speed = 30,
  direction = 'left',
}) {
  const rootRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const primaryGroupRef = useRef(null)
  const cloneBeforeRef = useRef(null)
  const cloneAfterRef = useRef(null)

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    getInitialReducedMotion
  )
  const [isInView, setIsInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocusWithin, setIsFocusWithin] = useState(false)
  const [extraCloneCount, setExtraCloneCount] = useState(0)

  // Animation & interaction refs (mutated inside rAF — no React re-renders)
  const offsetRef = useRef(0)
  const setWidthRef = useRef(0)
  const viewportWidthRef = useRef(0)
  const initializedRef = useRef(false)
  const dragRef = useRef({
    active: false,
    didDrag: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startOffset: 0,
    lockedAxis: null, // 'x' | 'y' | null
  })
  const suppressClickRef = useRef(false)

  const isDraggingRef = useRef(false)
  const pauseStateRef = useRef({
    reduced: prefersReducedMotion,
    inView: isInView,
    hovered: isHovered,
    focusWithin: isFocusWithin,
  })

  useEffect(() => {
    pauseStateRef.current = {
      reduced: prefersReducedMotion,
      inView: isInView,
      hovered: isHovered,
      focusWithin: isFocusWithin,
    }
  }, [prefersReducedMotion, isInView, isHovered, isFocusWithin])

  const applyTransform = useCallback((value) => {
    if (!trackRef.current) return
    trackRef.current.style.transform = `translate3d(${value}px, 0, 0)`
  }, [])

  // Listen to prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => {
      setPrefersReducedMotion(event.matches)
    }
    setPrefersReducedMotion(mq.matches)
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    mq.addListener(onChange)
    return () => mq.removeListener(onChange)
  }, [])

  // Ensure inert property is applied reliably on duplicate clone groups
  useEffect(() => {
    if (cloneBeforeRef.current) {
      cloneBeforeRef.current.inert = true
    }
    if (cloneAfterRef.current) {
      cloneAfterRef.current.inert = true
    }
  }, [prefersReducedMotion, extraCloneCount])

  // Track section visibility so auto-motion runs only when visible
  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver !== 'function') {
      setIsInView(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setIsInView(Boolean(entry && entry.isIntersecting))
      },
      { threshold: 0.08 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Measure viewport and primary group period
  const measure = useCallback(() => {
    const viewport = viewportRef.current
    const primaryGroup = primaryGroupRef.current
    if (!viewport || !primaryGroup) return

    const vw = viewport.clientWidth
    viewportWidthRef.current = vw
    viewport.style.setProperty('--carousel-vw', `${vw}px`)

    if (prefersReducedMotion) {
      setWidthRef.current = 0
      if (trackRef.current) {
        trackRef.current.style.transform = ''
      }
      initializedRef.current = false
      return
    }

    const period = primaryGroup.getBoundingClientRect().width
    if (period <= 0) return

    const prevPeriod = setWidthRef.current
    setWidthRef.current = period

    // Extra trailing clone safety for ultra-wide monitors (> 1 full set width)
    const neededRightClones = vw > period ? Math.ceil(vw / period) : 0
    setExtraCloneCount((prev) => (prev === neededRightClones ? prev : neededRightClones))

    if (!initializedRef.current || prevPeriod <= 0) {
      // Place real primaryGroup cleanly at viewport x = 0
      offsetRef.current = -period
      initializedRef.current = true
    } else if (Math.abs(period - prevPeriod) > 0.5) {
      // Preserve relative visual position across resizes
      const progress = (offsetRef.current + prevPeriod) / prevPeriod
      offsetRef.current = normalizeOffset(progress * period - period, period)
    }

    applyTransform(offsetRef.current)
  }, [applyTransform, prefersReducedMotion])

  useEffect(() => {
    measure()
    const viewport = viewportRef.current
    const primaryGroup = primaryGroupRef.current
    if (!viewport || !primaryGroup || typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    observer.observe(primaryGroup)
    return () => observer.disconnect()
  }, [measure, items.length])

  // Continuous requestAnimationFrame loop (zero React state updates per frame)
  useEffect(() => {
    if (prefersReducedMotion) return undefined

    let rafId = 0
    let lastTimestamp = 0
    const velocity = direction === 'right' ? Math.abs(speed) : -Math.abs(speed)

    const tick = (timestamp) => {
      if (!lastTimestamp) {
        lastTimestamp = timestamp
      }
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.064)
      lastTimestamp = timestamp

      const period = setWidthRef.current

      if (period > 0 && !isDraggingRef.current) {
        const state = pauseStateRef.current
        const canAutoMove =
          !state.reduced &&
          state.inView &&
          !state.hovered &&
          !state.focusWithin

        if (canAutoMove) {
          offsetRef.current = normalizeOffset(
            offsetRef.current + velocity * dt,
            period
          )
          applyTransform(offsetRef.current)
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [applyTransform, direction, prefersReducedMotion, speed])

  // Keep keyboard-focused card clearly inside the clipped viewport
  const ensureFocusedItemVisible = useCallback(
    (target) => {
      if (prefersReducedMotion) return
      const viewport = viewportRef.current
      const period = setWidthRef.current
      if (!viewport || !target || period <= 0) return

      const item = target.closest('.auto-carousel__item')
      if (!item || !primaryGroupRef.current?.contains(item)) return

      const vpRect = viewport.getBoundingClientRect()
      const itemRect = item.getBoundingClientRect()
      const padding = 12

      let adjust = 0
      if (itemRect.left < vpRect.left + padding) {
        adjust = vpRect.left + padding - itemRect.left
      } else if (itemRect.right > vpRect.right - padding) {
        adjust = vpRect.right - padding - itemRect.right
      }

      if (adjust !== 0) {
        offsetRef.current = normalizeOffset(offsetRef.current + adjust, period)
        applyTransform(offsetRef.current)
      }
    },
    [applyTransform, prefersReducedMotion]
  )

  const handleFocus = (event) => {
    setIsFocusWithin(true)
    ensureFocusedItemVisible(event.target)
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocusWithin(false)
    }
  }

  // Pointer drag / touch swipe handlers (vertical scrolling stays free via touch-action: pan-y)
  const handlePointerDown = (event) => {
    if (prefersReducedMotion) return
    if (event.pointerType === 'mouse' && event.button !== 0) return

    dragRef.current = {
      active: true,
      didDrag: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffset: offsetRef.current,
      lockedAxis: null,
    }
  }

  const handlePointerMove = (event) => {
    if (prefersReducedMotion) return
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return

    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (!drag.lockedAxis) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX && Math.abs(dy) < DRAG_THRESHOLD_PX) {
        return
      }
      if (Math.abs(dy) > Math.abs(dx)) {
        // Vertical gesture — release drag so page scrolls smoothly
        drag.active = false
        drag.lockedAxis = 'y'
        return
      }
      drag.lockedAxis = 'x'
      drag.didDrag = true
      isDraggingRef.current = true
      try {
        viewportRef.current?.setPointerCapture(event.pointerId)
      } catch {
        // Ignore capture failures on synthetic/unsupported pointers
      }
    }

    const period = setWidthRef.current
    if (period <= 0) return
    offsetRef.current = normalizeOffset(drag.startOffset + dx, period)
    applyTransform(offsetRef.current)
  }

  const finishPointerDrag = (event) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return

    if (drag.didDrag) {
      suppressClickRef.current = true
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 0)
    }

    if (viewportRef.current?.hasPointerCapture?.(event.pointerId)) {
      try {
        viewportRef.current.releasePointerCapture(event.pointerId)
      } catch {
        // Ignore release errors
      }
    }

    drag.active = false
    drag.didDrag = false
    drag.pointerId = null
    drag.lockedAxis = null
    isDraggingRef.current = false
  }

  const handleClickCapture = (event) => {
    if (suppressClickRef.current) {
      event.preventDefault()
      event.stopPropagation()
      suppressClickRef.current = false
    }
  }

  const isAutoPaused =
    prefersReducedMotion || !isInView || isHovered || isFocusWithin

  const renderGroupItems = (isClone) => {
    const ItemTag = asList && !isClone ? 'li' : 'div'
    return items.map((item, index) => (
      <ItemTag
        key={`${isClone ? 'clone-' : ''}${getKey(item, index)}`}
        className="auto-carousel__item"
      >
        {renderItem(item, { isClone, index })}
      </ItemTag>
    ))
  }

  const PrimaryGroupTag = asList ? 'ul' : 'div'

  return (
    <div
      ref={rootRef}
      className={`auto-carousel ${prefersReducedMotion ? 'auto-carousel--reduced' : ''} ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      data-paused={isAutoPaused ? 'true' : 'false'}
      data-reduced-motion={prefersReducedMotion ? 'true' : 'false'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <div
        ref={viewportRef}
        className="auto-carousel__viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        onClickCapture={handleClickCapture}
      >
        <div ref={trackRef} className="auto-carousel__track">
          {!prefersReducedMotion && (
            <div
              ref={cloneBeforeRef}
              className="auto-carousel__group auto-carousel__group--clone"
              aria-hidden="true"
            >
              {renderGroupItems(true)}
            </div>
          )}

          <PrimaryGroupTag
            ref={primaryGroupRef}
            className="auto-carousel__group auto-carousel__group--primary"
            aria-label={asList ? listLabel : undefined}
          >
            {renderGroupItems(false)}
          </PrimaryGroupTag>

          {!prefersReducedMotion && extraCloneCount > 0 && (
            <div
              ref={cloneAfterRef}
              className="auto-carousel__group auto-carousel__group--clone"
              aria-hidden="true"
            >
              {Array.from({ length: extraCloneCount }).flatMap((_, copyIndex) =>
                items.map((item, index) => (
                  <div
                    key={`after-${copyIndex}-${getKey(item, index)}`}
                    className="auto-carousel__item"
                  >
                    {renderItem(item, { isClone: true, index })}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
