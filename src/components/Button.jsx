import { Link } from 'react-router-dom'

export default function Button({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  target,
  rel,
  ...props
}) {
  const classes = `button button--${variant} ${className}`.trim()

  if (to) {
    return (
      <Link className={classes} to={to} target={target} rel={rel} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={classes} href={href} target={target} rel={rel} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
    </button>
  )
}
