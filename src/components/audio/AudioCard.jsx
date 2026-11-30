import { useState, useCallback } from 'react'
import { useAudioPlayer } from '../../hooks/useAudioPlayer'
import { Button, Badge, Input } from '../ui'
import { useLanguage } from '../../contexts/LanguageContext'
import { getAudioBlob } from '../../utils/indexedDB'
import { getBuiltinSoundBlob } from '../../utils/builtinSounds'
import { classNames } from '../../utils/dateHelpers'

export function AudioCard({
  sound,
  renaming,
  renameValue,
  onRenameStart,
  onRenameSave,
  onRenameCancel,
  onRenameChange,
  onDelete,
  formatDuration,
  formatSize,
  onDownload,
}) {
  const { load, play, pause, stop, isPlaying, currentTime, duration, volume, setVolumeLevel, formatTime, progress } = useAudioPlayer()
  const { t, isRTL, formatDate } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const [playingThis, setPlayingThis] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const isBuiltin = sound.type === 'builtin' || sound.id?.startsWith('builtin_')
  
  const handlePlay = useCallback(async () => {
    if (playingThis) {
      pause()
      setPlayingThis(false)
      return
    }
    
    setLoading(true)
    try {
      let blob = null
      
      if (isBuiltin) {
        blob = await getBuiltinSoundBlob(sound.id)
      } else if (sound.indexedDBId) {
        const record = await getAudioBlob(sound.indexedDBId)
        if (record) blob = record.blob
      }
      
      if (blob) {
        load(blob)
        play()
        setPlayingThis(true)
      }
    } catch (error) {
      console.error('Failed to play sound:', error)
    } finally {
      setLoading(false)
    }
  }, [playingThis, isBuiltin, sound.id, sound.indexedDBId, load, play, pause])
  
  const handleStop = () => {
    stop()
    setPlayingThis(false)
  }
  
  const handleDownload = useCallback(async () => {
    try {
      let blob = null
      let filename = `${sound.name}.wav`
      
      if (isBuiltin) {
        blob = await getBuiltinSoundBlob(sound.id)
        filename = `${sound.name}.wav`
      } else if (sound.indexedDBId) {
        const record = await getAudioBlob(sound.indexedDBId)
        if (record) {
          blob = record.blob
          const ext = blob.type.split('/')[1] || 'wav'
          filename = `${sound.name}.${ext}`
        }
      }
      
      if (blob && onDownload) {
        onDownload(blob, filename)
      }
    } catch (error) {
      console.error('Failed to download sound:', error)
    }
  }, [isBuiltin, sound.id, sound.indexedDBId, sound.name, onDownload])
  
  const typeColors = {
    recorded: 'bg-purple-primary/20 text-purple-soft border-purple-primary/30',
    uploaded: 'bg-green-500/15 text-green-400 border-green-500/20',
    builtin: 'bg-purple-primary/20 text-purple-soft border-purple-primary/30',
  }
  
  const typeLabels = {
    recorded: t('common.recorded'),
    uploaded: t('common.uploaded'),
    builtin: t('audio.builtin'),
  }
  
  return (
    <div className="group">
      <div className={classNames(
        'bg-black/tertiary/80 rounded-xl border p-4 transition-all backdrop-blur-sm',
        'hover:border-purple-primary/30 hover:bg-black/card',
        renaming && 'border-purple-primary/30 bg-purple-primary/10'
      )}>
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-primary/20 to-purple-neon/20">
            <svg className="w-6 h-6 text-purple-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
            </svg>
          </div>
          
          <div className="flex-1 min-w-0">
            {renaming ? (
              <Input
                value={renameValue}
                onChange={(e) => onRenameChange(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') onRenameSave(); if (e.key === 'Escape') onRenameCancel(); }}
                autoFocus
                inputClassName="py-1.5 text-body"
              />
            ) : (
              <>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-body font-medium text-white truncate">{sound.name}</h4>
                  <Badge variant="purple" size="sm" className={typeColors[sound.type] || 'bg-white/10 text-white'}>
                    {typeLabels[sound.type] || sound.type}
                  </Badge>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 text-body-sm text-lavender/muted">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-purple-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formatDuration(sound.duration)}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5z" />
                    </svg>
                    {formatSize(sound.size)}
                  </span>
                  {sound.createdAt && (
                    <span>{formatDate(sound.createdAt)}</span>
                  )}
                </div>
              </>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="iconSm"
              onClick={() => onRenameStart(sound)}
              disabled={renaming}
              aria-label={t('common.edit')}
              className="text-lavender/muted hover:text-white hover:bg-purple-primary/10"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
              </svg>
            </Button>
            
            <Button
              variant="ghost"
              size="iconSm"
              onClick={handleDownload}
              disabled={loading}
              aria-label={t('common.download')}
              className="text-lavender/muted hover:text-white hover:bg-purple-primary/10"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </Button>
            
            <Button
              variant="ghost"
              size="iconSm"
              onClick={onDelete}
              aria-label={t('common.delete')}
              className="text-red-400/70 hover:text-red-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </Button>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-3">
            <Button
              variant={playingThis ? 'secondary' : 'primary'}
              size="sm"
              onClick={handlePlay}
              disabled={loading}
              leftIcon={
                playingThis ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7-11-7z" /></svg>
                )
              }
            >
              {playingThis ? t('audio.pauseRecording') : t('audio.play')}
            </Button>
            
            {playingThis && (
              <Button variant="ghost" size="sm" onClick={handleStop} leftIcon={<StopIcon className="w-4 h-4" />}>
                {t('audio.stop')}
              </Button>
            )}
            
            <div className="flex-1 h-1.5 bg-black/tertiary rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-${isRTL ? 'l' : 'r'} from-purple-primary to-purple-neon rounded-full transition-all duration-fast`}
                style={{ width: `${duration > 0 ? progress * 100 : 0}%` }}
              />
            </div>
            
            <span className={`text-caption font-mono text-lavender/muted w-16 ${isRTL ? 'text-left' : 'text-right'}`}>
              {formatTime(currentTime)}
            </span>
            <span className="text-caption font-mono text-lavender/muted w-16">
              {formatTime(duration)}
            </span>
          </div>
          
          <div className="mt-3">
            <label className="block text-body-sm font-medium text-lavender/muted mb-2">{t('audio.previewVolume')}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolumeLevel(parseFloat(e.target.value))}
              className="w-full h-2 bg-black/tertiary rounded-lg appearance-none cursor-pointer accent-purple-neon"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function StopIcon({ className }) {
  return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h12V5H6v14z" /></svg>
}
