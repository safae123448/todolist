export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function formatDate(date, options = {}) {
  const defaultOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(date).toLocaleDateString(undefined, { ...defaultOptions, ...options })
}

export function formatShortDate(date) {
  return new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function formatTime12h(date) {
  return new Date(date).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })
}

export function formatTime24h(date) {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

export function parseTime(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number)
  const date = new Date()
  date.setHours(hours, minutes, 0, 0)
  return date
}

export function timeToMinutes(timeStr) {
  const str = String(timeStr || '')
  const time = str.includes('T') ? str.split('T')[1] : str
  const [hours, minutes] = time.split(':').map(Number)
  return (hours || 0) * 60 + (minutes || 0)
}

export function minutesToTime(minutes) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
}

export function isToday(date) {
  const today = new Date()
  const d = new Date(date)
  return d.getDate() === today.getDate() &&
         d.getMonth() === today.getMonth() &&
         d.getFullYear() === today.getFullYear()
}

export function isSameDay(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  return d1.getDate() === d2.getDate() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getFullYear() === d2.getFullYear()
}

export function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function endOfDay(date) {
  const d = new Date(date)
  d.setHours(23, 59, 59, 999)
  return d
}

export function addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

export function addMinutes(date, minutes) {
  const d = new Date(date)
  d.setMinutes(d.getMinutes() + minutes)
  return d
}

export function getWeekStart(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day
  return new Date(d.setDate(diff))
}

export function getWeekEnd(date) {
  const start = getWeekStart(date)
  return new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000)
}

export function getMonthStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function getMonthEnd(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function addMonths(date, months) {
  const d = new Date(date)
  d.setMonth(d.getMonth() + months)
  return d
}

export function getDaysInMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

export function getDayName(date, short = false) {
  return new Date(date).toLocaleDateString(undefined, { weekday: short ? 'short' : 'long' })
}

export function getMonthName(date, short = false) {
  return new Date(date).toLocaleDateString(undefined, { month: short ? 'short' : 'long' })
}

export function timeBlocksOverlap(block1, block2) {
  const start1 = timeToMinutes(block1.startTime)
  const end1 = timeToMinutes(block1.endTime)
  const start2 = timeToMinutes(block2.startTime)
  const end2 = timeToMinutes(block2.endTime)
  return start1 < end2 && start2 < end1
}

export function getConflictingBlocks(blocks, newBlock, excludeId = null) {
  return blocks.filter(block => 
    block.id !== excludeId && 
    isSameDay(block.date, newBlock.date) && 
    timeBlocksOverlap(block, newBlock)
  )
}

export function debounce(fn, delay) {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export function throttle(fn, limit) {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}