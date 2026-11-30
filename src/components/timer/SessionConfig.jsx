import { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent, CardTitle, Button, Slider } from '../ui'
import { classNames } from '../../utils/dateHelpers'

export function SessionConfig({ durations, onChange, onClose }) {
  const { t } = useLanguage()
  const [localDurations, setLocalDurations] = useState(durations)

  useEffect(() => {
    setLocalDurations(durations)
  }, [durations])

  const handleChange = (type, value) => {
    const seconds = parseInt(value) * 60
    setLocalDurations(prev => ({ ...prev, [type]: seconds }))
    onChange(type, seconds)
  }

  const typeLabel = (type) => {
    if (type === 'pomodoro') return t('timer.work')
    if (type === 'shortBreak') return t('timer.shortBreak')
    return t('timer.longBreak')
  }

  return (
    <Card className="card-radial mt-4">
      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-4">
          <CardTitle className="mb-0">{t('common.sessionDurations')}</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label={t('common.close')}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
        </div>

        <div className="space-y-4">
          {Object.entries(localDurations).map(([type, seconds]) => (
            <div key={type} className="p-3 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-2">
                <label className="text-body-sm font-medium text-lavender capitalize">
                  {typeLabel(type)}
                </label>
                <span className="text-body font-mono text-white gradient-text-purple">
                  {Math.floor(seconds / 60)} {t('common.minShort')}
                </span>
              </div>
              <Slider
                min={1}
                max={type === 'pomodoro' ? 60 : 30}
                step={1}
                value={Math.floor(seconds / 60)}
                onChange={(v) => handleChange(type, v)}
                valueFormat={(v) => `${v} ${t('common.minShort')}`}
                showValue={false}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
