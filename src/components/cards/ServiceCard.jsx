import { ArrowRight, ClipboardList, HardHat, Wrench } from 'lucide-react'
import { handleAnchorClick } from '../../utils/scrollToSection.js'

const ICON_MAP = {
  'clipboard-list': ClipboardList,
  'hard-hat': HardHat,
  wrench: Wrench,
}

export default function ServiceCard({
  step,
  title,
  summary,
  icon = 'wrench',
  accent = 'orange',
  href = '#quote',
  ctaLabel = 'Enquire Now',
}) {
  const Icon = ICON_MAP[icon] || Wrench

  return (
    <div className="service-stage">
      {step && (
        <span
          className={`service-stage__badge service-stage__badge--${accent}`}
          aria-hidden="true"
        >
          {step}
        </span>
      )}

      <article className={`service-card service-card--${accent}`}>
        <div className="service-card__top">
          <span className={`service-card__icon service-card__icon--${accent}`} aria-hidden="true">
            <Icon size={22} strokeWidth={1.9} />
          </span>
          {step && <span className="service-card__stage-label">Step {step}</span>}
        </div>

        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__text">{summary}</p>

        <div className="service-card__footer">
          <a
            href={href}
            className="service-card__link"
            onClick={(event) => handleAnchorClick(event, href)}
          >
            <span>{ctaLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  )
}
