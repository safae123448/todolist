import { useState, useCallback } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useTheme } from '../../contexts/ThemeContext'
import { useAudio } from '../../contexts/AudioContext'
import { useNotifications } from '../../contexts/NotificationContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent, CardTitle, Button, Toggle, Slider, Select, Input, Modal } from '../ui'
import { classNames } from '../../utils/dateHelpers'
import { CATEGORIES } from '../../utils/sampleData'

export function Settings() {
  const { state, actions } = useApp()
  const { theme, toggleTheme, setThemeMode } = useTheme()
  const { masterVolume, soundEnabled, setVolume, toggleSound } = useAudio()
  const { enabled: notificationsEnabled, requestPermission } = useNotifications()
  const { language, isRTL, setLanguage, t } = useLanguage()
  
  const [activeSection, setActiveSection] = useState('appearance')
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [importFile, setImportFile] = useState(null)
  
  const sections = [
    { id: 'appearance', label: t('settings.appearance'), icon: AppearanceIcon },
    { id: 'typography', label: t('settings.typography'), icon: TypographyIcon },
    { id: 'language', label: t('settings.language'), icon: LanguageIcon },
    { id: 'categories', label: t('settings.categories'), icon: CategoriesIcon },
    { id: 'sounds', label: t('navigation.audio'), icon: SoundsIcon },
    { id: 'notifications', label: t('settings.notifications'), icon: NotificationsIcon },
    { id: 'data', label: t('settings.data'), icon: DataIcon },
    { id: 'about', label: t('settings.about'), icon: AboutIcon },
  ]
  
  const handleImport = useCallback(async (e) => {
    const file = e.target.files[0]
    if (!file) return
    
    try {
      const text = await file.text()
      const data = JSON.parse(text)
      actions.importData(data)
      setImportFile(null)
    } catch (error) {
      console.error('Import failed:', error)
      alert(t('common.error'))
    }
  }, [actions])
  
  const handleExport = useCallback(() => {
    const data = {
      timeBlocks: state.timeBlocks,
      customSounds: state.customSounds,
      tasks: state.tasks,
      timerSessions: state.timerSessions,
      settings: state.settings,
      notes: state.notes,
      routines: state.routines,
      recurringTasks: state.recurringTasks,
      exportedAt: new Date().toISOString(),
      version: '1.0.0',
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `timeflow-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [state])
  
  const handleReset = useCallback(() => {
    if (confirm(t('settings.resetWarning'))) {
      actions.resetData()
      setShowResetConfirm(false)
    }
  }, [actions])
  
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-heading-lg font-semibold text-white">{t('settings.title')}</h1>
        <p className="text-body-sm text-softgray/60 mt-1">{t('settings.customize')}</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <aside className="lg:col-span-1">
          <Card>
            <CardContent className="pt-0 pb-0">
              <nav className="space-y-1" role="navigation" aria-label={t('settings.title')}>
                {sections.map(section => {
                  const Icon = section.icon
                  const isActive = activeSection === section.id
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={classNames(
                        'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-body font-medium transition-all',
                        isActive ? 'bg-white/5 text-white' : 'text-softgray/60 hover:text-white hover:bg-white/5',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon className={classNames('w-5 h-5 flex-shrink-0', isActive && 'text-white')} />
                      {section.label}
                    </button>
                  )
                })}
              </nav>
            </CardContent>
          </Card>
          
          <Card className="mt-4">
            <CardContent className="pt-0">
              <div className="space-y-3">
                <p className="text-body-sm font-medium text-softgray">{t('settings.version')}</p>
                <p className="text-body text-white font-mono">1.0.0</p>
              </div>
            </CardContent>
          </Card>
        </aside>
        
        <div className="lg:col-span-3 space-y-5">
          {activeSection === 'appearance' && (
            <AppearanceSettings 
              theme={theme} 
              onToggleTheme={toggleTheme}
              onSetThemeMode={setThemeMode}
              t={t}
            />
          )}
          
          {activeSection === 'typography' && (
            <TypographySettings 
              t={t}
              isRTL={isRTL}
            />
          )}
          
          {activeSection === 'language' && (
            <LanguageSettings 
              language={language}
              isRTL={isRTL}
              onSetLanguage={setLanguage}
              t={t}
            />
          )}
          
          {activeSection === 'categories' && (
            <CategoriesSettings 
              categories={CATEGORIES}
              t={t}
            />
          )}
          
          {activeSection === 'sounds' && (
            <SoundSettings 
              masterVolume={masterVolume}
              soundEnabled={soundEnabled}
              timerVolume={state.settings.timerVolume}
              onSetMasterVolume={setVolume}
              onToggleSound={toggleSound}
              onSetTimerVolume={(v) => actions.setSettings({ timerVolume: v })}
              t={t}
            />
          )}
          
          {activeSection === 'notifications' && (
            <NotificationSettings
              enabled={notificationsEnabled}
              onRequestPermission={requestPermission}
              onSetEnabled={(v) => actions.setSettings({ notificationsEnabled: v })}
              t={t}
            />
          )}
          
          {activeSection === 'data' && (
            <DataSettings
              onExport={handleExport}
              onImport={handleImport}
              importFile={importFile}
              setImportFile={setImportFile}
              onReset={handleReset}
              t={t}
            />
          )}
          
          {activeSection === 'about' && (
            <AboutSettings t={t} />
          )}
        </div>
      </div>
    </div>
  )
}

function AppearanceIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
}
function SoundsIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" /></svg>
}
function NotificationsIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.53A8.967 8.967 0 0118 9.75v-.75c0-.414.336-.75.75-.75h4.5a.75.75 0 01.75.75v.75c0 2.581-.929 4.982-2.4 6.75a8.917 8.917 0 01-1.5.695" /></svg>
}
function DataIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75" /></svg>
}
function AboutIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>
}

function AppearanceSettings({ theme, onToggleTheme, onSetThemeMode, t }) {
  return (
    <Card>
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('settings.appearance')}</CardTitle>
        
        <div className="space-y-5">
          <div>
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.theme')}</p>
            <div className="grid grid-cols-3 gap-2">
              {['dark', 'light', 'system'].map(mode => (
                <button
                  key={mode}
                  onClick={() => onSetThemeMode(mode)}
                  className={classNames(
                    'px-4 py-3 rounded-xl text-body font-medium transition-all border',
                    theme === mode || (mode === 'system' && theme === 'dark') 
                      ? 'bg-white text-black border-white' 
                      : 'bg-black-card text-white border-border hover:border-purple-primary/50'
                  )}
                >
                  {t(`settings.${mode}Mode`)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.quickToggle')}</p>
            <Button variant="secondary" onClick={onToggleTheme} leftIcon={<ThemeToggleIcon className="w-4 h-4" />}>
              {theme === 'dark' ? t('settings.lightMode') : t('settings.darkMode')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ThemeToggleIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>
}

function SoundSettings({ masterVolume, soundEnabled, timerVolume, onSetMasterVolume, onToggleSound, onSetTimerVolume, t }) {
  return (
    <Card>
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('settings.sound')}</CardTitle>
        
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body font-medium text-white">{t('settings.masterSound')}</p>
              <p className="text-body-sm text-softgray/60">{t('settings.enableSound')}</p>
            </div>
            <Toggle checked={soundEnabled} onChange={onToggleSound} />
          </div>
          
            <Slider
              label={t('settings.masterVolume')}
            min={0}
            max={1}
            step={0.05}
            value={masterVolume}
            onChange={onSetMasterVolume}
            valueFormat={(v) => `${Math.round(v * 100)}%`}
            disabled={!soundEnabled}
          />
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.individualVolumes')}</p>
            
            <Slider
              label={t('settings.timerVolume')}
              min={0}
              max={1}
              step={0.05}
              value={timerVolume || 0.6}
              onChange={onSetTimerVolume}
              valueFormat={(v) => `${Math.round(v * 100)}%`}
              disabled={!soundEnabled}
            />
          </div>
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.testSounds')}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => console.log('Test timer')}>
                {t('settings.testTimer')}
              </Button>
              <Button variant="outline" size="sm" onClick={() => console.log('Test notification')}>
                {t('settings.testNotification')}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function NotificationSettings({ enabled, onRequestPermission, onSetEnabled, t }) {
  return (
    <Card>
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('settings.notifications')}</CardTitle>
        
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body font-medium text-white">{t('settings.browserNotifications')}</p>
              <p className="text-body-sm text-softgray/60">{t('settings.notifDesc')}</p>
            </div>
            <Toggle checked={enabled} onChange={onSetEnabled} disabled={!enabled && 'request'} />
          </div>
          
          {!enabled && (
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                </svg>
                <div>
                  <p className="text-body-sm text-yellow-300">{t('settings.notifNotEnabled')}</p>
                  <p className="text-body-sm text-yellow-200/80 mt-1">{t('settings.notifEnableDesc')}</p>
                </div>
              </div>
              <Button variant="secondary" className="mt-3" onClick={onRequestPermission}>
                {t('settings.enableNotifications')}
              </Button>
            </div>
          )}
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.notifications')}</p>
            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span className="text-body-sm text-softgray">{t('settings.testTimer')}</span>
                <span className="w-5 h-5 rounded border border-border" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-body-sm text-softgray">{t('settings.testNotification')}</span>
                <span className="w-5 h-5 rounded border border-border" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-body-sm text-softgray">{t('common.today')}</span>
                <span className="w-5 h-5 rounded border border-border" />
              </label>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DataSettings({ onExport, onImport, importFile, setImportFile, onReset, t }) {
  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="pt-0">
          <CardTitle className="mb-4">{t('settings.exportData')}</CardTitle>
          <p className="text-body-sm text-softgray/60 mb-4">{t('settings.exportDesc')}</p>
          <Button onClick={onExport} leftIcon={<DownloadIcon className="w-4 h-4" />}>
            {t('settings.exportAll')}
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-0">
          <CardTitle className="mb-4">{t('settings.importData')}</CardTitle>
          <p className="text-body-sm text-softgray/60 mb-4">{t('settings.importDesc')}</p>
          <div className="border-2 border-border/50 rounded-xl p-6 text-center hover:border-white/30 transition-colors cursor-pointer" onClick={() => document.getElementById('import-file')?.click()}>
            <input
              id="import-file"
              type="file"
              accept=".json"
              onChange={onImport}
              className="sr-only"
            />
            <svg className="w-12 h-12 mx-auto text-softgray/50 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="text-body text-softgray/60 mb-1">{t('settings.selectBackup')}</p>
            <p className="text-body-sm text-softgray/40">{t('settings.jsonOnly')}</p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-0">
          <CardTitle className="mb-4">{t('settings.dangerZone')}</CardTitle>
          <p className="text-body-sm text-softgray/60 mb-4">{t('settings.irreversible')}</p>
          <Button variant="danger" onClick={onReset} leftIcon={<TrashIcon className="w-4 h-4" />}>
            {t('settings.resetAll')}
          </Button>
          <p className="text-body-sm text-softgray/50 mt-2">{t('settings.resetWarning')}</p>
        </CardContent>
      </Card>
    </div>
  )
}

function DownloadIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
}
function TrashIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
}

function AboutSettings({ t }) {
  return (
    <Card>
      <CardContent className="pt-0">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-heading-lg font-semibold text-white">TimeFlow</h2>
          <p className="text-body text-softgray/60 mt-2">{t('settings.smartPlanner')}</p>
          <p className="text-body-sm text-softgray/50 mt-1">{t('settings.version')} 1.0.0</p>
        </div>
        
        <div className="pt-6 border-t border-border space-y-4">
          <div>
            <p className="text-body-sm font-medium text-softgray mb-2">{t('settings.features')}</p>
            <ul className="space-y-1 text-body-sm text-softgray/60">
              <li>{t('planner.title')}</li>
              <li>{t('navigation.audio')}</li>
              <li>{t('navigation.timer')}</li>
              <li>{t('navigation.calendar')}</li>
              <li>{t('tasks.title')}</li>
              <li>{t('navigation.statistics')}</li>
            </ul>
          </div>
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-2">{t('settings.browserLimitations')}</p>
            <ul className="space-y-1 text-body-sm text-softgray/60">
              <li>{t('settings.browserLimitations')}</li>
            </ul>
          </div>
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-2">{t('settings.privacy')}</p>
            <p className="text-body-sm text-softgray/60">
              {t('settings.privacyDesc')}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function LanguageSettings({ language, isRTL, onSetLanguage, t }) {
  return (
    <Card>
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('settings.language')}</CardTitle>
        
        <div className="space-y-5">
          <div>
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.language')}</p>
            <div className="grid grid-cols-3 gap-2">
              {['en', 'ar', 'fr'].map(lang => (
                <button
                  key={lang}
                  onClick={() => onSetLanguage(lang)}
                  className={classNames(
                    'px-4 py-3 rounded-xl text-body font-medium transition-all border',
                    language === lang 
                      ? 'bg-white text-black border-white' 
                      : 'bg-black-card text-white border-border hover:border-purple-primary/50'
                  )}
                >
                  {lang === 'en' ? t('settings.english') : lang === 'ar' ? t('settings.arabic') : t('settings.french')}
                </button>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-3">{t('settings.appearance')}</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body font-medium text-white">{t('settings.rtlSupport')}</p>
                <p className="text-body-sm text-softgray/60">{t('settings.rtlDesc')}</p>
              </div>
              <span className="badge-primary">{isRTL ? t('common.active') : t('common.inactive')}</span>
            </div>
          </div>
          
          <div className="pt-4 border-t border-border">
            <p className="text-body-sm font-medium text-softgray mb-3">{t('common.preview')}</p>
            <div className="p-4 bg-black-tertiary rounded-xl border border-border">
              <p className="text-body text-white mb-2">{t('common.welcome')}</p>
              <p className="text-body-sm text-softgray">{t('navigation.dashboard')}</p>
              <p className="text-body-sm text-softgray">{t('navigation.planner')}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function LanguageIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75" /></svg>
}

function CategoriesIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m7.5-7.5h-15m3-3h.008v.008H12v-.008zM12 7.5h.008v.008H12V7.5zM12 10.5h.008v.008H12v-.008zM12 13.5h.008v.008H12v-.008zM12 16.5h.008v.008H12v-.008zM12 19.5h.008v.008H12v-.008zM6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2z" /></svg>
}

function CategoriesSettings({ categories, t }) {
  return (
    <Card>
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('planner.category')}s</CardTitle>
        <p className="text-body-sm text-softgray/60 mb-4">{t('settings.customize')}</p>
        
        <div className="space-y-3">
          {categories.map(category => (
            <div key={category.id} className="flex items-center gap-4 p-3 rounded-xl bg-black-card border border-border hover:border-purple-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: category.color }}>
                <span className="text-white font-medium">{category.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-body font-medium text-white truncate">{category.name}</p>
                <p className="text-body-sm text-softgray/50 font-mono truncate">{category.color}</p>
              </div>
              <input
                type="color"
                value={category.color}
                onChange={(e) => console.log('Category color change:', category.id, e.target.value)}
                className="w-10 h-10 rounded-lg border border-border bg-transparent cursor-pointer hover:ring-2 hover:ring-purple-neon"
                title={t('common.pickColor')}
              />
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <p className="text-body-sm text-softgray/60 mb-2">Note: Color changes are visual only in this session. For persistent custom categories, edit the category configuration.</p>
        </div>
      </CardContent>
    </Card>
  )
}

function TypographySettings({ t, isRTL }) {
  const [textColors, setTextColors] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('timeflow-text-colors')
      if (saved) {
        try { return JSON.parse(saved) } catch { return null }
      }
    }
    return null
  })

  const defaultColors = {
    primary: '#FFFFFF',
    secondary: '#B8B0C9',
    muted: '#8A83A3',
    accent: '#A855F7',
  }

  const currentColors = textColors || defaultColors

  const handleColorChange = (key, value) => {
    const updated = { ...currentColors, [key]: value }
    setTextColors(updated)
    localStorage.setItem('timeflow-text-colors', JSON.stringify(updated))
    document.documentElement.style.setProperty(`--color-text-${key}`, value)
  }

  const handleReset = () => {
    setTextColors(defaultColors)
    localStorage.removeItem('timeflow-text-colors')
    Object.entries(defaultColors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--color-text-${key}`, value)
    })
  }

  const colorOptions = [
    { key: 'primary', label: 'Primary Text', labelAr: 'النص الأساسي', desc: 'Headings and main text', descAr: 'العناوين والنصوص الرئيسية' },
    { key: 'secondary', label: 'Secondary Text', labelAr: 'النص الثانوي', desc: 'Body text and descriptions', descAr: 'نصوص المحتوى والأوصاف' },
    { key: 'muted', label: 'Muted Text', labelAr: 'النص الصامت', desc: 'Less important text', descAr: 'نصوص أقل أهمية' },
    { key: 'accent', label: 'Accent Color', labelAr: 'لون التمييز', desc: 'Highlights and accents', descAr: 'التمييز والاقتباسات' },
  ]

  return (
    <Card>
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('settings.appearance')}</CardTitle>
        <p className="text-body-sm text-softgray/60 mb-4">{t('settings.customize')}</p>

        <div className="space-y-3">
          {colorOptions.map(option => (
            <div key={option.key} className="flex items-center gap-4 p-3 rounded-xl bg-black-card border border-border hover:border-purple-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-border" style={{ backgroundColor: currentColors[option.key] }}>
                <span className="text-xs font-bold" style={{ color: option.key === 'primary' ? '#000' : '#fff' }}>Aa</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-body font-medium text-white truncate">{isRTL ? option.labelAr : option.label}</p>
                <p className="text-body-sm text-softgray/50 truncate">{isRTL ? option.descAr : option.desc}</p>
                <p className="text-caption text-softgray/40 font-mono">{currentColors[option.key]}</p>
              </div>
              <input
                type="color"
                value={currentColors[option.key]}
                onChange={(e) => handleColorChange(option.key, e.target.value)}
                className="w-10 h-10 rounded-lg border border-border bg-transparent cursor-pointer hover:ring-2 hover:ring-purple-neon"
                title={t('common.note')}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
          <div>
            <p className="text-body-sm font-medium text-softgray">{t('common.preview')}</p>
            <div className="mt-2 p-4 bg-black-tertiary rounded-xl border border-border">
              <p className="text-heading-md font-semibold" style={{ color: currentColors.primary }}>Heading Example</p>
              <p className="text-body mt-1" style={{ color: currentColors.secondary }}>This is secondary body text for descriptions.</p>
              <p className="text-body-sm mt-1" style={{ color: currentColors.muted }}>This is muted text for less important information.</p>
              <p className="text-body-sm mt-1 font-medium" style={{ color: currentColors.accent }}>This is accent colored text for highlights.</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <Button variant="secondary" onClick={handleReset}>
            {t('common.reset')}
          </Button>
          <p className="text-body-sm text-softgray/50 mt-2">Colors are saved automatically and persist across sessions.</p>
        </div>
      </CardContent>
    </Card>
  )
}

function TypographyIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" /></svg>
}