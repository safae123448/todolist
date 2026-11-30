import { forwardRef, useId } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Toggle = forwardRef(({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  size = 'md',
  className,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId()
  const id = providedId || generatedId
  
  const sizes = {
    sm: { track: 'w-8 h-5', thumb: 'w-3.5 h-3.5 translate-x-3.5' },
    md: { track: 'w-11 h-6', thumb: 'w-5 h-5 translate-x-5' },
    lg: { track: 'w-14 h-7', thumb: 'w-6 h-6 translate-x-6' },
  }
  
  const sizeClasses = sizes[size]
  
  return (
    <label className={classNames('flex items-start gap-3 cursor-pointer', disabled && 'opacity-50 cursor-not-allowed', className)}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          ref={ref}
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => !disabled && onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only"
          aria-describedby={description ? `${id}-desc` : undefined}
          {...props}
        />
        <div
          className={classNames(
            'rounded-full transition-all duration-fast',
            'border-2',
            checked ? 'bg-gradient-to-r from-purple-primary to-purple-neon border-transparent shadow-purple-glow-sm' : 'border-border',
            sizeClasses.track
          )}
          style={!checked ? { backgroundColor: 'var(--color-input-bg)' } : {}}
        >
          <div
            className={classNames(
              'rounded-full bg-white shadow-lg transition-transform duration-fast ease-spring',
              sizeClasses.thumb,
              checked && 'translate-x-full'
            )}
          />
        </div>
      </div>
      <div className="min-w-0">
        {label && (
          <span className="block text-body font-medium" style={{ color: 'var(--color-text-primary)' }}>
            {label}
          </span>
        )}
        {description && (
          <p id={`${id}-desc`} className="mt-0.5 text-body-sm" style={{ color: 'var(--color-text-muted)' }}>
            {description}
          </p>
        )}
      </div>
    </label>
  )
})

Toggle.displayName = 'Toggle'
export { Toggle }