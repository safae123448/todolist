import { forwardRef } from 'react'
import { classNames } from '../../utils/dateHelpers'

const Avatar = forwardRef(({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  status,
  className,
  ...props
}, ref) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-body-sm',
    md: 'w-10 h-10 text-body',
    lg: 'w-12 h-12 text-body-lg',
    xl: 'w-16 w-16 text-heading-md',
    '2xl': 'w-24 h-24 text-heading-lg',
  }
  
  const shapes = {
    circle: 'rounded-full',
    square: 'rounded-lg',
    rounded: 'rounded-xl',
  }
  
  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-3.5 h-3.5',
    '2xl': 'w-4 h-4',
  }
  
  const getInitials = (name) => {
    if (!name) return '?'
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }
  
  const getColorFromName = (name) => {
    if (!name) return 'bg-purple-primary/50'
    const colors = [
      'bg-purple-primary', 'bg-purple-neon', 'bg-purple-glow', 'bg-pink-500',
      'bg-indigo-500', 'bg-blue-500', 'bg-violet-500', 'bg-fuchsia-500',
    ]
    let hash = 0
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
  }
  
  return (
    <div ref={ref} className={classNames('relative inline-flex items-center justify-center overflow-hidden ring-2 ring-purple-primary/30', sizes[size], shapes[shape], className)} {...props}>
      {src ? (
        <img src={src} alt={alt || name || 'Avatar'} className="w-full h-full object-cover" />
      ) : (
        <div className={classNames('w-full h-full flex items-center justify-center font-medium text-white bg-gradient-to-br', getColorFromName(name))}>
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span className={classNames(
          'absolute bottom-0 right-0 border-2 border-black rounded-full shadow-lg',
          statusSizes[size],
          status === 'online' && 'bg-purple-neon ring-2 ring-purple-neon/30',
          status === 'away' && 'bg-yellow-400 ring-2 ring-yellow-400/30',
          status === 'busy' && 'bg-red-400 ring-2 ring-red-400/30',
          status === 'offline' && 'bg-lavender/muted ring-2 ring-lavender/muted/30',
        )} />
      )}
    </div>
  )
})

Avatar.displayName = 'Avatar'
export { Avatar }