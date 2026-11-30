import { useLanguage } from '../../contexts/LanguageContext'

export function WelcomeSection() {
  const { t, isRTL, formatDate, formatTime } = useLanguage()
  const now = new Date()
  const hour = now.getHours()

  let greeting = t('greetings.evening')
  if (hour < 12) greeting = t('greetings.morning')
  else if (hour < 17) greeting = t('greetings.afternoon')

  const today = formatDate(now)

  return (
    <div className="relative overflow-hidden rounded-2xl p-6 lg:p-8 bg-gradient-to-br from-black/tertiary to-black/card border border-border/50 card-radial animate-fade-in">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-primary/5 via-transparent to-purple-neon/3 opacity-50" />
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-body-sm text-purple-soft">{greeting}</p>
          <h1 className="mt-1 text-display-sm font-display font-semibold text-white tracking-tight gradient-text">
            {t('greetings.welcomeBack')}
          </h1>
          <p className="mt-2 text-body text-lavender">
            {today}
          </p>
        </div>
        <div className={`flex items-center gap-3 ${isRTL ? 'lg:mr-auto' : 'lg:ml-auto'}`}>
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-black/tertiary/80 rounded-xl border border-border/50 backdrop-blur-sm shadow-purple-glow-sm">
            <svg className="w-5 h-5 text-purple-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-body font-mono text-white tabular-nums gradient-text-purple">
              {formatTime(now)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}