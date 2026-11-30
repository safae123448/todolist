import { useApp } from '../../contexts/AppContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../ui'
import { classNames } from '../../utils/dateHelpers'

const NAV_ITEMS = [
  { id: 'dashboard', labelKey: 'navigation.dashboard', icon: DashboardIcon },
  { id: 'planner', labelKey: 'navigation.planner', icon: PlannerIcon },
  { id: 'audio', labelKey: 'navigation.audio', icon: AudioIcon },
  { id: 'timer', labelKey: 'navigation.timer', icon: TimerIcon },
  { id: 'calendar', labelKey: 'navigation.calendar', icon: CalendarIcon },
  { id: 'tasks', labelKey: 'navigation.tasks', icon: TasksIcon },
  { id: 'statistics', labelKey: 'navigation.statistics', icon: StatisticsIcon },
  { id: 'settings', labelKey: 'navigation.settings', icon: SettingsIcon },
]

function DashboardIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75m-18 0v.75c0 .414.336.75.75.75h.75m18-1.5H15a2.25 2.25 0 00-2.25 2.25v11.25m18-11.25a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v11.25m18 0a2.25 2.25 0 01-2.25 2.25H15m3 0h.75c.621 0 1.129.504 1.09 1.124a17.902 17.902 0 01-1.09 1.124h-.75m-1.5-11.25a2.25 2.25 0 002.25-2.25H15a2.25 2.25 0 00-2.25 2.25v.75" /></svg>
}
function PlannerIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75zM9.75 9.75v3m3-3v3m-6 4.5h.008v.008H9.75v-.008zM12 18.75h.008v.008H12v-.008zM15 18.75h.008v.008H15v-.008zM5.25 3.75h13.5" /></svg>
}
function AudioIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" /></svg>
}
function TimerIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912m-6.942 0A6 6 0 1021 14.25" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v-3m0 0l-3-3m3 3l3-3" /></svg>
}
function CalendarIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75zM9 12h.008v.008H9v-.008zM12 12h.008v.008H12v-.008zM15 12h.008v.008H15v-.008zM9 15h.008v.008H9v-.008zM12 15h.008v.008H12v-.008zM15 15h.008v.008H15v-.008z" /></svg>
}
function TasksIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
}
function StatisticsIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75m-18 0v.75c0 .414.336.75.75.75h.75m18-1.5H15a2.25 2.25 0 00-2.25 2.25v11.25m18-11.25a2.25 2.25 0 00-2.25 2.25H6.75a2.25 2.25 0 00-2.25 2.25v11.25m18 0a2.25 2.25 0 01-2.25 2.25H15m3 0h.75c.621 0 1.129.504 1.09 1.124a17.902 17.902 0 01-1.09 1.124h-.75m-1.5-11.25a2.25 2.25 0 002.25-2.25H15a2.25 2.25 0 00-2.25 2.25v.75" /></svg>
}
function SettingsIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
}

export function MobileNav({ currentView, onNavigate }) {
  const { actions } = useApp()
  const { t } = useLanguage()
  
  const handleNavigate = (view) => {
    actions.setView(view)
    onNavigate?.(view)
  }
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-black-secondary/90 backdrop-blur-sm border-t border-border/50" role="navigation" aria-label={t('common.mobileNavigation')}>
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.id
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={classNames(
                'flex flex-col items-center gap-1 px-2 py-2 rounded-xl transition-all duration-fast',
                isActive ? 'text-purple-glow bg-purple-primary/15' : 'text-lavender/muted hover:text-white hover:bg-purple-primary/10',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-neon focus-visible:ring-offset-2 focus-visible:ring-offset-black'
              )}
              aria-current={isActive ? 'page' : undefined}
              aria-label={t(item.labelKey)}
            >
              <div className={classNames('w-5 h-5 flex items-center justify-center', isActive && 'text-purple-neon')}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-caption font-medium">{t(item.labelKey)}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}