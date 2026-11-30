import { useState, useCallback, useMemo, useEffect } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useCalendar } from '../../hooks/useCalendar'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent, CardTitle, Button, Modal, Input, Dropdown, Select } from '../ui'
import { formatDate, formatShortDate, getDayName, isToday, isSameDay, addDays, startOfDay, timeToMinutes, formatTime24h } from '../../utils/dateHelpers'
import { CATEGORIES } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'

export function Calendar() {
  const { state, actions } = useApp()
  const { t, isRTL, formatDate: fmtDate, formatTime, getDayName: getDayNameFromLocale, getMonthName } = useLanguage()
  const {
    currentDate,
    viewMode,
    setViewMode,
    selectedDate,
    setSelectedDate,
    dayViewData,
    weekViewData,
    monthViewData,
    navigate,
    goToToday,
    addEvent,
    updateEvent,
    deleteEvent,
  } = useCalendar()
  
  const [showEventForm, setShowEventForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  
  const allEvents = useMemo(() => [
    ...state.timeBlocks.map(b => ({
      ...b,
      type: 'timeblock',
      startTime: new Date(b.date).setHours(...b.startTime.split(':').map(Number)),
      endTime: new Date(b.date).setHours(...b.endTime.split(':').map(Number)),
    })),
    ...state.tasks.filter(t => t.dueDate).map(t => ({
      ...t,
      type: 'task',
      startTime: new Date(t.dueDate).setHours(9, 0),
      endTime: new Date(t.dueDate).setHours(10, 0),
      allDay: true,
    })),
  ], [state.timeBlocks, state.tasks])
  
  const handleAddEvent = useCallback((eventData) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData)
    } else {
      addEvent(eventData)
    }
    setShowEventForm(false)
    setEditingEvent(null)
  }, [editingEvent, addEvent, updateEvent])
  
  const handleEditEvent = useCallback((event) => {
    setEditingEvent(event)
    setShowEventForm(true)
  }, [])
  
  const handleDeleteEvent = useCallback((id) => {
    deleteEvent(id)
  }, [deleteEvent])
  
  const handleNewEvent = useCallback(() => {
    setEditingEvent(null)
    setShowEventForm(true)
  }, [])
  
  const getCategory = (categoryId) => CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[7]
  
  return (
    <div className={classNames('space-y-5 animate-fade-in', isRTL && 'rtl')}>
      <div className={classNames('flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4', isRTL && 'flex-row-reverse')}>
        <div className={classNames('', isRTL && 'text-right')}>
          <h1 className="text-heading-lg font-semibold text-white">{t('calendar.title')}</h1>
          <p className="text-body-sm text-softgray/60 mt-1">
            {viewMode === 'day' && fmtDate(dayViewData.date, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            {viewMode === 'week' && `${getDayNameFromLocale(weekViewData.startDate, 'short')} - ${getDayNameFromLocale(weekViewData.endDate, 'short')}, ${fmtDate(weekViewData.startDate, { year: 'numeric', month: 'short', day: 'numeric' })}`}
            {viewMode === 'month' && `${getMonthName(monthViewData.month, 'long')} ${monthViewData.year}`}
          </p>
        </div>
        
        <div className={classNames('flex items-center gap-2', isRTL && 'flex-row-reverse')}>
          <div className="hidden sm:flex items-center gap-1 bg-black-card rounded-xl border border-border p-1">
            {['day', 'week', 'month'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={classNames(
                  'px-3 py-1.5 rounded-lg text-body-sm font-medium transition-all',
                  viewMode === mode ? 'bg-white text-black' : 'text-softgray hover:text-white hover:bg-purple-primary/10'
                )}
              >
                {t(`calendar.${mode}`)}
              </button>
            ))}
          </div>
          
          <Button variant="secondary" onClick={goToToday} leftIcon={<TodayIcon className="w-4 h-4" />}>
            {t('calendar.today')}
          </Button>
          <Button variant="secondary" onClick={() => navigate(-1)} leftIcon={isRTL ? <ChevronRightIcon className="w-4 h-4" /> : <ChevronLeftIcon className="w-4 h-4" />} aria-label={t('calendar.previous')}>
          </Button>
          <Button variant="secondary" onClick={() => navigate(1)} rightIcon={isRTL ? <ChevronLeftIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />} aria-label={t('calendar.next')}>
          </Button>
          <Button onClick={handleNewEvent} leftIcon={<PlusIcon className="w-4 h-4" />}>
            {t('calendar.addEvent')}
          </Button>
        </div>
      </div>
      
      <Card>
        <CardContent className="pt-0">
          {viewMode === 'day' && (
            <DayView
              data={dayViewData}
              events={allEvents}
              onEventClick={handleEditEvent}
              onDateClick={setSelectedDate}
              getCategory={getCategory}
              t={t}
              isRTL={isRTL}
              formatTime={formatTime}
              getDayName={getDayNameFromLocale}
            />
          )}
          {viewMode === 'week' && (
            <WeekView
              data={weekViewData}
              events={allEvents}
              onEventClick={handleEditEvent}
              onDateClick={setSelectedDate}
              getCategory={getCategory}
              t={t}
              isRTL={isRTL}
              formatTime={formatTime}
              getDayName={getDayNameFromLocale}
            />
          )}
          {viewMode === 'month' && (
            <MonthView
              data={monthViewData}
              events={allEvents}
              onEventClick={handleEditEvent}
              onDateClick={setSelectedDate}
              getCategory={getCategory}
              t={t}
              isRTL={isRTL}
              formatTime={formatTime}
              getDayName={getDayNameFromLocale}
              getMonthName={getMonthName}
            />
          )}
        </CardContent>
      </Card>
      
      <EventForm
        isOpen={showEventForm}
        onClose={() => { setShowEventForm(false); setEditingEvent(null); }}
        onSubmit={handleAddEvent}
        initialData={editingEvent}
        selectedDate={selectedDate}
        categories={CATEGORIES}
        t={t}
        isRTL={isRTL}
      />
    </div>
  )
}

