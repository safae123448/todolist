import { useState, useCallback, useRef, useEffect } from 'react'
import { generateId } from '../utils/dateHelpers'

export const TIMER_TYPES = {
  POMODORO: 'pomodoro',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak',
}

const DEFAULT_DURATIONS = {
  [TIMER_TYPES.POMODORO]: 25 * 60,
  [TIMER_TYPES.SHORT_BREAK]: 5 * 60,
  [TIMER_TYPES.LONG_BREAK]: 15 * 60,
}

export function useTimer(initialSettings = {}) {
  const [timerType, setTimerType] = useState(initialSettings.timerType || TIMER_TYPES.POMODORO)
  const [timeRemaining, setTimeRemaining] = useState(initialSettings.duration || DEFAULT_DURATIONS[TIMER_TYPES.POMODORO])
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)
  const [totalFocusTime, setTotalFocusTime] = useState(0)
  const [sessions, setSessions] = useState([])
  const [currentSessionId, setCurrentSessionId] = useState(null)
  
  const intervalRef = useRef(null)
  const startTimeRef = useRef(null)
  const pausedTimeRef = useRef(0)
  
  const durations = {
    ...DEFAULT_DURATIONS,
    ...initialSettings.durations,
  }

  const resetTimer = useCallback(() => {
    setIsRunning(false)
    setIsPaused(false)
    setTimeRemaining(durations[timerType])
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    startTimeRef.current = null
    pausedTimeRef.current = 0
  }, [timerType, durations])

  const switchTimerType = useCallback((type) => {
    setTimerType(type)
    setTimeRemaining(durations[type])
    setIsRunning(false)
    setIsPaused(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    startTimeRef.current = null
    pausedTimeRef.current = 0
  }, [durations])

  const startTimer = useCallback(() => {
    if (isRunning) return
    
    setIsRunning(true)
    setIsPaused(false)
    startTimeRef.current = Date.now() - pausedTimeRef.current
    
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const remaining = Math.max(0, timeRemaining - Math.floor(elapsed / 1000))
      setTimeRemaining(remaining)
      
      if (remaining <= 0) {
        completeTimer()
      }
    }, 1000)
  }, [isRunning, timeRemaining])

  const pauseTimer = useCallback(() => {
    if (!isRunning || isPaused) return
    
    setIsPaused(true)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    pausedTimeRef.current = Date.now() - startTimeRef.current
  }, [isRunning, isPaused])

  const resumeTimer = useCallback(() => {
    if (!isRunning || !isPaused) return
    
    setIsPaused(false)
    startTimeRef.current = Date.now() - pausedTimeRef.current
    
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const remaining = Math.max(0, timeRemaining - Math.floor(elapsed / 1000))
      setTimeRemaining(remaining)
      
      if (remaining <= 0) {
        completeTimer()
      }
    }, 1000)
  }, [isRunning, isPaused, timeRemaining])

  const completeTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    const session = {
      id: generateId(),
      type: timerType,
      duration: durations[timerType],
      completed: true,
      startedAt: new Date(Date.now() - durations[timerType] * 1000).toISOString(),
      completedAt: new Date().toISOString(),
    }
    
    setSessions(prev => [session, ...prev].slice(0, 100))
    setCompletedSessions(prev => prev + 1)
    
    if (timerType === TIMER_TYPES.POMODORO) {
      setTotalFocusTime(prev => prev + durations[timerType])
    }
    
    setIsRunning(false)
    setIsPaused(false)
    setTimeRemaining(durations[timerType])
    startTimeRef.current = null
    pausedTimeRef.current = 0
    setCurrentSessionId(null)
    
    return session
  }, [timerType, durations])

  const skipTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    const session = {
      id: generateId(),
      type: timerType,
      duration: durations[timerType] - timeRemaining,
      completed: false,
      skipped: true,
      startedAt: new Date(Date.now() - (durations[timerType] - timeRemaining) * 1000).toISOString(),
      completedAt: new Date().toISOString(),
    }
    
    setSessions(prev => [session, ...prev].slice(0, 100))
    setIsRunning(false)
    setIsPaused(false)
    setTimeRemaining(durations[timerType])
    startTimeRef.current = null
    pausedTimeRef.current = 0
    setCurrentSessionId(null)
  }, [timerType, durations, timeRemaining])

  const setCustomDuration = useCallback((type, seconds) => {
    const newDurations = { ...durations, [type]: seconds }
    if (type === timerType && !isRunning) {
      setTimeRemaining(seconds)
    }
  }, [timerType, durations, isRunning])

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }, [])

  const progress = durations[timerType] > 0 ? 1 - timeRemaining / durations[timerType] : 0

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return {
    timerType,
    timeRemaining,
    isRunning,
    isPaused,
    completedSessions,
    totalFocusTime,
    sessions,
    currentSessionId,
    durations,
    progress,
    resetTimer,
    switchTimerType,
    startTimer,
    pauseTimer,
    resumeTimer,
    completeTimer,
    skipTimer,
    setCustomDuration,
    formatTime,
    TIMER_TYPES,
  }
}