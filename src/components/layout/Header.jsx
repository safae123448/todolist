import { useApp } from '../../contexts/AppContext'
import { useTheme } from '../../contexts/ThemeContext'
import { useNotifications } from '../../contexts/NotificationContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button, Avatar } from '../ui'
import { classNames } from '../../utils/dateHelpers'

export function Header({ onMenuClick, currentView }) {
  const { state, actions } = useApp()
  const { theme, toggleTheme } = useTheme()
  const { enabled: notificationsEnabled, requestPermission } = useNotifications()
  const { t, isRTL, formatDate } = useLanguage()
  
  const viewTitles = {
    dashboard: 'navigation.dashboard',
    planner: 'navigation.planner',
    audio: 'navigation.audio',
    timer: 'navigation.timer',
    calendar: 'navigation.calendar',
    tasks: 'navigation.tasks',
    statistics: 'navigation.statistics',
    settings: 'navigation.settings',
  }
  
  const today = formatDate(new Date(), { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const activeView = currentView || state.currentView
  
  return (
    <header className={classNames('fixed top-0 right-0 left-0 z-30 h-16 bg-black-secondary/80 backdrop-blur-sm border-b border-border/50', isRTL ? 'lg:right-64' : 'lg:left-64')}>
      <div className="h-full px-4 lg:px-6 flex items-center justify-between">
        <div className="flex-1 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            aria-label={t('common.openMenu')}
            className="text-lavender hover:text-white hover:bg-purple-primary/10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </Button>
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-center">
          <h1 className="text-heading-md font-semibold text-white truncate gradient-text-purple">
            {viewTitles[activeView] ? t(viewTitles[activeView]) : 'TimeFlow'}
          </h1>
        </div>
        
        <div className="flex items-center gap-2 lg:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('settings.lightMode') : t('settings.darkMode')}
            className="lg:hidden"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              {theme === 'dark' ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              )}
            </svg>
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={!notificationsEnabled ? requestPermission : undefined}
            aria-label={notificationsEnabled ? t('common.notificationsEnabled') : t('common.enableNotifications')}
            className={classNames('relative', !notificationsEnabled && 'text-purple-neon')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.53A8.967 8.967 0 0118 9.75v-.75c0-.414.336-.75.75-.75h4.5a.75.75 0 01.75.75v.75c0 2.581-.929 4.982-2.4 6.75a8.917 8.917 0 01-1.5.695m-2.25 2.25c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.415c.762-1.861 2.438-3.49 4.5-3.49 2.237 0 4.06 1.842 4.275 4.138a.75.75 0 01-.507 1.202c-.313.034-.626.05-.94.05-2.475 0-4.773-.91-6.488-2.375m.03 3.527c-.621 0-1.129.504 1.09 1.124a17.834 17.834 0 004.095 7.368" />
            </svg>
            {!notificationsEnabled && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-purple-neon rounded-full animate-pulse-purple" />
            )}
          </Button>
          
          <Avatar
            name="User"
            size="sm"
            status="online"
            className="lg:hidden"
          />
        </div>
      </div>
      
      <div className="hidden lg:block px-4 lg:px-6 py-2 border-t border-border/50">
        <p className="text-body-sm text-lavender">
          {today}
        </p>
      </div>
    </header>
  )
}