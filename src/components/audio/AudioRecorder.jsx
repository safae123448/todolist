import { useState, useCallback, useEffect, useRef } from 'react'
import { useMediaRecorder } from '../../hooks/useMediaRecorder'
import { useAudioPlayer } from '../../hooks/useAudioPlayer'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button, Input, Slider, Card, CardContent } from '../ui'
import { classNames } from '../../utils/dateHelpers'

export function AudioRecorder({ onSave, onCancel }) {
  const {
    isRecording,
    isPaused,
    recordingTime,
    audioBlob,
    audioBlobId,
    error,
    permissionDenied,
    mimeType,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    discardRecording,
    saveToIndexedDB,
    getAudioUrl,
    getDuration,
  } = useMediaRecorder()
  
  const { load, play, pause, stop, isPlaying, currentTime, duration, formatTime, volume, setVolumeLevel } = useAudioPlayer()
  
  const { t, isRTL } = useLanguage()
  
  const [soundName, setSoundName] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const audioUrlRef = useRef(null)
  
  useEffect(() => {
    if (audioBlob && !isRecording) {
      audioUrlRef.current = getAudioUrl()
      load(audioBlob)
    }
    return () => {
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current)
      }
    }
  }, [audioBlob, isRecording, getAudioUrl, load])
  
  const formatRecordingTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  const handleSave = async () => {
    if (!audioBlob || !soundName.trim()) return
    
    setSaving(true)
    const dur = await getDuration()
    const indexedDBId = await saveToIndexedDB({ name: soundName.trim(), description: description.trim() })
    
    onSave({
      name: soundName.trim(),
      description: description.trim(),
      indexedDBId,
      duration: dur,
      size: audioBlob.size,
      type: audioBlob.type,
      mimeType,
    })
    setSaving(false)
  }
  
  if (permissionDenied) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 mx-auto text-red-400/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519l11.678-11.678a2.25 2.25 0 013.182 0l7.065 7.066a2.25 2.25 0 010 3.182l-11.678 11.678a2.25 2.25 0 01-3.182 0l-7.065-7.066a2.25 2.25 0 010-3.182z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12c0 1.268-.427 2.448-1.134 3.384M3 12c0-1.268.427-2.448 1.134-3.384m18 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-10.714 0a11.961 11.961 0 01-1.826-5.526M3.293 8.714A12.045 12.045 0 019.5 5.25" />
        </svg>
        <p className="text-body text-red-300 mb-2">{t('common.microphoneRequired')}</p>
        <p className="text-body-sm text-lavender/muted/50 mb-6">
          {t('common.micAccessDesc')}
        </p>
        <Button variant="secondary" onClick={startRecording}>
          {t('audio.startRecording')}
        </Button>
      </div>
    )
  }
  
  if (!audioBlob) {
    return (
      <div className="space-y-6">
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-body-sm">
            {error}
          </div>
        )}
        
        <div className="text-center py-8">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={classNames(
              'relative inline-flex items-center justify-center w-24 h-24 rounded-full mx-auto transition-all duration-fast',
              isRecording 
                ? 'bg-gradient-to-r from-red-500 to-red-600 animate-pulse-purple shadow-[0_0_30px_rgba(239,68,68,0.4)]' 
                : 'bg-gradient-to-r from-purple-primary to-purple-neon shadow-purple-glow'
            )}
            aria-label={isRecording ? t('audio.stopRecording') : t('audio.startRecording')}
          >
            {isRecording ? (
              <div className="w-6 h-6 bg-white rounded" />
            ) : (
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8" />
              </svg>
            )}
            <span className={classNames(
              'absolute -bottom-3 -translate-x-1/2 text-body-sm font-medium',
              isRTL ? 'right-1/2' : 'left-1/2',
              isRecording ? 'text-red-300' : 'text-white'
            )}>
              {isRecording ? t('audio.stopRecording') : t('audio.startRecording')}
            </span>
          </button>
          
          <p className="mt-6 text-body text-lavender/muted">
            {isRecording ? `${t('audio.recording')} ${formatRecordingTime(recordingTime)}` : t('audio.clickToRecord')}
          </p>
          
          {isRecording && (
            <p className="mt-2 text-body-sm text-lavender/muted/50">
              {isPaused ? t('audio.recordingPaused') : ''}
            </p>
          )}
          
          <p className="mt-2 text-body-sm text-lavender/muted/50">
            {t('common.maxRecording')}
          </p>
        </div>
        
        {isRecording && (
          <div className="flex justify-center gap-3">
            <Button variant="secondary" onClick={isPaused ? resumeRecording : pauseRecording} size="lg">
              {isPaused ? t('audio.resumeRecording') : t('audio.pauseRecording')}
            </Button>
            <Button variant="danger" onClick={stopRecording} size="lg">
              {t('audio.stopRecording')}
            </Button>
          </div>
        )}
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      <Card className="card-radial">
        <CardContent className="pt-0">
          <div className="space-y-4">
            <Input
              label={t('common.soundName')}
              value={soundName}
              onChange={(e) => setSoundName(e.target.value)}
              placeholder={t('common.myCustomSound')}
              autoFocus
            />
            
            <Input
              label={t('common.descriptionOptional')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('common.soundNamePlaceholder')}
              rows={2}
            />
            
            <div className="flex items-center justify-center gap-4">
              <Button
                variant={isPlaying ? 'secondary' : 'primary'}
                size="lg"
                onClick={isPlaying ? pause : play}
                leftIcon={
                  isPlaying ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7-11-7z" /></svg>
                  )
                }
              >
                {isPlaying ? t('audio.pauseRecording') : t('audio.play')}
              </Button>
              
              <Button variant="ghost" size="lg" onClick={stop} leftIcon={<StopIcon className="w-5 h-5" />}>
                {t('audio.stop')}
              </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-black/tertiary rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-${isRTL ? 'l' : 'r'} from-purple-primary to-purple-neon rounded-full transition-all duration-fast`}
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>
              <span className="text-caption font-mono text-lavender/muted w-16">
                {formatTime(currentTime)}
              </span>
              <span className={`text-caption font-mono text-lavender/muted w-16 ${isRTL ? 'text-left' : 'text-right'}`}>
                {formatTime(duration)}
              </span>
            </div>
            
            <Slider
              label={t('audio.previewVolume')}
              min={0}
              max={1}
              step={0.1}
              value={volume}
              onChange={setVolumeLevel}
              valueFormat={(v) => `${Math.round(v * 100)}%`}
            />
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={discardRecording} disabled={saving}>
          {t('common.discard')}
        </Button>
        <Button variant="secondary" onClick={() => { stopRecording(); startRecording(); }} disabled={saving}>
          {t('common.reRecord')}
        </Button>
        <Button onClick={handleSave} loading={saving} disabled={!soundName.trim() || saving}>
          {t('common.saveSound')}
        </Button>
      </div>
    </div>
  )
}

function StopIcon({ className }) {
  return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h12V5H6v14z" /></svg>
}