function DayView({ data, events, onEventClick, onDateClick, getCategory, t, isRTL, formatTime, getDayName }) {
  const hours = Array.from({ length: 24 }, (_, i) => i)
  
  return (
    <div className="relative">
      <div className={classNames('grid grid-cols-[60px_1fr] gap-2', isRTL && 'rtl')}>
        <div className="sticky top-16">
          {hours.map(hour => (
            <div key={hour} className={classNames('h-12 border-b border-border/50 flex items-end', isRTL ? 'pl-2' : 'pr-2')}>
              <span className={classNames('text-caption text-softgray/50 w-full', isRTL ? 'text-left' : 'text-right')}>
                {hour.toString().padStart(2, '0')}:00
              </span>
            </div>
          ))}
        </div>
        
        <div className="relative">
          {hours.map(hour => (
            <div key={hour} className="h-12 border-b border-border/50 relative">
              {data.isToday && new Date().getHours() === hour && (
                <div className="absolute inset-x-0 top-0 h-0.5 bg-white/30 animate-pulse-soft" />
              )}
            </div>
          ))}
          
          <div className="absolute inset-0 pointer-events-none">
            {data.events.map(event => {
              const start = timeToMinutes(event.startTime)
              const end = timeToMinutes(event.endTime)
              const top = (start / 60) * 48
              const height = Math.max(32, ((end - start) / 60) * 48)
              const category = getCategory(event.category)
              const isTimeblock = event.type === 'timeblock'
              
              return (
                <div
                  key={event.id}
                  className="absolute left-1 right-1 pointer-events-auto transition-all duration-fast hover:shadow-card hover:z-10 cursor-pointer"
                  style={{ top: `${top}px`, height: `${height}px` }}
                  onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                >
                  <div className="h-full bg-darkgray/80 rounded-xl border p-2 flex flex-col justify-between backdrop-blur-sm" style={{ borderColor: category.color }}>
                    <div className={classNames('flex items-start gap-2', isRTL && 'flex-row-reverse')}>
                      <span className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: category.color }} />
                      <div className={classNames('flex-1 min-w-0', isRTL && 'text-right')}>
                        <p className="text-body-sm font-medium text-white truncate">{event.title}</p>
                        <p className="text-caption text-softgray/50">
                          {formatTime(event.startTime)} - {formatTime(event.endTime)}
                        </p>
                      </div>
                    </div>
                    {event.description && (
                      <p className="mt-1 text-body-sm text-softgray/50 truncate">{event.description}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function WeekView({ data, events, onEventClick, onDateClick, getCategory, t, isRTL, formatTime, getDayName }) {
  return (
    <div className={classNames('overflow-x-auto', isRTL && 'rtl')}>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="w-20 p-2 text-caption text-softgray/50 font-medium">{t('planner.startTime')}</th>
            {data.days.map(day => (
              <th key={day.date.toString()} className="p-2 text-center">
                <div className={classNames(
                  'w-10 h-10 rounded-full mx-auto flex items-center justify-center font-medium text-body',
                  day.isToday ? 'bg-white text-charcoal' : 'text-softgray hover:bg-white/5'
                )}>
                  {day.dayNumber}
                </div>
                <p className="text-caption text-softgray/60 mt-1">{getDayName(day.date, 'short')}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 24 }, (_, hour) => (
            <tr key={hour}>
               <td className={classNames('p-2 text-caption text-softgray/50', isRTL ? 'text-left pl-3' : 'text-right pr-3')}>
                {hour.toString().padStart(2, '0')}:00
              </td>
              {data.days.map(day => (
                <td key={day.date.toString()} className="border-t border-border/50 h-12 relative p-1">
{events
                .filter(e => isSameDay(new Date(e.startTime), day.date))
                .filter(e => {
                  const start = timeToMinutes(e.startTime)
                  const end = timeToMinutes(e.endTime)
                  return start <= hour * 60 + 59 && end >= hour * 60
                })
                .slice(0, 2)
                .map(event => {
                  const category = getCategory(event.category)
                  return (
                    <div
                      key={event.id}
                      className="absolute inset-x-1 h-full bg-darkgray/80 rounded border text-xs p-1 overflow-hidden cursor-pointer"
                      style={{ borderColor: category.color, top: '0', zIndex: 10 }}
                      onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                    >
                      <p className="text-white truncate">{event.title}</p>
                      <p className="text-softgray/50">{formatTime(event.startTime)}</p>
                    </div>
                  )
                })}
                  {events
                    .filter(e => isSameDay(new Date(e.startTime), day.date))
                    .slice(2)
                    .map((event, idx) => idx === 0 && (
                      <div
                        key={`more-${day.date}-${hour}`}
                        className="absolute inset-x-1 h-full bg-white/5 rounded border text-xs p-1 text-center text-softgray/60"
                        style={{ borderColor: '#3A3A3E' }}
                      >
                        +{events.filter(e => isSameDay(new Date(e.startTime), day.date)).length - 2} {t('common.more')}
                      </div>
                    ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function MonthView({ data, events, onEventClick, onDateClick, getCategory, t, isRTL, formatTime, getDayName, getMonthName }) {
  return (
    <div className={classNames('overflow-x-auto', isRTL && 'rtl')}>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {Array.from({ length: 7 }, (_, i) => (
              <th key={i} className="p-3 text-caption text-softgray/50 font-medium text-center">
                {getDayName(new Date(2024, 0, i + 1), 'short')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map(day => (
                <td key={day.date.toString()} className="border border-border/50 h-24 relative p-1">
                  <div className={classNames(
                    'w-7 h-7 rounded-full flex items-center justify-center text-body-sm font-medium',
                    day.isCurrentMonth ? 'text-softgray' : 'text-softgray/30',
                    day.isToday ? 'bg-white text-charcoal' : '',
                    day.isSelected ? 'ring-2 ring-white' : ''
                  )}>
                    {day.dayNumber}
                  </div>
                  
                  <div className="mt-1 space-y-0.5 max-h-[120px] overflow-y-auto">
                    {day.events.slice(0, 3).map(event => {
                      const category = getCategory(event.category)
                      return (
                        <div
                          key={event.id}
                          className="text-[10px] px-1 py-0.5 rounded truncate cursor-pointer"
                          style={{ backgroundColor: `${category.color}30`, color: category.color }}
                          onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                        >
                          {formatTime(event.startTime)} {event.title}
                        </div>
                      )
                    })}
                    {day.events.length > 3 && (
                      <div className="text-[10px] text-center text-softgray/50">
                        +{day.events.length - 3} {t('common.more')}
                      </div>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function EventForm({ isOpen, onClose, onSubmit, initialData, selectedDate, categories, t, isRTL }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '09:00',
    endTime: '10:00',
    date: selectedDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
    category: 'personal',
    allDay: false,
  })
  
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          startTime: initialData.startTime ? initialData.startTime.slice(0, 5) : '09:00',
          endTime: initialData.endTime ? initialData.endTime.slice(0, 5) : '10:00',
          date: initialData.date || selectedDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
          category: initialData.category || 'personal',
          allDay: initialData.allDay || false,
        })
      } else {
        setFormData({
          title: '',
          description: '',
          startTime: '09:00',
          endTime: '10:00',
          date: selectedDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
          category: 'personal',
          allDay: false,
        })
      }
    }
  }, [isOpen, initialData, selectedDate])
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      startTime: formData.startTime,
      endTime: formData.endTime,
    })
  }
  
  if (!isOpen) return null
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('calendar.addEvent')} size="md">
      <form onSubmit={handleSubmit} className={classNames('space-y-4', isRTL && 'rtl')}>
        <Input
          label={t('calendar.eventTitle')}
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder={t('calendar.eventTitle')}
          required
          autoFocus
        />
        
        <Input
          label={t('common.description')}
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder={t('common.optional')}
          rows={2}
        />
        
        <div className={classNames('grid grid-cols-2 gap-4', isRTL && 'rtl')}>
          <Input
            label={t('calendar.eventDate')}
            type="date"
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
            required
          />
          
          <Select
            label={t('planner.category')}
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            options={categories.map(c => ({ value: c.id, label: t(`categories.${c.id}`) }))}
          />
        </div>
        
        <div className={classNames('grid grid-cols-2 gap-4', isRTL && 'rtl')}>
          <Select
            label={t('calendar.eventTime')}
            value={formData.startTime}
            onChange={(e) => handleChange('startTime', e.target.value)}
            options={generateTimeOptions()}
          />
          
          <Select
            label={t('planner.endTime')}
            value={formData.endTime}
            onChange={(e) => handleChange('endTime', e.target.value)}
            options={generateTimeOptions(formData.startTime)}
          />
        </div>
        
        <label className={classNames('flex items-center gap-2', isRTL && 'flex-row-reverse')}>
          <input
            type="checkbox"
            checked={formData.allDay}
            onChange={(e) => handleChange('allDay', e.target.checked)}
            className="w-4 h-4 rounded border-border bg-black-card text-white focus:ring-white"
          />
          <span className="text-body-sm text-softgray">{t('calendar.allDay')}</span>
        </label>
        
        <div className={classNames('flex justify-end gap-3 pt-2', isRTL && 'justify-start')}>
          <Button variant="ghost" type="button" onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit">{initialData ? t('common.save') : t('calendar.addEvent')}</Button>
        </div>
      </form>
    </Modal>
  )
}

function generateTimeOptions(afterTime = null) {
  const options = []
  const startHour = afterTime ? Math.max(0, timeToMinutes(afterTime) / 60) : 0
  
  for (let hour = Math.floor(startHour); hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      if (hour === Math.floor(startHour) && minute < (afterTime ? timeToMinutes(afterTime) % 60 : 0)) continue
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      options.push({ value: time, label: time })
    }
  }
  
  return options
}

function TodayIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
}
function ChevronLeftIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
}
function ChevronRightIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
}
function PlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}