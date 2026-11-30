import { useApp } from '../../contexts/AppContext'
import { Card, CardContent, CardTitle, Button } from '../ui'
import { classNames } from '../../utils/dateHelpers'
import { useLanguage } from '../../contexts/LanguageContext'

const QUICK_ACTIONS = [
  { id: 'addBlock', labelKey: 'planner.addBlock', icon: AddBlockIcon, view: 'planner' },
  { id: 'addTask', labelKey: 'tasks.addTask', icon: AddTaskIcon, view: 'tasks' },
  { id: 'startTimer', labelKey: 'timer.start', icon: StartTimerIcon, action: 'startTimer' },
  { id: 'addNote', labelKey: 'common.note', icon: AddNoteIcon, view: 'tasks' },
  { id: 'recordAudio', labelKey: 'audio.startRecording', icon: RecordAudioIcon, view: 'audio' },
]

function AddBlockIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}
function AddTaskIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
}
function StartTimerIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912m-6.942 0A6 6 0 1021 14.25" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v-3m0 0l-3-3m3 3l3-3" /></svg>
}
function AddNoteIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 16.125v-6.03a1.125 1.125 0 012.25 0v6.03c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V11.25a2.25 2.25 0 012.25-2.25h4.5a2.25 2.25 0 012.25 2.25v4.875c0 .621-.504 1.125-1.125 1.125H11z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.875 12.75H18.75a2.25 2.25 0 012.25 2.25v2.25a2.25 2.25 0 01-2.25 2.25H9.75a2.25 2.25 0 01-2.25-2.25v-2.25a2.25 2.25 0 012.25-2.25h1.5" /></svg>
}
function RecordAudioIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" /></svg>
}

export function QuickActions() {
  const { actions, state } = useApp()
  const { t } = useLanguage()
  
  const handleAction = (action) => {
    if (action.view) {
      actions.setView(action.view)
    }
    if (action.action === 'startTimer') {
      actions.setView('timer')
    }
  }
  
  return (
    <Card className="card-radial">
      <CardContent className="pt-0">
        <CardTitle className="mb-4">{t('dashboard.quickActions')}</CardTitle>
        
        <div className="grid grid-cols-3 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                onClick={() => handleAction(action)}
                className={classNames(
                  'flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-fast',
                  'bg-black/tertiary/80 hover:bg-purple-primary/10 border border-border/50 hover:border-purple-primary/30',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-neon focus-visible:ring-offset-2 focus-visible:ring-offset-black'
                )}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-primary/20 text-purple-glow">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-body-sm font-medium text-white text-center">{t(action.labelKey)}</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}