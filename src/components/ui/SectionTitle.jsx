export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  inverse = false,
  className = '',
}) {
  const Heading = as
  const classes = [
    'section-title',
    align === 'center' ? 'section-title--center' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={classes}>
      {eyebrow && (
        <span
          className={[
            'section-title__eyebrow',
            inverse ? 'section-title__eyebrow--inverse' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {eyebrow}
        </span>
      )}
      <Heading className="section-title__heading">{title}</Heading>
      {description && <p className="section-title__description">{description}</p>}
    </header>
  )
}
