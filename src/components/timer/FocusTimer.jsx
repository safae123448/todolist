import { useState, useEffect, useCallback } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useAudio } from '../../contexts/AudioContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTimer } from '../../hooks/useTimer'
import { Card, CardContent, CardTitle, Button, Slider, Badge, Select } from '../ui'
import { SessionHistory } from './SessionHistory'
import { SessionConfig } from './SessionConfig'
import { classNames } from '../../utils/dateHelpers'
import { TIMER_TYPES } from '../../hooks/useTimer'

export function FocusTimer() {
  const { state, actions } = useApp()
  const { playSound, masterVolume } = useAudio()
  const { t, isRTL } = useLanguage()
  const {
    timerType,
    timeRemaining,
    isRunning,
    isPaused,
    completedSessions,
    totalFocusTime,
    sessions,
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
  } = useTimer({
    durations: {
      pomodoro: state.settings.pomodoroDuration || 25 * 60,
      shortBreak: state.settings.shortBreakDuration || 5 * 60,
      longBreak: state.settings.longBreakDuration || 15 * 60,
    },
  })

  const [showConfig, setShowConfig] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState(null)

  const handleComplete = useCallback(() => {
    const session = completeTimer()
    if (session) {
      actions.addTimerSession(session)
      playSound('timer_complete', { volume: 0.5 })
    }
  }, [completeTimer, actions, playSound])

  const handleStart = useCallback(() => {
    if (isPaused) {
      resumeTimer()
    } else {
      startTimer()
    }
  }, [isPaused, startTimer, resumeTimer])

  const handlePause = useCallback(() => {
    pauseTimer()
  }, [pauseTimer])

  const handleSkip = useCallback(() => {
    skipTimer()
  }, [skipTimer])

  const handleReset = useCallback(() => {
    resetTimer()
  }, [resetTimer])

  const focusHours = (totalFocusTime / 3600).toFixed(1)

  const modeLabel = (type) => {
    if (type === 'pomodoro') return t('timer.work')
    if (type === 'shortBreak') return t('timer.shortBreak')
    return t('timer.longBreak')
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={`flex flex-col ${isRTL ? 'lg:flex-row-reverse' : 'lg:flex-row'} lg:items-center lg:justify-between gap-4`}>
        <div>
          <h1 className="text-heading-lg font-semibold text-white gradient-text-purple">{t('timer.title')}</h1>
          <p className="text-body-sm text-lavender mt-1">
            {t('common.pomodoroSubtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => setShowHistory(true)}>
            {t('timer.sessionHistory')}
          </Button>
          <Button variant="secondary" onClick={() => setShowConfig(true)}>
            {t('timer.settings')}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <Card className="card-radial">
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2 mb-6">
                {Object.entries(TIMER_TYPES).map(([key, type]) => (
                  <button
                    key={type}
                    onClick={() => switchTimerType(type)}
                    className={classNames(
                      'px-4 py-2 rounded-xl text-body-sm font-medium transition-all border',
                      timerType === type
                        ? 'bg-gradient-to-r from-purple-primary to-purple-neon text-white border-transparent shadow-purple-glow-sm'
                        : 'bg-black/tertiary text-lavender border-border hover:border-purple-primary/50 hover:text-white'
                    )}
                  >
                    {modeLabel(key)}
                  </button>
                ))}
              </div>

              <div className="relative mx-auto max-w-xs mb-8">
                <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(168, 85, 247, 0.15)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#timerGradient)"
                    strokeWidth="8"
                    strokeDasharray={283}
                    strokeDashoffset={283 * (1 - progress)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-linear"
                    filter="drop-shadow(0 0 12px rgba(168, 85, 247, 0.6))"
                  />
                  <defs>
                    <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9147E8" />
                      <stop offset="50%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#C084FC" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-display-xl font-display font-light text-white tabular-nums gradient-text">
                    {formatTime(timeRemaining)}
                  </p>
                  <p className="text-body-sm text-lavender mt-1 capitalize">{modeLabel(timerType)}</p>
                </div>
              </div>

              <div className="flex justify-center gap-3 mb-6">
                {!isRunning && !isPaused ? (
                  <Button size="lg" variant="primary" onClick={handleStart} leftIcon={<PlayIcon className="w-5 h-5" />} className="px-8">
                    {t('timer.start')}
                  </Button>
                ) : isRunning ? (
                  <Button size="lg" variant="secondary" onClick={handlePause} leftIcon={<PauseIcon className="w-5 h-5" />} className="px-8">
                    {t('timer.pause')}
                  </Button>
                ) : (
                  <Button size="lg" variant="primary" onClick={handleStart} leftIcon={<PlayIcon className="w-5 h-5" />} className="px-8">
                    {t('timer.resume')}
                  </Button>
                )}

                <Button size="lg" variant="ghost" onClick={handleSkip} leftIcon={<SkipIcon className="w-5 h-5" />}>
                  {t('timer.skip')}
                </Button>

                <Button size="lg" variant="ghost" onClick={handleReset} leftIcon={<ResetIcon className="w-5 h-5" />}>
                  {t('timer.reset')}
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
                <div className="text-center">
                  <p className="text-heading-md font-display font-semibold text-white tabular-nums gradient-text">{completedSessions}</p>
                  <p className="text-caption text-lavender/muted">{t('timer.sessionsCompleted')}</p>
                </div>
                <div className="text-center border-x border-border/50">
                  <p className="text-heading-md font-display font-semibold text-white tabular-nums gradient-text">{focusHours}{t('common.hourShort')}</p>
                  <p className="text-caption text-lavender/muted">{t('timer.focusTime')}</p>
                </div>
                <div className="text-center">
                  <p className="text-heading-md font-display font-semibold text-white tabular-nums gradient-text">{sessions.filter(s => s.type === 'pomodoro' && s.completed).length}</p>
                  <p className="text-caption text-lavender/muted">{t('common.pomodoros')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="card-radial">
            <CardContent className="pt-0">
              <CardTitle className="mb-4">{t('common.quickStats')}</CardTitle>

              <div className="space-y-3 mb-5">
                <div className="p-3 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm text-lavender">{t('common.dailyGoal')}</span>
                    <span className="text-body font-mono font-medium text-white gradient-text-purple">{state.settings.dailyGoal || 8}</span>
                  </div>
                  <div className="h-1.5 bg-black/tertiary rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-gradient-to-r from-purple-primary to-purple-neon rounded-full shadow-purple-glow-sm"
                      style={{ width: `${Math.min((completedSessions * durations.pomodoro / 60) / (state.settings.dailyGoal || 8) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="p-3 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm text-lavender">{t('statistics.thisWeek')}</span>
                    <span className="text-body font-mono font-medium text-white gradient-text">
                      {sessions.filter(s => {
                        const sessionDate = new Date(s.startedAt)
                        const weekStart = new Date()
                        weekStart.setDate(weekStart.getDate() - weekStart.getDay())
                        return sessionDate >= weekStart && s.completed
                      }).length}
                    </span>
                  </div>
                </div>
              </div>

              <SessionConfig
                durations={durations}
                onChange={setCustomDuration}
                onClose={() => setShowConfig(false)}
              />
            </CardContent>
          </Card>

          <SessionHistory
            sessions={sessions}
            tasks={state.tasks}
            onTaskSelect={setSelectedTaskId}
            onClose={() => setShowHistory(false)}
          />
        </div>
      </div>
    </div>
  )
}

function PlayIcon({ className }) {
  return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7-11-7z" /></svg>
}
function PauseIcon({ className }) {
  return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
}
function SkipIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12l7.5-7.5M21 19.5L13.5 12l7.5-7.5" /></svg>
}
function ResetIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
}
