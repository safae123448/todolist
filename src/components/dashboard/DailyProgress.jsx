import { useApp } from '../../contexts/AppContext'
import { Card, CardContent, CardTitle } from '../ui'
import { isToday, timeToMinutes } from '../../utils/dateHelpers'
import { classNames } from '../../utils/dateHelpers'
import { useLanguage } from '../../contexts/LanguageContext'

const CATEGORIES = [
  { id: 'work', name: 'Work', color: '#3B82F6' },
  { id: 'personal', name: 'Personal', color: '#10B981' },
  { id: 'health', name: 'Health', color: '#EF4444' },
  { id: 'learning', name: 'Learning', color: '#8B5CF6' },
  { id: 'finance', name: 'Finance', color: '#F59E0B' },
  { id: 'social', name: 'Social', color: '#EC4899' },
  { id: 'creative', name: 'Creative', color: '#06B6D4' },
  { id: 'other', name: 'Other', color: '#6B7280' },
]

export function DailyProgress() {
  const { state } = useApp()
  const { t, formatTime } = useLanguage()
  const today = new Date()

  const formatBlockTime = (time) => {
    const d = new Date(`${today.toISOString().slice(0, 10)}T${time}:00`)
    return formatTime(d)
  }

  const categoryName = (cat) => {
    const key = `categories.${cat.id}`
    const translated = t(key)
    return translated === key ? cat.name : translated
  }

  const todaysBlocks = state.timeBlocks.filter(block => isToday(block.date))
  const completedBlocks = todaysBlocks.filter(b => b.completed)
  const totalMinutes = todaysBlocks.reduce((sum, b) => sum + (timeToMinutes(b.endTime) - timeToMinutes(b.startTime)), 0)
  const completedMinutes = completedBlocks.reduce((sum, b) => sum + (timeToMinutes(b.endTime) - timeToMinutes(b.startTime)), 0)
  const progress = totalMinutes > 0 ? (completedMinutes / totalMinutes) * 100 : 0
  
  const categoryBreakdown = CATEGORIES.map(cat => {
    const catBlocks = todaysBlocks.filter(b => b.category === cat.id)
    const catCompleted = catBlocks.filter(b => b.completed)
    const catTotal = catBlocks.reduce((sum, b) => sum + (timeToMinutes(b.endTime) - timeToMinutes(b.startTime)), 0)
    const catDone = catCompleted.reduce((sum, b) => sum + (timeToMinutes(b.endTime) - timeToMinutes(b.startTime)), 0)
    return { ...cat, total: catTotal, completed: catDone, count: catBlocks.length }
  }).filter(c => c.total > 0)
  
  const now = new Date()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  const currentBlock = todaysBlocks.find(b => {
    const start = timeToMinutes(b.startTime)
    const end = timeToMinutes(b.endTime)
    return currentMinutes >= start && currentMinutes < end && !b.completed
  })
  
  return (
    <Card className="card-radial">
      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-5">
          <CardTitle>{t('dashboard.dailyProgress')}</CardTitle>
          <span className="text-body-sm font-mono text-white gradient-text-purple">{Math.round(progress)}%</span>
        </div>
        
        <div className="h-2 bg-black/tertiary rounded-full overflow-hidden mb-6 relative">
          <div
            className="h-full bg-gradient-to-r from-purple-primary to-purple-neon rounded-full transition-all duration-slow ease-out-expo shadow-purple-glow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{completedMinutes}</p>
            <p className="text-caption text-lavender/muted mt-1">{t('dashboard.completed')}</p>
          </div>
          <div className="text-center p-3 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{totalMinutes}</p>
            <p className="text-caption text-lavender/muted mt-1">{t('common.total')}</p>
          </div>
          <div className="text-center p-3 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm">
            <p className="text-display-sm font-display font-semibold text-white tabular-nums gradient-text">{todaysBlocks.length}</p>
            <p className="text-caption text-lavender/muted mt-1">{t('common.blocks')}</p>
          </div>
        </div>
        
        {currentBlock && (
          <div className="mb-6 p-4 bg-black/tertiary/80 rounded-xl border border-purple-primary/30 backdrop-blur-sm shadow-purple-glow-sm animate-slide-up">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-neon animate-pulse-purple shadow-purple-glow" />
              <div className="flex-1">
                <p className="text-body-sm font-medium text-white">{currentBlock.title}</p>
                <p className="text-caption text-lavender">
                  {formatBlockTime(currentBlock.startTime)} - {formatBlockTime(currentBlock.endTime)}
                </p>
              </div>
              <span className="text-caption font-mono text-purple-soft">{t('common.now')}</span>
            </div>
          </div>
        )}
        
        <div>
          <p className="text-body-sm font-medium text-lavender mb-3">{t('common.byCategory')}</p>
          <div className="space-y-3">
            {categoryBreakdown.map(cat => (
              <div key={cat.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-body-sm text-white">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    {categoryName(cat)}
                  </span>
                  <span className="text-caption font-mono text-lavender/muted">
                    {Math.round(cat.total > 0 ? (cat.completed / cat.total) * 100 : 0)}%
                  </span>
                </div>
                <div className="h-1.5 bg-black/tertiary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-slow bg-gradient-to-r from-purple-primary to-purple-neon shadow-purple-glow-sm"
                    style={{ 
                      width: `${cat.total > 0 ? (cat.completed / cat.total) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
            {categoryBreakdown.length === 0 && (
              <p className="text-body text-lavender/muted text-center py-4">{t('dashboard.noActivitiesToday')}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}