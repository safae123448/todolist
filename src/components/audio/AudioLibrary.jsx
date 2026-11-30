import { useState } from 'react'
import { Card, CardContent, CardTitle, Button, Input, Modal, Badge } from '../ui'
import { useLanguage } from '../../contexts/LanguageContext'
import { AudioCard } from './AudioCard'
import { classNames } from '../../utils/dateHelpers'

export function AudioLibrary({ sounds, onDelete, onRename }) {
  const [renamingId, setRenamingId] = useState(null)
  const [renameValue, setRenameValue] = useState('')
  const { t } = useLanguage()
  
  const handleRenameStart = (sound) => {
    setRenamingId(sound.id)
    setRenameValue(sound.name)
  }
  
  const handleRenameSave = () => {
    if (renamingId && renameValue.trim()) {
      onRename({ id: renamingId, name: renameValue.trim() })
      setRenamingId(null)
      setRenameValue('')
    }
  }
  
  const handleRenameCancel = () => {
    setRenamingId(null)
    setRenameValue('')
  }
  
  const handleDownload = (blob, filename) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }
  
  const formatDuration = (seconds) => {
    if (!seconds) return '--:--'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }
  
  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }
  
  if (sounds.length === 0) {
    return (
      <div className="py-12 text-center">
        <svg className="w-16 h-16 mx-auto text-lavender/muted/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
        <p className="text-body text-lavender/muted mb-1">{t('audio.noCustomSounds')}</p>
        <p className="text-body-sm text-lavender/muted/50 mb-4">{t('common.recordOrUpload')}</p>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <CardTitle className="mb-0">{t('audio.library')} ({sounds.length})</CardTitle>
        <div className="flex items-center gap-2 text-body-sm text-lavender/muted">
          <span>{t('common.totalSounds', { n: sounds.reduce((sum, s) => sum + (s.duration || 0), 0).toFixed(0) })}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sounds.map(sound => (
          <AudioCard
            key={sound.id}
            sound={sound}
            renaming={renamingId === sound.id}
            renameValue={renameValue}
            onRenameStart={handleRenameStart}
            onRenameSave={handleRenameSave}
            onRenameCancel={handleRenameCancel}
            onRenameChange={setRenameValue}
            onDelete={() => onDelete(sound.id)}
            formatDuration={formatDuration}
            formatSize={formatSize}
            onDownload={handleDownload}
          />
        ))}
      </div>
    </div>
  )
}
