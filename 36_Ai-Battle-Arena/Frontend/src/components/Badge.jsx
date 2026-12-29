const BADGE_VARIANTS = {
  default:
    'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant',
  neutral: 'bg-light-surface-container text-light-on-surface',
  success: 'bg-light-secondary-container text-light-on-secondary-container',
  primary: 'bg-light-primary text-light-on-primary',
  warning: 'bg-light-error-container text-light-on-error-container',
}

export function Badge({
  children,
  variant = 'default',
  className = '',
  tabular = false,
  ...props
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-sm ${
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.default
      } ${tabular ? 'tabular-nums' : ''} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}

export function StatusDot({ color = 'success', label, className = '' }) {
  const colorClass =
    color === 'primary'
      ? 'bg-light-primary'
      : color === 'warning'
        ? 'bg-light-tertiary-container'
        : 'bg-light-secondary'

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${colorClass} ${className}`}
    />
  )
}
