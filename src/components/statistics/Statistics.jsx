import { useMemo } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent, CardTitle, Badge } from '../ui'
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  LineElement, 
  PointElement, 
  ArcElement, 
  Title, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import { addDays, startOfDay, isSameDay } from '../../utils/dateHelpers'
import { classNames } from '../../utils/dateHelpers'

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  LineElement, 
  PointElement, 
  ArcElement, 
  Title, 
  Tooltip, 
  Legend, 
  Filler
)

const CHART_COLORS = {
  primary: '#FFFFFF',
  secondary: '#A8A8AD',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
}

const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#1E1E20',
      titleColor: '#FFFFFF',
      bodyColor: '#E9E9EC',
      borderColor: '#3A3A3E',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: '#7A7A7F',
        font: { size: 11 },
      },
    },
    y: {
      grid: {
        color: '#3A3A3E',
      },
      ticks: {
        color: '#7A7A7F',
        font: { size: 11 },
      },
      beginAtZero: true,
    },
  },
}

export function Statistics() {
  const { state } = useApp()
  const { t, isRTL, getDayName } = useLanguage()

  const completedTasks = state.tasks.filter(t => t.completed)
  const pendingTasks = state.tasks.filter(t => !t.completed)
  const focusSessions = state.timerSessions.filter(s => s.type === 'pomodoro' && s.completed)
  const totalFocusMinutes = focusSessions.reduce((sum, s) => sum + s.duration, 0)
  const focusHours = (totalFocusMinutes / 60).toFixed(1)

  const last7Days = useMemo(() => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = addDays(new Date(), -i)
      days.push(startOfDay(date))
    }
    return days
  }, [])

  const tasksCompletedByDay = useMemo(() => {
    return last7Days.map(day => {
      return completedTasks.filter(t => 
        t.completedAt && isSameDay(new Date(t.completedAt), day)
      ).length
    })
  }, [completedTasks, last7Days])

  const focusHoursByDay = useMemo(() => {
    return last7Days.map(day => {
      const daySessions = focusSessions.filter(s => 
        s.completedAt && isSameDay(new Date(s.completedAt), day)
      )
      return (daySessions.reduce((sum, s) => sum + s.duration, 0) / 60).toFixed(1)
    })
  }, [focusSessions, last7Days])

  const tasksByCategory = useMemo(() => {
    const categories = {}
    pendingTasks.forEach(task => {
      categories[task.category] = (categories[task.category] || 0) + 1
    })
    return categories
  }, [pendingTasks])

  const tasksByPriority = useMemo(() => {
    const priorities = { urgent: 0, high: 0, medium: 0, low: 0 }
    pendingTasks.forEach(task => {
      if (priorities.hasOwnProperty(task.priority)) {
        priorities[task.priority]++
      }
    })
    return priorities
  }, [pendingTasks])

  const weeklyComparison = useMemo(() => {
    const thisWeek = []
    const lastWeek = []
    for (let i = 6; i >= 0; i--) {
      const thisDay = addDays(new Date(), -i)
      const lastDay = addDays(new Date(), -i - 7)
      thisWeek.push(completedTasks.filter(t => t.completedAt && isSameDay(new Date(t.completedAt), thisDay)).length)
      lastWeek.push(completedTasks.filter(t => t.completedAt && isSameDay(new Date(t.completedAt), lastDay)).length)
    }
    return { thisWeek, lastWeek }
  }, [completedTasks])

  const categoryLabel = (c) => {
    const translated = t(`categories.${c}`)
    return translated === `categories.${c}` ? c.charAt(0).toUpperCase() + c.slice(1) : translated
  }

  const priorityLabel = (p) => {
    const translated = t(`priorities.${p}`)
    return translated === `priorities.${p}` ? p : translated
  }

  const chartDataTasks = {
    labels: last7Days.map(d => getDayName(d, true)),
    datasets: [
      {
        label: t('statistics.tasksCompleted'),
        data: tasksCompletedByDay,
        backgroundColor: CHART_COLORS.primary,
        borderRadius: 4,
        barThickness: 16,
      },
    ],
  }

  const chartDataFocus = {
    labels: last7Days.map(d => getDayName(d, true)),
    datasets: [
      {
        label: t('statistics.focusTime'),
        data: focusHoursByDay,
        borderColor: CHART_COLORS.success,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: CHART_COLORS.success,
        pointBorderColor: '#171719',
        pointBorderWidth: 2,
      },
    ],
  }

  const chartDataComparison = {
    labels: last7Days.map(d => getDayName(d, true)),
    datasets: [
      {
        label: t('statistics.thisWeek'),
        data: weeklyComparison.thisWeek,
        borderColor: CHART_COLORS.primary,
        backgroundColor: 'rgba(255,255,255,0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
      },
      {
        label: t('common.lastWeek'),
        data: weeklyComparison.lastWeek,
        borderColor: CHART_COLORS.secondary,
        backgroundColor: 'rgba(168, 168, 173, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
        borderDash: [5, 5],
      },
    ],
  }

  const categoryLabels = Object.keys(tasksByCategory)
  const categoryData = Object.values(tasksByCategory)
  const categoryColors = categoryLabels.map((_, i) => {
    const hues = [0, 45, 90, 135, 180, 225, 270, 315]
    return `hsl(${hues[i % hues.length]}, 70%, 50%)`
  })

  const chartDataCategories = {
    labels: categoryLabels.map(c => categoryLabel(c)),
    datasets: [{
      data: categoryData,
      backgroundColor: categoryColors,
      borderWidth: 0,
      hoverOffset: 4,
    }],
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-heading-lg font-semibold text-white">{t('statistics.title')}</h1>
        <p className="text-body-sm text-softgray/60 mt-1">{t('statistics.trackProgress')}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t('statistics.tasksCompleted')}
          value={completedTasks.length}
          icon={<CheckIcon className="w-6 h-6" />}
          color="success"
        />
        <StatCard
          title={t('statistics.focusTime')}
          value={`${focusHours}${t('common.hourShort')}`}
          icon={<ClockIcon className="w-6 h-6" />}
          color="info"
        />
        <StatCard
          title={t('common.pomodoroSessions')}
          value={focusSessions.length}
          icon={<TomatoIcon className="w-6 h-6" />}
          color="danger"
        />
        <StatCard
          title={t('common.pendingTasks')}
          value={pendingTasks.length}
          icon={<TaskIcon className="w-6 h-6" />}
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between mb-4">
              <CardTitle>{t('statistics.tasksCompleted')}</CardTitle>
              <Badge variant="outline" size="sm">{tasksCompletedByDay.reduce((a, b) => a + b, 0)} {t('common.totalBadge')}</Badge>
            </div>
            <div className="h-64">
              <Bar data={chartDataTasks} options={{ ...CHART_OPTIONS, scales: { ...CHART_OPTIONS.scales, x: { ...CHART_OPTIONS.x, reverse: isRTL } } }} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between mb-4">
              <CardTitle>{t('statistics.focusTime')}</CardTitle>
              <Badge variant="outline" size="sm">{focusHours}{t('common.hourShort')} {t('common.totalBadge')}</Badge>
            </div>
            <div className="h-64">
              <Line data={chartDataFocus} options={{ ...CHART_OPTIONS, scales: { ...CHART_OPTIONS.scales, x: { ...CHART_OPTIONS.x, reverse: isRTL } } }} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between mb-4">
              <CardTitle>{t('common.weeklyComparison')}</CardTitle>
            </div>
            <div className="h-64">
              <Line data={chartDataComparison} options={{ ...CHART_OPTIONS, scales: { ...CHART_OPTIONS.scales, x: { ...CHART_OPTIONS.x, reverse: isRTL } } }} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between mb-4">
              <CardTitle>{t('common.pendingByCategory')}</CardTitle>
            </div>
            <div className="h-64 flex items-center justify-center">
              {categoryLabels.length > 0 ? (
                <Doughnut
                  data={chartDataCategories}
                  options={{
                    ...CHART_OPTIONS,
                    plugins: {
                      ...CHART_OPTIONS.plugins,
                      legend: {
                        display: true,
                        position: isRTL ? 'left' : 'right',
                        labels: {
                          color: '#A8A8AD',
                          font: { size: 11 },
                          padding: 16,
                          usePointStyle: true,
                          pointStyle: 'circle',
                        },
                      },
                    },
                    cutout: '60%',
                  }}
                />
              ) : (
                <p className="text-softgray/50">{t('statistics.noPending')}</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardContent className="pt-0">
            <CardTitle className="mb-4">{t('statistics.byPriority')}</CardTitle>
            <div className="space-y-3">
              {Object.entries(tasksByPriority).map(([priority, count]) => (
                <div key={priority} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: 
                      priority === 'urgent' ? CHART_COLORS.danger :
                      priority === 'high' ? CHART_COLORS.warning :
                      priority === 'medium' ? CHART_COLORS.info :
                      '#7A7A7F' }} />
                    <span className="text-body-sm font-medium capitalize text-white">{priorityLabel(priority)}</span>
                  </div>
                  <span className="text-body font-mono text-white">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-0">
            <CardTitle className="mb-4">{t('common.productivityScore')}</CardTitle>
            <div className="text-center py-8">
              <div className="relative inline-block">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke="#3A3A3E"
                    strokeWidth="8"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke={completedTasks.length > 0 ? CHART_COLORS.success : CHART_COLORS.secondary}
                    strokeWidth="8"
                    strokeDasharray={339}
                    strokeDashoffset={339 * (1 - Math.min(completedTasks.length / Math.max(1, completedTasks.length + pendingTasks.length), 1))}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-display-lg font-light text-white">
                    {pendingTasks.length === 0 ? 100 : Math.round((completedTasks.length / (completedTasks.length + pendingTasks.length)) * 100)}%
                  </span>
                </div>
              </div>
              <p className="mt-4 text-body text-softgray/60">{t('statistics.completionRate')}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    success: 'bg-green-500/20 text-green-400',
    warning: 'bg-yellow-500/20 text-yellow-400',
    danger: 'bg-red-500/20 text-red-400',
    info: 'bg-blue-500/20 text-blue-400',
  }

  return (
    <Card>
      <CardContent className="pt-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-body-sm text-softgray/60">{title}</p>
            <p className="mt-1 text-display-sm font-semibold text-white tabular-nums">{value}</p>
          </div>
          <div className={classNames('w-12 h-12 rounded-xl flex items-center justify-center', colors[color])}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function CheckIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" /></svg>
}
function ClockIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
}
function TomatoIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-3-3m3 3l3-3" /></svg>
}
function TaskIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
}
