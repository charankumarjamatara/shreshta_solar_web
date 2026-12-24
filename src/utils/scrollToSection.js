/**
 * Smoothly scrolls to a same-page section ID while respecting
 * `prefers-reduced-motion` and updating the URL hash without jumping.
 * Returns true if the target element exists in the DOM, false otherwise.
 */
export function scrollToSection(sectionId) {
  const cleanId = sectionId.replace(/^#/, '')
  if (!cleanId) return false

  const target = document.getElementById(cleanId)
  if (!target) {
    return false
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })

  if (window.location.hash !== `#${cleanId}`) {
    window.history.replaceState(null, '', `#${cleanId}`)
  }

  return true
}

/**
 * Click handler for same-page hash anchor links (`#section-id`).
 * Preserves normal browser behavior for modified/non-primary clicks.
 */
export function handleAnchorClick(event, href, onAfter) {
  if (!href || !href.startsWith('#')) return
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }

  const targetId = href.slice(1)
  if (!targetId) return

  event.preventDefault()
  scrollToSection(targetId)
  if (onAfter) onAfter()
}
