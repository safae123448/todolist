import { useApp } from '../../contexts/AppContext'
import { Card, CardContent, CardTitle } from '../ui'
import { isToday, isSameDay, addDays, timeToMinutes } from '../../utils/dateHelpers'
import { classNames } from '../../utils/dateHelpers'
import { CATEGORIES } from '../../utils/sampleData'
import { useLanguage } from '../../contexts/LanguageContext'

export function UpcomingActivity() {
  const { state } = useApp()
  const { t, isRTL, formatTime, getDayName, getMonthName } = useLanguage()
  const now = new Date()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()

  const formatBlockTime = (time) => {
    const d = new Date(`${now.toISOString().slice(0, 10)}T${time}:00`)
    return formatTime(d)
  }

  const upcomingBlocks = state.timeBlocks
    .filter(block => {
      const blockDate = new Date(block.date)
      if (isSameDay(blockDate, now)) {
        const end = timeToMinutes(block.endTime)
        return end > currentMinutes && !block.completed
      }
      return blockDate > now && !block.completed
    })
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime()
      const dateB = new Date(b.date).getTime()
      if (dateA !== dateB) return dateA - dateB
      return timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
    })
    .slice(0, 5)
  
  const getCategoryColor = (categoryId) => {
    const cat = CATEGORIES.find(c => c.id === categoryId)
    return cat?.color || '#6B7280'
  }
  
  const getCategoryName = (categoryId) => {
    const cat = CATEGORIES.find(c => c.id === categoryId)
    if (!cat) return categoryId
    const key = `categories.${cat.id}`
    const translated = t(key)
    return translated === key ? cat.name : translated
  }
  
  const getRelativeDate = (date) => {
    const blockDate = new Date(date)
    if (isSameDay(blockDate, now)) return t('common.today')
    if (isSameDay(blockDate, addDays(now, 1))) return t('common.tomorrow')
    return `${getDayName(blockDate, true)}, ${getMonthName(blockDate, true)} ${blockDate.getDate()}`
  }
  
  return (
    <Card className="card-radial">
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('common.upcoming')}</CardTitle>
        
        {upcomingBlocks.length === 0 ? (
          <div className="text-center py-8">
            <svg className="w-12 h-12 mx-auto text-lavender/muted/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-body text-lavender/muted">{t('common.noUpcoming')}</p>
            <p className="text-body-sm text-lavender/muted/50 mt-1">{t('dashboard.addBlocksPlanner')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingBlocks.map((block, index) => {
              const blockDate = new Date(block.date)
              const isTodayBlock = isSameDay(blockDate, now)
              const startMinutes = timeToMinutes(block.startTime)
              const timeUntil = isTodayBlock ? startMinutes - currentMinutes : null
              const categoryColor = getCategoryColor(block.category)
              
              return (
                <div
                  key={block.id}
                  className={classNames(
                    'flex items-start gap-3 p-3 rounded-xl transition-all duration-fast',
                    'hover:bg-purple-primary/10',
                    index === 0 && isTodayBlock && !block.completed && 'bg-purple-primary/10 border border-purple-primary/30 shadow-purple-glow-sm'
                  )}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br" style={{ backgroundColor: `${categoryColor}20` }}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: categoryColor }} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-body font-medium text-white truncate">{block.title}</p>
                      {isTodayBlock && index === 0 && !block.completed && (
                        <span className="text-caption font-medium text-purple-soft bg-purple-primary/20 px-2 py-0.5 rounded-full">{t('common.next')}</span>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span className="text-caption text-lavender/muted flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-purple-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {formatBlockTime(block.startTime)} - {formatBlockTime(block.endTime)}
                      </span>
                      
                      <span className="text-caption text-lavender/muted flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75z" />
                        </svg>
                        {getRelativeDate(block.date)}
                      </span>
                      
                      <span className="text-caption px-2 py-0.5 rounded-full badge-primary" style={{ backgroundColor: `${categoryColor}20`, borderColor: `${categoryColor}40`, color: categoryColor }}>
                        {getCategoryName(block.category)}
                      </span>
                    </div>
                    
                    {block.description && (
                      <p className="mt-1.5 text-body-sm text-lavender/muted truncate">{block.description}</p>
                    )}
                  </div>
                  
                  {timeUntil !== null && timeUntil > 0 && timeUntil <= 60 && (
                    <span className={`flex-shrink-0 text-caption font-mono text-purple-soft ${isRTL ? 'mr-2' : 'ml-2'}`}>
                      {t('common.inMinutes', { n: timeUntil })}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}