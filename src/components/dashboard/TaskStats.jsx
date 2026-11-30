import { useApp } from '../../contexts/AppContext'
import { Card, CardContent, CardTitle, Badge } from '../ui'
import { classNames } from '../../utils/dateHelpers'
import { useLanguage } from '../../contexts/LanguageContext'

export function TaskStats() {
  const { state } = useApp()
  const { t } = useLanguage()
  
  const totalTasks = state.tasks.length
  const completedTasks = state.tasks.filter(t => t.completed).length
  const pendingTasks = totalTasks - completedTasks
  const overdueTasks = state.tasks.filter(t => 
    t.dueDate && !t.completed && new Date(t.dueDate) < new Date()
  ).length
  
  const priorityCounts = {
    urgent: state.tasks.filter(t => t.priority === 'urgent' && !t.completed).length,
    high: state.tasks.filter(t => t.priority === 'high' && !t.completed).length,
    medium: state.tasks.filter(t => t.priority === 'medium' && !t.completed).length,
    low: state.tasks.filter(t => t.priority === 'low' && !t.completed).length,
  }
  
  const totalSessions = state.timerSessions.length
  const completedSessions = state.timerSessions.filter(s => s.completed).length
  const focusMinutes = state.timerSessions
    .filter(s => s.type === 'pomodoro' && s.completed)
    .reduce((sum, s) => sum + s.duration, 0)
  const focusHours = (focusMinutes / 60).toFixed(1)
  
  return (
    <Card className="card-radial">
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('dashboard.taskStats')}</CardTitle>
        
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="p-4 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{completedTasks}</p>
            <p className="text-caption text-lavender/muted mt-1">{t('dashboard.completed')}</p>
          </div>
          <div className="p-4 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{pendingTasks}</p>
            <p className="text-caption text-lavender/muted mt-1">{t('dashboard.pending')}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="p-4 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{focusHours}h</p>
            <p className="text-caption text-lavender/muted mt-1">{t('dashboard.focusTime')}</p>
          </div>
          <div className="p-4 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{completedSessions}</p>
            <p className="text-caption text-lavender/muted mt-1">{t('dashboard.sessions')}</p>
          </div>
        </div>
        
        <div className="space-y-3 mb-5">
          <p className="text-body-sm font-medium text-lavender">{t('dashboard.byPriority')}</p>
          <div className="flex flex-wrap gap-2">
            {priorityCounts.urgent > 0 && (
              <Badge variant="danger" dot dotColor="bg-red-500">
                {t('priorities.urgent')}: {priorityCounts.urgent}
              </Badge>
            )}
            {priorityCounts.high > 0 && (
              <Badge variant="warning" dot dotColor="bg-yellow-500">
                {t('priorities.high')}: {priorityCounts.high}
              </Badge>
            )}
            {priorityCounts.medium > 0 && (
              <Badge variant="info" dot dotColor="bg-blue-500">
                {t('priorities.medium')}: {priorityCounts.medium}
              </Badge>
            )}
            {priorityCounts.low > 0 && (
              <Badge variant="default" dot dotColor="bg-purple-primary">
                {t('priorities.low')}: {priorityCounts.low}
              </Badge>
            )}
            {Object.values(priorityCounts).every(v => v === 0) && (
              <Badge variant="outline">{t('statistics.noPending')}</Badge>
            )}
          </div>
        </div>
        
        {overdueTasks > 0 && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <span className="text-body-sm text-red-300">
                {t('common.overdueTasks', { n: overdueTasks })}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}