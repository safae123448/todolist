import { forwardRef, useId } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Select = forwardRef(({
  label,
  error,
  hint,
  options = [],
  placeholder,
  className,
  selectClassName,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId()
  const id = providedId || generatedId
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  const hasError = !!error
  const hasHint = !!hint

  return (
    <div className={classNames('w-full', className)}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={classNames(
            'select',
            hasError && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20',
            selectClassName
          )}
          aria-invalid={hasError}
          aria-describedby={classNames(hasError && errorId, hasHint && hintId) || undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none opacity-50">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {hasError && (
        <p id={errorId} className="mt-1.5 text-body-sm text-red-400 flex items-center gap-1" role="alert">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
          {error}
        </p>
      )}
      {hasHint && !hasError && (
        <p id={hintId} className="mt-1.5 text-body-sm form-hint">
          {hint}
        </p>
      )}
    </div>
  )
})

Select.displayName = 'Select'
export { Select }