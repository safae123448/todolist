import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { classNames } from '../../utils/dateHelpers'

export function Tooltip({
  children,
  content,
  position = 'top',
  delay = 200,
  className,
}) {
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef(null)
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)
  
  const show = () => {
    timeoutRef.current = setTimeout(() => setVisible(true), delay)
  }
  
  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setVisible(false)
  }
  
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') hide()
  }
  
  useEffect(() => {
    if (visible) {
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [visible])
  
  if (!visible) {
    return (
      <span
        ref={triggerRef}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        tabIndex={0}
      >
        {children}
      </span>
    )
  }
  
  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }
  
  const arrows = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-black/card border-transparent border-4 border-b-0',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-black/card border-transparent border-4 border-t-0',
    left: 'right-full top-1/2 -translate-y-1/2 border-l-black/card border-transparent border-4 border-r-0',
    right: 'left-full top-1/2 -translate-y-1/2 border-r-black/card border-transparent border-4 border-l-0',
  }
  
  const tooltipContent = (
    <div
      ref={tooltipRef}
      className={classNames(
        'fixed z-50 px-3 py-1.5 text-caption font-medium text-white bg-black/card border border-border/50 rounded-lg shadow-modal animate-fade-in backdrop-blur-md',
        positions[position],
        className
      )}
      role="tooltip"
    >
      {content}
      <div className={classNames('absolute w-0 h-0', arrows[position])} />
    </div>
  )
  
  return (
    <>
      <span
        ref={triggerRef}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        tabIndex={0}
      >
        {children}
      </span>
      {typeof window !== 'undefined' && createPortal(tooltipContent, document.body)}
    </>
  )
}