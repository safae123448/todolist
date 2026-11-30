import { useState, useRef, useEffect, useId, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { classNames } from '../../utils/dateHelpers'

export function Dropdown({
  label,
  error,
  hint,
  options = [],
  value,
  onChange,
  placeholder = 'Select...',
  className,
  disabled = false,
  id: providedId,
}) {
  const generatedId = useId()
  const id = providedId || generatedId
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const listboxId = `${id}-listbox`

  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0, width: 0, openUp: false })
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)

  const hasError = !!error
  const hasHint = !!hint

  const selectedOption = options.find(opt => opt.value === value)
  const displayValue = selectedOption ? selectedOption.label : placeholder

  const updatePosition = () => {
    if (!triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    const menuHeight = Math.min(options.length * 42 + 8, 280)
    const spaceBelow = window.innerHeight - rect.bottom
    const openUp = spaceBelow < menuHeight + 16 && rect.top > menuHeight
    setMenuPosition({
      top: openUp ? rect.top - menuHeight - 8 : rect.bottom + 8,
      left: rect.left,
      width: rect.width,
      openUp,
    })
  }

  useLayoutEffect(() => {
    if (isOpen) {
      updatePosition()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target) &&
        listRef.current &&
        !listRef.current.contains(e.target)
      ) {
        setIsOpen(false)
        setHighlightedIndex(-1)
      }
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setHighlightedIndex(-1)
        triggerRef.current?.focus()
      }
    }

    const handleScroll = () => {
      setIsOpen(false)
      setHighlightedIndex(-1)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    window.addEventListener('scroll', handleScroll, true)
    window.addEventListener('resize', handleScroll)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
      window.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('resize', handleScroll)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && listRef.current) {
      const option = listRef.current.children[highlightedIndex]
      if (option) {
        option.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [highlightedIndex, isOpen])

  const handleKeyDown = (e) => {
    if (disabled) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          const selectedIndex = options.findIndex(opt => opt.value === value)
          setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0)
        } else {
          setHighlightedIndex(prev => Math.min(prev + 1, options.length - 1))
        }
        break
      case 'ArrowUp':
        e.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          const selectedIndex = options.findIndex(opt => opt.value === value)
          setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : options.length - 1)
        } else {
          setHighlightedIndex(prev => Math.max(prev - 1, 0))
        }
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (isOpen && highlightedIndex >= 0) {
          selectOption(options[highlightedIndex])
        } else {
          setIsOpen(!isOpen)
        }
        break
      case 'Tab':
        setIsOpen(false)
        break
      case 'Home':
        if (isOpen) {
          e.preventDefault()
          setHighlightedIndex(0)
        }
        break
      case 'End':
        if (isOpen) {
          e.preventDefault()
          setHighlightedIndex(options.length - 1)
        }
        break
    }
  }

  const selectOption = (option) => {
    onChange?.(option.value)
    setIsOpen(false)
    setHighlightedIndex(-1)
    triggerRef.current?.focus()
  }

  const menu = isOpen && typeof window !== 'undefined' ? createPortal(
    <ul
      ref={listRef}
      id={listboxId}
      role="listbox"
      className="dropdown-menu animate-scale-in"
      aria-labelledby={id}
      style={{
        position: 'fixed',
        top: menuPosition.top,
        left: menuPosition.left,
        width: menuPosition.width,
        zIndex: 9999,
      }}
    >
      {options.map((option, index) => (
        <li
          key={option.value}
          role="option"
          aria-selected={option.value === value}
          className={classNames(
            'dropdown-option',
            option.value === value && 'selected',
            index === highlightedIndex && 'ring-2 ring-purple-neon/20'
          )}
          onClick={() => selectOption(option)}
          onMouseEnter={() => setHighlightedIndex(index)}
        >
          <span className="flex-1">{option.label}</span>
          {option.value === value && (
            <svg className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--color-purple-glow)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </li>
      ))}
    </ul>,
    document.body
  ) : null

  return (
    <div className={classNames('w-full', className)} ref={containerRef}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          className={classNames(
            'dropdown-trigger',
            hasError && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-invalid={hasError}
          aria-describedby={classNames(hasError && errorId, hasHint && hintId) || undefined}
          disabled={disabled}
        >
          <span className={classNames('truncate', !selectedOption && 'opacity-50')}>
            {displayValue}
          </span>
          <svg
            className={classNames(
              'w-4 h-4 flex-shrink-0 transition-transform duration-fast opacity-50',
              isOpen && 'rotate-180'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
      {menu}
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
}