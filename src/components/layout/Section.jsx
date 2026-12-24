export default function Section({
  id,
  surface = 'white',
  spacing = 'default',
  className = '',
  children,
}) {
  const classes = [
    'section',
    spacing === 'sm' ? 'section--sm' : '',
    spacing === 'lg' ? 'section--lg' : '',
    `section--${surface}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section id={id} className={classes}>
      {children}
    </section>
  )
}
