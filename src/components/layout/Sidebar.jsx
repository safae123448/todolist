import { useApp } from '../../contexts/AppContext'
import { useTheme } from '../../contexts/ThemeContext'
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
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75m-18 0v.75c0 .414.336.75.75.75h.75m18-1.5H15a2.25 2.25 0 00-2.25 2.25v11.25m18-11.25a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v11.25m18 0a2.25 2.25 0 01-2.25 2.25H15m3 0h.75c.621 0 1.129.504 1.09 1.124a17.902 17.902 0 01-1.09 1.124h-.75m-1.5-11.25a2.25 2.25 0 002.25-2.25H15a2.25 2.25 0 00-2.25 2.25v.75" />
    </svg>
  )
}

function PlannerIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75zM9.75 9.75v3m3-3v3m-6 4.5h.008v.008H9.75v-.008zM12 18.75h.008v.008H12v-.008zM15 18.75h.008v.008H15v-.008zM5.25 3.75h13.5" />
    </svg>
  )
}

function AudioIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  )
}

function TimerIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912m-6.942 0A6 6 0 1021 14.25" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v-3m0 0l-3-3m3 3l3-3" />
    </svg>
  )
}

function CalendarIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75zM9 12h.008v.008H9v-.008zM12 12h.008v.008H12v-.008zM15 12h.008v.008H15v-.008zM9 15h.008v.008H9v-.008zM12 15h.008v.008H12v-.008zM15 15h.008v.008H15v-.008z" />
    </svg>
  )
}

function TasksIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}

function StatisticsIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75m-18 0v.75c0 .414.336.75.75.75h.75m18-1.5H15a2.25 2.25 0 00-2.25 2.25v11.25m18-11.25a2.25 2.25 0 01-2.25 2.25H15m3 0h.75c.621 0 1.129.504 1.09 1.124a17.902 17.902 0 01-1.09 1.124h-.75m-1.5-11.25a2.25 2.25 0 002.25-2.25H15a2.25 2.25 0 00-2.25 2.25v.75" />
    </svg>
  )
}

function SettingsIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  )
}

export function Sidebar({ isOpen, onClose, currentView, onSetView }) {
  const { state, actions } = useApp()
  const { theme, toggleTheme } = useTheme()
  const { t, isRTL } = useLanguage()
  
  const handleSetView = (view) => {
    if (onSetView) {
      onSetView(view)
    } else {
      actions.setView(view)
    }
  }
  
  const activeView = currentView || state.currentView

  return (
    <aside className={classNames(
      'fixed inset-y-0 z-40 w-64 bg-black-secondary border-border flex flex-col transition-transform duration-normal',
      isRTL ? 'right-0 border-l' : 'left-0 border-r',
      isOpen ? 'translate-x-0' : (isRTL ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0'),
      'backdrop-blur-sm'
    )}>
      <div className="flex items-center justify-between h-16 px-5 border-b border-border/50">
        <span className="text-heading-md font-semibold text-white tracking-tight gradient-text-purple">TimeFlow</span>
      </div>
      
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto" role="navigation" aria-label={t('common.mainNavigation')}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => handleSetView(item.id)}
              className={classNames(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-fast',
                'hover:bg-purple-primary/10 hover:text-white',
                isActive && 'bg-gradient-to-r from-purple-primary/20 to-purple-neon/20 text-white shadow-purple-glow-sm border border-purple-primary/30',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-neon focus-visible:ring-offset-2 focus-visible:ring-offset-black'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className={classNames(
                'w-5 h-5 flex-shrink-0 flex items-center justify-center',
                isActive && 'text-purple-glow'
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <span>{t(item.labelKey)}</span>
            </button>
          )
        })}
      </nav>
      
      <div className="p-4 border-t border-border/50">
        <Button
          variant="ghost"
          fullWidth
          onClick={toggleTheme}
          className="justify-start"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            {theme === 'dark' ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            )}
          </svg>
          <span>{theme === 'dark' ? t('settings.lightMode') : t('settings.darkMode')}</span>
        </Button>
      </div>
    </aside>
  )
}