import { Image as ImageIcon } from 'lucide-react'
import { Badge, Card } from '../ui/index.js'

export default function ProjectCard({ title, category, location, image }) {
  return (
    <Card interactive>
      <div className="media-frame">
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-muted text-ink-muted">
            <ImageIcon size={28} strokeWidth={1.75} aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="card__body">
        {category && <Badge tone="green">{category}</Badge>}
        <h3 className="card__title">{title}</h3>
        {location && <p className="card__text">{location}</p>}
      </div>
    </Card>
  )
}
