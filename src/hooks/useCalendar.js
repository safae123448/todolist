import { useState, useCallback, useMemo, useEffect } from 'react'
import { 
  startOfDay, endOfDay, addDays, addMonths, 
  getWeekStart, getWeekEnd, getMonthStart, getMonthEnd,
  getDaysInMonth, isSameDay, formatDate, formatShortDate, getDayName
} from '../utils/dateHelpers'

export function useCalendar(initialDate = new Date()) {
  const [currentDate, setCurrentDate] = useState(startOfDay(initialDate))
  const [viewMode, setViewMode] = useState('week')
  const [selectedDate, setSelectedDate] = useState(startOfDay(initialDate))
  const [events, setEvents] = useState(() => {
    try {
      const raw = localStorage.getItem('timeflow_calendar_events')
      return raw ? JSON.parse(raw) : []
    } catch { return [] }
  })

  useEffect(() => {
    try { localStorage.setItem('timeflow_calendar_events', JSON.stringify(events)) } catch {}
  }, [events])

  const today = startOfDay(new Date())

  const navigate = useCallback((direction) => {
    setCurrentDate(prev => {
      switch (viewMode) {
        case 'day':
          return addDays(prev, direction)
        case 'week':
          return addDays(prev, direction * 7)
        case 'month':
          return addMonths(prev, direction)
        default:
          return prev
      }
    })
  }, [viewMode])

  const goToToday = useCallback(() => {
    setCurrentDate(today)
    setSelectedDate(today)
  }, [])

  const goToDate = useCallback((date) => {
    const d = startOfDay(new Date(date))
    setCurrentDate(d)
    setSelectedDate(d)
  }, [])

  const dayViewData = useMemo(() => {
    const dayStart = startOfDay(currentDate)
    const dayEnd = endOfDay(currentDate)
    
    const dayEvents = events.filter(e => {
      const eventStart = new Date(e.startTime)
      return eventStart >= dayStart && eventStart <= dayEnd
    }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
    
    return {
      date: currentDate,
      events: dayEvents,
      isToday: isSameDay(currentDate, today),
      formattedDate: formatDate(currentDate),
    }
  }, [currentDate, events, today])

  const weekViewData = useMemo(() => {
    const weekStart = getWeekStart(currentDate)
    const weekEnd = getWeekEnd(currentDate)
    const days = []
    
    for (let i = 0; i < 7; i++) {
      const day = addDays(weekStart, i)
      const dayStart = startOfDay(day)
      const dayEnd = endOfDay(day)
      
      const dayEvents = events.filter(e => {
        const eventStart = new Date(e.startTime)
        return eventStart >= dayStart && eventStart <= dayEnd
      }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
      
      days.push({
        date: day,
        events: dayEvents,
        isToday: isSameDay(day, today),
        isSelected: isSameDay(day, selectedDate),
        dayName: getDayName(day, true),
        formattedDate: formatShortDate(day),
      })
    }
    
    return {
      weekStart,
      weekEnd,
      days,
      formattedRange: `${formatShortDate(weekStart)} - ${formatShortDate(weekEnd)}`,
    }
  }, [currentDate, events, today, selectedDate])

  const monthViewData = useMemo(() => {
    const monthStart = getMonthStart(currentDate)
    const monthEnd = getMonthEnd(currentDate)
    const startDay = monthStart.getDay()
    const daysInMonth = getDaysInMonth(currentDate)
    const weeks = []
    
    let day = addDays(monthStart, -startDay)
    
    for (let week = 0; week < 6; week++) {
      const weekDays = []
      for (let i = 0; i < 7; i++) {
        const dayStart = startOfDay(day)
        const dayEnd = endOfDay(day)
        const isCurrentMonth = day.getMonth() === currentDate.getMonth()
        
        const dayEvents = events.filter(e => {
          const eventStart = new Date(e.startTime)
          return eventStart >= dayStart && eventStart <= dayEnd
        }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
        
        weekDays.push({
          date: day,
          events: dayEvents,
          isCurrentMonth,
          isToday: isSameDay(day, today),
          isSelected: isSameDay(day, selectedDate),
          dayNumber: day.getDate(),
        })
        
        day = addDays(day, 1)
      }
      weeks.push(weekDays)
      
      if (day > monthEnd && week > 3) break
    }
    
    return {
      month: currentDate,
      weeks,
      monthName: formatDate(currentDate, { month: 'long', year: 'numeric' }),
    }
  }, [currentDate, events, today, selectedDate])

  const addEvent = useCallback((event) => {
    const date = event.date || new Date().toISOString().split('T')[0]
    const toTime = (t) => (t && t.includes(':') ? t : '09:00')
    const [sh, sm] = toTime(event.startTime).split(':').map(Number)
    const [eh, em] = toTime(event.endTime).split(':').map(Number)
    const start = new Date(date + 'T00:00:00')
    start.setHours(sh || 0, sm || 0, 0, 0)
    const end = new Date(date + 'T00:00:00')
    end.setHours(eh || 0, em || 0, 0, 0)
    setEvents(prev => [...prev, {
      ...event,
      id: event.id || `event-${Date.now()}`,
      date,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
    }])
  }, [])

  const updateEvent = useCallback((id, updates) => {
    setEvents(prev => prev.map(e => {
      if (e.id !== id) return e
      const date = updates.date || e.date
      const merged = { ...e, ...updates, date }
      if (updates.startTime || updates.endTime || updates.date) {
        const toTime = (t, fallback) => (t && String(t).includes(':') ? t : fallback)
        const [sh, sm] = toTime(merged.startTime, e.startTime).split('T').pop().split(':').map(Number)
        // handle both HH:MM and ISO
        const startStr = String(merged.startTime)
        const timePart = startStr.includes('T') ? startStr.split('T')[1].slice(0,5) : startStr.slice(0,5)
        const [sh2, sm2] = timePart.split(':').map(Number)
        const endPart = String(merged.endTime).includes('T') ? String(merged.endTime).split('T')[1].slice(0,5) : String(merged.endTime).slice(0,5)
        const [eh, em] = endPart.split(':').map(Number)
        const start = new Date(date + 'T00:00:00')
        start.setHours(sh2 || 0, sm2 || 0, 0, 0)
        const end = new Date(date + 'T00:00:00')
        end.setHours(eh || 0, em || 0, 0, 0)
        merged.startTime = start.toISOString()
        merged.endTime = end.toISOString()
      }
      return merged
    }))
  }, [])

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(e => e.id !== id))
  }, [])

  const getEventsForDate = useCallback((date) => {
    const dayStart = startOfDay(date)
    const dayEnd = endOfDay(date)
    return events.filter(e => {
      const eventStart = new Date(e.startTime)
      return eventStart >= dayStart && eventStart <= dayEnd
    }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
  }, [events])

  const getEventsForRange = useCallback((start, end) => {
    const rangeStart = startOfDay(start)
    const rangeEnd = endOfDay(end)
    return events.filter(e => {
      const eventStart = new Date(e.startTime)
      return eventStart >= rangeStart && eventStart <= rangeEnd
    }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
  }, [events])

  return {
    currentDate,
    viewMode,
    setViewMode,
    selectedDate,
    setSelectedDate,
    events,
    setEvents,
    today,
    navigate,
    goToToday,
    goToDate,
    dayViewData,
    weekViewData,
    monthViewData,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventsForDate,
    getEventsForRange,
  }
}