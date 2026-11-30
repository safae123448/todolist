import { useApp } from '../../contexts/AppContext'
import { Card, CardContent, CardTitle } from '../ui'
import { WelcomeSection } from './WelcomeSection'
import { DailyProgress } from './DailyProgress'
import { UpcomingActivity } from './UpcomingActivity'
import { TaskStats } from './TaskStats'
import { QuickActions } from './QuickActions'
import { classNames } from '../../utils/dateHelpers'

export function Dashboard() {
  return (
    <div className="space-y-5 animate-fade-in">
      <WelcomeSection />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <DailyProgress />
          <UpcomingActivity />
        </div>
        
        <div className="space-y-5">
          <TaskStats />
          <QuickActions />
        </div>
      </div>
    </div>
  )
}