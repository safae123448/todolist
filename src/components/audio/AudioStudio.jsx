import { useState, useCallback } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent, CardTitle, Button, Badge, Modal } from '../ui'
import { AudioRecorder } from './AudioRecorder'
import { AudioUploader } from './AudioUploader'
import { AudioLibrary } from './AudioLibrary'
import { BuiltinSounds } from './BuiltinSounds'
import { classNames } from '../../utils/dateHelpers'

export function AudioStudio() {
  const { state, actions } = useApp()
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState('library')
  const [showRecorder, setShowRecorder] = useState(false)
  const [showUploader, setShowUploader] = useState(false)
  const [recordingSound, setRecordingSound] = useState(null)
  
  const handleSaveRecording = useCallback((soundData) => {
    const newSound = {
      ...soundData,
      id: `sound-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      type: 'recorded',
    }
    actions.addCustomSound(newSound)
    setShowRecorder(false)
    setRecordingSound(null)
    setActiveTab('library')
  }, [actions])
  
  const handleUploadComplete = useCallback((sounds) => {
    sounds.forEach(sound => {
      const newSound = {
        ...sound,
        id: `sound-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        type: 'uploaded',
      }
      actions.addCustomSound(newSound)
    })
    setShowUploader(false)
    setActiveTab('library')
  }, [actions])
  
  const tabs = [
    { id: 'library', label: t('audio.library'), icon: LibraryIcon },
    { id: 'record', label: t('audio.recorder'), icon: RecordIcon },
    { id: 'upload', label: t('audio.uploader'), icon: UploadIcon },
    { id: 'builtin', label: t('audio.builtinSounds'), icon: BuiltinIcon },
  ]
  
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-heading-lg font-semibold text-white gradient-text-purple">{t('audio.title')}</h1>
          <p className="text-body-sm text-lavender mt-1">
            {state.customSounds.length} {t('common.customSounds')}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => setShowRecorder(true)} leftIcon={<RecordIcon className="w-4 h-4" />}>
            {t('audio.recorder')}
          </Button>
          <Button variant="secondary" onClick={() => setShowUploader(true)} leftIcon={<UploadIcon className="w-4 h-4" />}>
            {t('audio.uploader')}
          </Button>
        </div>
      </div>
      
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5" role="tablist">
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setShowRecorder(false); setShowUploader(false); }}
              role="tab"
              aria-selected={isActive}
              className={classNames(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-body-sm font-medium whitespace-nowrap transition-all',
                isActive ? 'bg-gradient-to-r from-purple-primary to-purple-neon text-white shadow-purple-glow-sm' : 'text-lavender/muted hover:text-white hover:bg-purple-primary/10'
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>
      
      {activeTab === 'library' && (
        <Card className="card-radial">
          <CardContent className="pt-0">
            <AudioLibrary
              sounds={state.customSounds}
              onDelete={actions.deleteCustomSound}
              onRename={actions.updateCustomSound}
            />
          </CardContent>
        </Card>
      )}
      
      {activeTab === 'builtin' && (
        <Card className="card-radial">
          <CardContent className="pt-0">
            <BuiltinSounds />
          </CardContent>
        </Card>
      )}
      
      <Modal
        isOpen={showRecorder}
        onClose={() => { setShowRecorder(false); setRecordingSound(null); }}
        title={t('audio.recorder')}
        size="lg"
      >
        <AudioRecorder
          onSave={handleSaveRecording}
          onCancel={() => { setShowRecorder(false); setRecordingSound(null); }}
        />
      </Modal>
      
      <Modal
        isOpen={showUploader}
        onClose={() => setShowUploader(false)}
        title={t('audio.uploadAudio')}
        size="lg"
      >
        <AudioUploader
          onComplete={handleUploadComplete}
          onCancel={() => setShowUploader(false)}
        />
      </Modal>
    </div>
  )
}

function LibraryIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-16.5 0h.75c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-1.09-1.124H3.75m0 0a2.25 2.25 0 012.25-2.25H15a2.25 2.25 0 012.25 2.25v.75m-18 0v.75c0 .414.336.75.75.75h.75m18-1.5H15a2.25 2.25 0 00-2.25 2.25v11.25m18-11.25a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v11.25m18 0a2.25 2.25 0 01-2.25 2.25H15m3 0h.75c.621 0 1.129.504 1.09 1.124a17.902 17.902 0 01-1.09 1.124h-.75m-1.5-11.25a2.25 2.25 0 002.25-2.25H15a2.25 2.25 0 00-2.25 2.25v.75" /></svg>
}
function RecordIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 15a5.25 5.25 0 01-5.25 5.25H6.75a5.25 5.25 0 01-5.25-5.25V6.75a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6.75v8.25zM15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
}
function UploadIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
}
function BuiltinIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m13.84-2.275A9.955 9.955 0 0112 8c-2.63 0-5.066-1.01-6.84-2.275M15 6a3 3 0 11-6 0 3 3 0 016 0zm-13.177 8.973A26.58 26.58 0 015.113 15c0 3.915 1.4 7.468 3.71 10.113" /></svg>
}
