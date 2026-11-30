import { forwardRef, useId } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Input = forwardRef(({
  label,
  error,
  hint,
  className,
  inputClassName,
  leftIcon,
  rightIcon,
  leftElement,
  rightElement,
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
        {leftIcon || leftElement ? (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none opacity-50">
            {leftElement || leftIcon}
          </div>
        ) : null}
        {rightIcon || rightElement ? (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none opacity-50">
            {rightElement || rightIcon}
          </div>
        ) : null}
        <input
          ref={ref}
          id={id}
          className={classNames(
            'input',
            hasError && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20',
            (leftIcon || leftElement) && 'pl-10',
            (rightIcon || rightElement) && 'pr-10',
            inputClassName
          )}
          aria-invalid={hasError}
          aria-describedby={classNames(hasError && errorId, hasHint && hintId) || undefined}
          {...props}
        />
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

Input.displayName = 'Input'
export { Input }