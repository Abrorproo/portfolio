export const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'

export function Star({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0z" />
    </svg>
  )
}

export function Label({ children, dark }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold uppercase">
      <Star className={`size-4 ${dark ? 'text-blue' : 'text-lime'}`} />
      {children}
    </p>
  )
}

export function Title({ lines }) {
  return (
    <h2 className="mt-4 font-display text-4xl leading-[1.15] uppercase sm:text-5xl">
      {lines[0]}
      <br />
      {lines[1]}
    </h2>
  )
}

export function Button({ href, children, className = '', ...props }) {
  const Tag = href ? 'a' : 'button'
  const external = href?.startsWith('http')
  return (
    <Tag
      href={href}
      type={href ? undefined : 'button'}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 border border-current px-5 py-2.5 text-xs font-semibold uppercase transition hover:bg-lime hover:text-ink ${className}`}
      {...props}
    >
      {children} <span aria-hidden="true">↗</span>
    </Tag>
  )
}
