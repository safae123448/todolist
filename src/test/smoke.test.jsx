import { render } from '@testing-library/react'
import { vi } from 'vitest'
vi.mock('react-chartjs-2', () => ({
  Bar: () => null,
  Line: () => null,
  Doughnut: () => null,
}))
import { ThemeProvider } from '../contexts/ThemeContext'
import { LanguageProvider } from '../contexts/LanguageContext'
import { AppProvider } from '../contexts/AppContext'
import { AudioProvider } from '../contexts/AudioContext'
import { NotificationProvider } from '../contexts/NotificationContext'
import { DailyPlanner } from '../components/planner/DailyPlanner'
import { Calendar } from '../components/calendar/Calendar'
import { AudioStudio } from '../components/audio/AudioStudio'
import { FocusTimer } from '../components/timer/FocusTimer'
import { Statistics } from '../components/statistics/Statistics'
import { Settings } from '../components/settings/Settings'
import { Dashboard } from '../components/dashboard/Dashboard'

function Wrapper({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <NotificationProvider>
          <AudioProvider>
            <AppProvider>{children}</AppProvider>
          </AudioProvider>
        </NotificationProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

describe('page render smoke tests', () => {
  it('Dashboard renders', () => { render(<Dashboard />, { wrapper: Wrapper }) })
  it('DailyPlanner renders', () => { render(<DailyPlanner />, { wrapper: Wrapper }) })
  it('Calendar renders', () => { render(<Calendar />, { wrapper: Wrapper }) })
  it('AudioStudio renders', () => { render(<AudioStudio />, { wrapper: Wrapper }) })
  it('FocusTimer renders', () => { render(<FocusTimer />, { wrapper: Wrapper }) })
  it('Statistics renders', () => { render(<Statistics />, { wrapper: Wrapper }) })
  it('Settings renders', () => { render(<Settings />, { wrapper: Wrapper }) })
})