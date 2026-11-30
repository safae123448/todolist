import { forwardRef } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Card = forwardRef(({
  children,
  className,
  hover = false,
  padding = 'md',
  bordered = true,
  elevated = false,
  glass = false,
  radial = false,
  gradientBorder = false,
  onClick,
  ...props
}, ref) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
    xl: 'p-8',
  }

  const baseClasses = 'rounded-xl transition-all duration-normal backdrop-blur-sm'
  
  const variantClasses = {
    default: 'card',
    glass: 'card-glass',
    radial: 'card-radial',
    gradientBorder: 'gradient-border',
  }

  return (
    <div
      ref={ref}
      className={classNames(
        baseClasses,
        variantClasses[radial ? 'radial' : glass ? 'glass' : gradientBorder ? 'gradientBorder' : 'default'],
        bordered && !gradientBorder && 'border border-border',
        hover && 'hover:border-purple-primary/40 hover:shadow-card hover:shadow-purple-glow-sm cursor-pointer',
        elevated && 'shadow-elevated border-purple-primary/20',
        paddings[padding],
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {radial && (
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-purple-primary/10 to-transparent rounded-tr-xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      )}
      {children}
    </div>
  )
})

Card.displayName = 'Card'

export const CardHeader = forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <div ref={ref} className={classNames('mb-4', className)} {...props}>
    {children}
  </div>
))

CardHeader.displayName = 'CardHeader'

export const CardTitle = forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <h3 ref={ref} className={classNames('text-heading-md font-semibold', className)} style={{ color: 'var(--color-text-primary)' }} {...props}>
    {children}
  </h3>
))

CardTitle.displayName = 'CardTitle'

export const CardDescription = forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <p ref={ref} className={classNames('text-body-sm mt-1', className)} style={{ color: 'var(--color-text-secondary)' }} {...props}>
    {children}
  </p>
))

CardDescription.displayName = 'CardDescription'

export const CardContent = forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <div ref={ref} className={classNames('', className)} {...props}>
    {children}
  </div>
))

CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <div ref={ref} className={classNames('mt-4 pt-4 border-t border-border/50 flex items-center gap-2', className)} {...props}>
    {children}
  </div>
))

CardFooter.displayName = 'CardFooter'

export { Card }