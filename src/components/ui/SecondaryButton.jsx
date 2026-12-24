import { handleAnchorClick } from '../../utils/scrollToSection.js'

export default function SecondaryButton({
  href,
  tone = 'neutral',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  onClick,
  children,
  ...props
}) {
  const classes = [
    'btn',
    'btn-secondary',
    tone === 'eco' ? 'btn-secondary--eco' : '',
    size === 'lg' ? 'btn--lg' : '',
    size === 'sm' ? 'btn--sm' : '',
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    const handleClick = (event) => {
      if (onClick) onClick(event)
      handleAnchorClick(event, href)
    }

    return (
      <a href={href} className={classes} onClick={handleClick} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
