import { Card, CardContent, CardTitle, Badge, Button } from '../ui'
import { useLanguage } from '../../contexts/LanguageContext'
import { classNames } from '../../utils/dateHelpers'

export function SessionHistory({ sessions, tasks, onTaskSelect, onClose }) {
  const { t, formatDate, formatTime } = useLanguage()
  const completedSessions = sessions.filter(s => s.completed).slice(0, 20)

  const getTaskName = (taskId) => {
    const task = tasks.find(task => task.id === taskId)
    return task?.title || t('common.noTask')
  }

  const typeColors = {
    pomodoro: 'bg-purple-primary/20 text-purple-soft border-purple-primary/30',
    shortBreak: 'bg-green-500/15 text-green-400 border-green-500/20',
    longBreak: 'bg-purple-neon/20 text-purple-glow border-purple-neon/30',
  }

  if (completedSessions.length === 0) {
    return (
      <Card className="card-radial">
        <CardContent className="pt-0 text-center py-8">
          <svg className="w-12 h-12 mx-auto text-lavender/muted/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-body text-lavender/muted">{t('timer.noSessions')}</p>
          <p className="text-body-sm text-lavender/muted/50 mt-1">{t('common.completeSessionHint')}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="card-radial">
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <CardTitle className="mb-0">{t('timer.sessionHistory')}</CardTitle>
        <Button variant="ghost" size="sm" onClick={onClose}>
          {t('common.close')}
        </Button>
      </div>
      <CardContent className="pt-0">
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {completedSessions.map(session => (
            <div key={session.id} className="flex items-center gap-3 p-3 rounded-xl bg-black/tertiary/80 border border-border/50 hover:border-purple-primary/30 transition-all duration-fast">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(168, 85, 247, 0.15)' }}>
                <span className="text-caption font-medium text-purple-glow">
                  {session.type === 'pomodoro' ? '🍅' : session.type === 'shortBreak' ? '☕' : '🛌'}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="purple" size="sm" className={typeColors[session.type]}>
                    {session.type === 'pomodoro' ? t('timer.work') : session.type === 'shortBreak' ? t('timer.shortBreak') : t('timer.longBreak')}
                  </Badge>
                  <span className="text-body-sm font-mono text-white gradient-text-purple">
                    {Math.floor(session.duration / 60)}:{String(session.duration % 60).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-1 text-body-sm text-lavender/muted">
                  <span>{formatDate(session.startedAt, { month: 'short', day: 'numeric' })}</span>
                  <span>•</span>
                  <span>{formatTime(session.startedAt)}</span>
                  {session.taskId && (
                    <>
                      <span>•</span>
                      <span className="truncate max-w-[150px]">{getTaskName(session.taskId)}</span>
                    </>
                  )}
                </div>
              </div>

              {session.taskId && (
                <Button variant="ghost" size="iconSm" onClick={() => onTaskSelect(session.taskId)} aria-label={t('common.viewTask')}>
                  <svg className="w-4 h-4 text-lavender/muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
