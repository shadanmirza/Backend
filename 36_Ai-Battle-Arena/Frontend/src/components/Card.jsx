const CARD_VARIANTS = {
  default:
    'bg-light-surface-container-lowest border border-light-outline-variant',
  winner: 'bg-light-surface-container-lowest border-2 border-light-secondary',
  subtle: 'bg-light-surface-container-low border border-light-outline-variant',
}

export function Card({
  as = 'div',
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  const Component = as
  return (
    <Component
      className={`rounded-lg ${
        CARD_VARIANTS[variant] ?? CARD_VARIANTS.default
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
