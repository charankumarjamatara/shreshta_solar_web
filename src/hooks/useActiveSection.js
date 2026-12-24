import { useEffect, useState } from 'react'

/**
 * Tracks the currently visible homepage section using IntersectionObserver.
 * Only observes IDs that currently exist in the DOM, so future sections are
 * automatically tracked as soon as they are mounted.
 */
export function useActiveSection(sectionIds, defaultId = 'home') {
  const [activeId, setActiveId] = useState(defaultId)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) {
      setActiveId(defaultId)
      return undefined
    }

    const visibleRatios = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        })

        let bestId = null
        let bestRatio = 0

        sectionIds.forEach((id) => {
          const ratio = visibleRatios.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        })

        if (bestId) {
          setActiveId(bestId)
        } else if (window.scrollY < 100) {
          setActiveId(defaultId)
        }
      },
      {
        rootMargin: '-76px 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [sectionIds, defaultId])

  return activeId
}
