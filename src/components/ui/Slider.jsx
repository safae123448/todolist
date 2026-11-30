import { forwardRef, useId, useRef, useState } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Slider = forwardRef(({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  onChangeEnd,
  disabled = false,
  showValue = true,
  valueFormat = (v) => v,
  className,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId()
  const id = providedId || generatedId
  const trackRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [focused, setFocused] = useState(false)
  
  const percentage = ((value - min) / (max - min)) * 100
  
  const handleMouseDown = (e) => {
    if (disabled) return
    setDragging(true)
    updateValueFromClientX(e.clientX)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }
  
  const handleTouchStart = (e) => {
    if (disabled) return
    setDragging(true)
    updateValueFromClientX(e.touches[0].clientX)
    document.addEventListener('touchmove', handleTouchMove)
    document.addEventListener('touchend', handleTouchEnd)
  }
  
  const handleMouseMove = (e) => updateValueFromClientX(e.clientX)
  const handleTouchMove = (e) => updateValueFromClientX(e.touches[0].clientX)
  
  const handleMouseUp = () => {
    setDragging(false)
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
    onChangeEnd?.(value)
  }
  
  const handleTouchEnd = () => {
    setDragging(false)
    document.removeEventListener('touchmove', handleTouchMove)
    document.removeEventListener('touchend', handleTouchEnd)
    onChangeEnd?.(value)
  }
  
  const updateValueFromClientX = (clientX) => {
    if (!trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const relativeX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const newValue = Math.round((min + relativeX * (max - min)) / step) * step
    const clampedValue = Math.max(min, Math.min(max, newValue))
    if (clampedValue !== value) {
      onChange(clampedValue)
    }
  }
  
  const handleKeyDown = (e) => {
    let newValue = value
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        e.preventDefault()
        newValue = Math.min(max, value + step)
        break
      case 'ArrowLeft':
      case 'ArrowDown':
        e.preventDefault()
        newValue = Math.max(min, value - step)
        break
      case 'Home':
        e.preventDefault()
        newValue = min
        break
      case 'End':
        e.preventDefault()
        newValue = max
        break
      default:
        return
    }
    if (newValue !== value) {
      onChange(newValue)
      onChangeEnd?.(newValue)
    }
  }
  
  return (
    <div className={classNames('w-full', className)}>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label htmlFor={id} className="text-body-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
            {label}
          </label>
          {showValue && (
            <span className="text-body-sm font-mono" style={{ color: 'var(--color-text-muted)' }}>
              {valueFormat(value)}
            </span>
          )}
        </div>
      )}
      <div className="relative">
        <div
          ref={trackRef}
          className="relative h-2 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--color-input-bg)' }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-orientation="horizontal"
          aria-disabled={disabled}
          aria-label={label}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        >
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-primary to-purple-neon rounded-full transition-all duration-fast shadow-purple-glow-sm"
            style={{ width: `${percentage}%` }}
          />
          <div
            className={classNames(
              'absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-purple-glow transition-transform duration-fast',
              'border-2 border-purple-primary',
              focused && 'ring-2 ring-purple-neon ring-offset-2 ring-offset-black',
              dragging && 'scale-110'
            )}
            style={{ left: `calc(${percentage}% - 12px)` }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
})

Slider.displayName = 'Slider'
export { Slider }