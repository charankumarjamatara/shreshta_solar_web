export default function Card({ interactive = false, className = '', children, ...props }) {
  const classes = ['card', interactive ? 'card--interactive' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={classes} {...props}>
      {children}
    </article>
  )
}
