import {
  ArrowRight,
  Droplets,
  Factory,
  Flame,
  Home,
  Shield,
  Sun,
} from 'lucide-react'
import { handleAnchorClick } from '../../utils/scrollToSection.js'

const ICON_MAP = {
  home: Home,
  factory: Factory,
  sun: Sun,
  droplets: Droplets,
  shield: Shield,
  flame: Flame,
}

export default function SolutionCard({
  title,
  summary,
  image,
  imageAlt,
  icon = 'sun',
  href = '#quote',
  ctaLabel = 'Learn More',
  isClone = false,
}) {
  const Icon = ICON_MAP[icon] || Sun

  return (
    <article className="solution-card">
      <div className="solution-card__media">
        {image ? (
          <img
            src={image}
            alt={imageAlt || title}
            className="solution-card__image"
            loading={isClone ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
          />
        ) : (
          <div className="solution-card__placeholder">
            <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="solution-card__body">
        <h3 className="solution-card__title">{title}</h3>
        <p className="solution-card__text">{summary}</p>

        <div className="solution-card__footer">
          <a
            href={href}
            className="solution-card__link"
            tabIndex={isClone ? -1 : undefined}
            aria-hidden={isClone ? 'true' : undefined}
            onClick={(event) => handleAnchorClick(event, href)}
          >
            <span>{ctaLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
