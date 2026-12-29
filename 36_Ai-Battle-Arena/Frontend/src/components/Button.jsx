const BUTTON_VARIANTS = {
  primary:
    'bg-light-primary text-light-on-primary hover:bg-light-primary-container active:opacity-90 focus-visible:ring-light-primary focus-visible:ring-offset-2',
  secondary:
    'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:ring-light-primary',
  subtle:
    'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high focus-visible:ring-light-primary',
}

const BUTTON_SIZES = {
  sm: 'px-3 py-1.5 text-label-md gap-1.5',
  md: 'px-4 py-2 text-label-md gap-2',
  lg: 'px-6 py-2.5 text-label-lg gap-2',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
        BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.primary
      } ${BUTTON_SIZES[size] ?? BUTTON_SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
