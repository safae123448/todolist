export function validateRequired(value, fieldName) {
  if (value === undefined || value === null || value === '') {
    return `${fieldName} is required`
  }
  if (typeof value === 'string' && value.trim() === '') {
    return `${fieldName} cannot be empty`
  }
  return null
}

export function validateStringLength(value, min, max, fieldName) {
  if (typeof value !== 'string') return `${fieldName} must be a string`
  if (value.length < min) return `${fieldName} must be at least ${min} characters`
  if (value.length > max) return `${fieldName} must be no more than ${max} characters`
  return null
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return 'Invalid email format'
  return null
}

export function validateTime(timeStr) {
  if (!timeStr) return 'Time is required'
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/
  if (!timeRegex.test(timeStr)) return 'Invalid time format (HH:MM)'
  return null
}

export function validateDate(dateStr) {
  if (!dateStr) return 'Date is required'
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return 'Invalid date'
  return null
}

export function validateNumber(value, min, max, fieldName) {
  const num = Number(value)
  if (isNaN(num)) return `${fieldName} must be a number`
  if (min !== undefined && num < min) return `${fieldName} must be at least ${min}`
  if (max !== undefined && num > max) return `${fieldName} must be no more than ${max}`
  return null
}

export function validatePriority(priority) {
  const validPriorities = ['low', 'medium', 'high', 'urgent']
  if (!validPriorities.includes(priority)) return 'Invalid priority'
  return null
}

export function validateCategory(category, validCategories) {
  if (!validCategories.includes(category)) return 'Invalid category'
  return null
}

export function validateRepeatDays(days) {
  if (!Array.isArray(days)) return 'Repeat days must be an array'
  if (days.length === 0) return 'Select at least one day'
  const validDays = days.every(d => Number.isInteger(d) && d >= 0 && d <= 6)
  if (!validDays) return 'Invalid day values (0-6)'
  return null
}

export function validateVolume(volume) {
  const num = Number(volume)
  if (isNaN(num) || num < 0 || num > 1) return 'Volume must be between 0 and 1'
  return null
}

export function validateForm(formData, rules) {
  const errors = {}
  
  for (const [field, validators] of Object.entries(rules)) {
    const value = formData[field]
    for (const validator of validators) {
      const error = validator(value)
      if (error) {
        errors[field] = error
        break
      }
    }
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export const timeBlockRules = {
  title: [v => validateRequired(v, 'Title'), v => validateStringLength(v, 1, 100, 'Title')],
  startTime: [validateTime],
  endTime: [validateTime],
  category: [v => validateCategory(v, ['study', 'work', 'personal', 'health', 'exercise', 'learning', 'other'])],
  priority: [validatePriority],
  description: [v => v && validateStringLength(v, 0, 500, 'Description')],
}

export const taskRules = {
  title: [v => validateRequired(v, 'Title'), v => validateStringLength(v, 1, 100, 'Title')],
  priority: [validatePriority],
  category: [v => validateCategory(v, ['study', 'work', 'personal', 'health', 'exercise', 'learning', 'other'])],
  dueDate: [v => v && validateDate(v)],
  description: [v => v && validateStringLength(v, 0, 1000, 'Description')],
}

export const alarmRules = {
  time: [validateTime],
  title: [v => validateRequired(v, 'Title'), v => validateStringLength(v, 1, 50, 'Title')],
  repeatDays: [validateRepeatDays],
  volume: [v => v !== undefined && validateVolume(v)],
  snoozeDuration: [v => v !== undefined && validateNumber(v, 1, 60, 'Snooze duration')],
  preAlarmMinutes: [v => v !== undefined && validateNumber(v, 0, 60, 'Pre-alarm minutes')],
}

export const noteRules = {
  title: [v => validateRequired(v, 'Title'), v => validateStringLength(v, 1, 100, 'Title')],
  content: [v => validateStringLength(v, 0, 5000, 'Content')],
  category: [v => validateCategory(v, ['study', 'work', 'personal', 'health', 'exercise', 'learning', 'other'])],
}

export const routineRules = {
  name: [v => validateRequired(v, 'Name'), v => validateStringLength(v, 1, 50, 'Name')],
  time: [validateTime],
  days: [validateRepeatDays],
  tasks: [v => Array.isArray(v) ? null : 'Tasks must be an array'],
}