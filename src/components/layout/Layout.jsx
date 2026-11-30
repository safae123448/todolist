import { useState, useEffect, useCallback, useMemo } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { Dashboard } from '../dashboard/Dashboard'
import { DailyPlanner as Planner } from '../planner/DailyPlanner'
import { AudioStudio } from '../audio/AudioStudio'
import { FocusTimer } from '../timer/FocusTimer'
import { Calendar } from '../calendar/Calendar'
import { TaskManager as Tasks } from '../tasks/TaskManager'
import { Statistics } from '../statistics/Statistics'
import { Settings } from '../settings/Settings'
import { useApp } from '../../contexts/AppContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { classNames } from '../../utils/dateHelpers'

export function Layout() {
  const { state, actions } = useApp()
  const { isRTL, t } = useLanguage()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  
  const viewComponents = useMemo(() => ({
    dashboard: Dashboard,
    planner: Planner,
    audio: AudioStudio,
    timer: FocusTimer,
    calendar: Calendar,
    tasks: Tasks,
    statistics: Statistics,
    settings: Settings,
  }), [])

  const CurrentView = viewComponents[state.currentView] || Dashboard

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false)
      }
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleSetView = useCallback((view) => {
    actions.setView(view)
    setSidebarOpen(false)
  }, [actions])

  return (
    <div className="min-h-screen bg-black relative">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-primary/10 via-transparent to-purple-neon/5 rounded-full blur-3xl -translate-y-1/3" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-purple-neon/5 via-transparent to-transparent rounded-full blur-3xl translate-y-1/3" />
      </div>
      
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentView={state.currentView}
        onSetView={handleSetView}
      />
      
      <Header
        onMenuClick={() => setSidebarOpen(true)}
        currentView={state.currentView}
      />
      
      <main className={classNames(
        'pt-16 min-h-screen transition-all duration-normal relative z-10',
        isRTL ? 'lg:pr-64 lg:mr-0' : 'lg:pl-64 lg:ml-0',
        isMobile && !sidebarOpen && 'lg:pr-0 lg:pl-0'
      )}>
        <div className="p-4 lg:p-6 max-w-full mx-auto">
          <CurrentView />
        </div>
      </main>
      
      {isMobile && (
        <>
          <div
            className={classNames(
              'fixed inset-0 z-30 bg-black/70 backdrop-blur-sm transition-opacity duration-fast lg:hidden',
              sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          
          <aside
            className={classNames(
              'fixed inset-y-0 left-0 z-40 w-64 bg-black-secondary border-r border-border/50 transform transition-transform duration-normal lg:hidden backdrop-blur-sm',
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            )}
            aria-label={t('common.sidebar')}
          >
            <Sidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              currentView={state.currentView}
              onSetView={handleSetView}
            />
          </aside>
          
          <MobileNav currentView={state.currentView} onNavigate={(view) => {
            handleSetView(view)
          }} />
        </>
      )}
    </div>
  )
}