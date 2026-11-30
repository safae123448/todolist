import { timeToMinutes, formatTime24h, addDays, startOfDay, isSameDay, getDayName } from './dateHelpers'

export function getNextAlarmTime(alarm, fromDate = new Date()) {
  const now = new Date(fromDate)
  const [alarmHours, alarmMinutes] = alarm.time.split(':').map(Number)
  
  const alarmTimeToday = new Date(now)
  alarmTimeToday.setHours(alarmHours, alarmMinutes, 0, 0)
  
  if (alarmTimeToday > now && isAlarmActiveToday(alarm, now)) {
    return alarmTimeToday
  }
  
  let daysAhead = 1
  while (daysAhead <= 7) {
    const checkDate = addDays(now, daysAhead)
    if (isAlarmActiveToday(alarm, checkDate)) {
      const nextAlarm = new Date(checkDate)
      nextAlarm.setHours(alarmHours, alarmMinutes, 0, 0)
      return nextAlarm
    }
    daysAhead++
  }
  
  return null
}

export function isAlarmActiveToday(alarm, date = new Date()) {
  if (!alarm.enabled) return false
  if (!alarm.repeatDays || alarm.repeatDays.length === 0) return false
  
  const dayOfWeek = new Date(date).getDay()
  return alarm.repeatDays.includes(dayOfWeek)
}

export function getAlarmsForToday(alarms, date = new Date()) {
  return alarms.filter(alarm => isAlarmActiveToday(alarm, date))
}

export function getUpcomingAlarms(alarms, limit = 5) {
  const now = new Date()
  const upcoming = alarms
    .filter(alarm => alarm.enabled)
    .map(alarm => {
      const nextTime = getNextAlarmTime(alarm, now)
      return nextTime ? { ...alarm, nextTrigger: nextTime } : null
    })
    .filter(Boolean)
    .sort((a, b) => a.nextTrigger - b.nextTrigger)
    .slice(0, limit)
  
  return upcoming
}

export function calculateTimeUntil(alarmTime) {
  const now = new Date()
  const diff = alarmTime - now
  
  if (diff <= 0) return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  
  return { expired: false, days, hours, minutes, seconds, totalMs: diff }
}

export function formatTimeUntil(alarmTime) {
  const { days, hours, minutes, seconds, expired } = calculateTimeUntil(alarmTime)
  
  if (expired) return 'Now'
  
  if (days > 0) {
    return `${days}d ${hours}h`
  }
  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`
  }
  return `${seconds}s`
}

export function getAlarmRepeatText(alarm, t, dayNameFn) {
  const tr = (key, fallback) => (typeof t === 'function' ? t(key) : fallback)
  const dn = dayNameFn || ((date, short) => getDayName(date, short))
  if (!alarm.repeatDays || alarm.repeatDays.length === 0) {
    return tr('common.once', 'Once')
  }
  
  const days = alarm.repeatDays.sort((a, b) => a - b)
  
  if (days.length === 7) return tr('common.daily', 'Daily')
  if (days.length === 5 && days.every((d, i) => d === i + 1)) return tr('common.weekdays', 'Weekdays')
  if (days.length === 2 && days.includes(0) && days.includes(6)) return tr('common.weekends', 'Weekends')
  
  return days.map(d => dn(new Date(2024, 0, d + 7), true)).join(', ')
}

export function validateAlarm(alarm, t) {
  const tr = (key, fallback) => (typeof t === 'function' ? t(key) : fallback)
  const errors = {}
  
  if (!alarm.time) {
    errors.time = tr('alarms.errTimeRequired', 'Time is required')
  } else if (!/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(alarm.time)) {
    errors.time = tr('alarms.errTimeInvalid', 'Invalid time format (HH:MM)')
  }
  
  if (!alarm.title?.trim()) {
    errors.title = tr('alarms.errTitleRequired', 'Title is required')
  }
  
  if (alarm.repeatDays && alarm.repeatDays.length === 0) {
    errors.repeatDays = tr('alarms.selectDay', 'Select at least one day')
  }
  
  if (alarm.volume !== undefined && (alarm.volume < 0 || alarm.volume > 1)) {
    errors.volume = tr('alarms.errVolume', 'Volume must be between 0 and 1')
  }
  
  if (alarm.snoozeDuration !== undefined && (alarm.snoozeDuration < 1 || alarm.snoozeDuration > 60)) {
    errors.snoozeDuration = tr('alarms.errSnooze', 'Snooze must be between 1 and 60 minutes')
  }
  
  if (alarm.preAlarmMinutes !== undefined && (alarm.preAlarmMinutes < 0 || alarm.preAlarmMinutes > 60)) {
    errors.preAlarmMinutes = tr('alarms.errPreAlarm', 'Pre-alarm must be between 0 and 60 minutes')
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export function createAlarmFromForm(formData) {
  return {
    id: `alarm-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    time: formData.time,
    title: formData.title?.trim() || 'Alarm',
    enabled: formData.enabled !== false,
    repeatDays: formData.repeatDays || [],
    sound: formData.sound || 'builtin_gentle',
    volume: formData.volume ?? 0.7,
    snoozeDuration: formData.snoozeDuration ?? 5,
    preAlarmMinutes: formData.preAlarmMinutes ?? 0,
    vibration: formData.vibration !== false,
    createdAt: new Date().toISOString(),
  }
}

export function sortAlarms(alarms) {
  return [...alarms].sort((a, b) => {
    if (a.enabled !== b.enabled) return b.enabled - a.enabled
    return timeToMinutes(a.time) - timeToMinutes(b.time)
  })
}

export function getPreAlarmTime(alarm) {
  if (!alarm.preAlarmMinutes || alarm.preAlarmMinutes <= 0) return null
  
  const [hours, minutes] = alarm.time.split(':').map(Number)
  const totalMinutes = hours * 60 + minutes - alarm.preAlarmMinutes
  
  if (totalMinutes < 0) return null
  
  const preHours = Math.floor(totalMinutes / 60)
  const preMinutes = totalMinutes % 60
  
  return `${preHours.toString().padStart(2, '0')}:${preMinutes.toString().padStart(2, '0')}`
}