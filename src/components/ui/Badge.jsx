import { forwardRef } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Badge = forwardRef(({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  dotColor,
  className,
  ...props
}, ref) => {
  const variants = {
    default: 'bg-purple-primary/20 text-purple-soft border border-purple-primary/30',
    primary: 'bg-gradient-to-r from-purple-primary/20 to-purple-neon/20 text-purple-soft border border-purple-primary/30',
    success: 'bg-green-500/15 text-green-400 border border-green-500/20',
    warning: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/20',
    danger: 'bg-red-500/15 text-red-400 border border-red-500/20',
    info: 'bg-blue-500/15 text-blue-400 border border-blue-500/20',
    outline: 'bg-transparent border border-border text-lavender',
    purple: 'bg-gradient-to-r from-purple-primary/25 to-purple-glow/25 text-purple-soft border border-purple-primary/40',
    active: 'bg-gradient-to-r from-purple-neon/30 to-purple-glow/30 text-purple-soft border border-purple-neon/40 animate-pulse-purple',
  }
  
  const sizes = {
    sm: 'px-2 py-0.5 text-caption gap-1',
    md: 'px-2.5 py-0.5 text-caption gap-1.5',
    lg: 'px-3 py-1 text-body-sm gap-1.5',
  }
  
  return (
    <span
      ref={ref}
      className={classNames(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className={classNames('rounded-full', dotColor || 'bg-current', {
          sm: 'w-1.5 h-1.5',
          md: 'w-2 h-2',
          lg: 'w-2.5 h-2.5',
        }[size])} />
      )}
      {children}
    </span>
  )
})

Badge.displayName = 'Badge'
export { Badge }