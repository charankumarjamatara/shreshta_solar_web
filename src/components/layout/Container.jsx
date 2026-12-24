export default function Container({ width = 'default', className = '', children }) {
  const classes = [
    'container-site',
    width === 'narrow' ? 'container-site--narrow' : '',
    width === 'wide' ? 'container-site--wide' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}
