const STORAGE_KEYS = {
  TIME_BLOCKS: 'timeflow_time_blocks',
  ALARMS: 'timeflow_alarms',
  CUSTOM_SOUNDS: 'timeflow_custom_sounds',
  TASKS: 'timeflow_tasks',
  TIMER_SESSIONS: 'timeflow_timer_sessions',
  SETTINGS: 'timeflow_settings',
  NOTES: 'timeflow_notes',
  ROUTINES: 'timeflow_routines',
  RECURRING_TASKS: 'timeflow_recurring_tasks',
}

const DEFAULT_SETTINGS = {
  theme: 'dark',
  soundEnabled: true,
  masterVolume: 0.7,
  notificationsEnabled: true,
  alarmVolume: 0.8,
  timerVolume: 0.6,
  snoozeDuration: 5,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  dailyGoal: 8,
  weekStartsOn: 0,
  timeFormat: '24h',
  language: 'en',
}

export function getStorage(key) {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error)
    return null
  }
}

export function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error)
    return false
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error)
    return false
  }
}

export function getAllData() {
  return {
    timeBlocks: getStorage(STORAGE_KEYS.TIME_BLOCKS) || [],
    alarms: getStorage(STORAGE_KEYS.ALARMS) || [],
    customSounds: getStorage(STORAGE_KEYS.CUSTOM_SOUNDS) || [],
    tasks: getStorage(STORAGE_KEYS.TASKS) || [],
    timerSessions: getStorage(STORAGE_KEYS.TIMER_SESSIONS) || [],
    settings: getStorage(STORAGE_KEYS.SETTINGS) || DEFAULT_SETTINGS,
    notes: getStorage(STORAGE_KEYS.NOTES) || [],
    routines: getStorage(STORAGE_KEYS.ROUTINES) || [],
    recurringTasks: getStorage(STORAGE_KEYS.RECURRING_TASKS) || [],
  }
}

export function saveAllData(data) {
  const keyMap = {
    timeBlocks: STORAGE_KEYS.TIME_BLOCKS,
    alarms: STORAGE_KEYS.ALARMS,
    customSounds: STORAGE_KEYS.CUSTOM_SOUNDS,
    tasks: STORAGE_KEYS.TASKS,
    timerSessions: STORAGE_KEYS.TIMER_SESSIONS,
    settings: STORAGE_KEYS.SETTINGS,
    notes: STORAGE_KEYS.NOTES,
    routines: STORAGE_KEYS.ROUTINES,
    recurringTasks: STORAGE_KEYS.RECURRING_TASKS,
  }
  Object.entries(data).forEach(([key, value]) => {
    const storageKey = keyMap[key] || STORAGE_KEYS[key.toUpperCase()]
    if (storageKey) {
      setStorage(storageKey, value)
    }
  })
}

export function clearAllData() {
  Object.values(STORAGE_KEYS).forEach(key => removeStorage(key))
}

export function exportData() {
  const data = getAllData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `timeflow-backup-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function importData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        saveAllData(data)
        resolve(data)
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}

export { STORAGE_KEYS, DEFAULT_SETTINGS }