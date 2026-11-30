import { useState, useEffect, useRef } from 'react'
import { useAudioPlayer } from '../../hooks/useAudioPlayer'
import { Button, Badge } from '../ui'
import { useLanguage } from '../../contexts/LanguageContext'
import { BUILTIN_SOUNDS } from '../../utils/sampleData'
import { getBuiltinSoundURL, BUILTIN_SOUNDS_METADATA } from '../../utils/builtinSounds'
import { classNames } from '../../utils/dateHelpers'

export function BuiltinSounds() {
  const { load, play, pause, stop, isPlaying, currentTime, duration, volume, setVolumeLevel, formatTime, progress } = useAudioPlayer()
  const { t, isRTL } = useLanguage()
  const [playingId, setPlayingId] = useState(null)
  const [soundUrls, setSoundUrls] = useState({})
  const loadingRef = useRef({})
  
  const alarmSounds = BUILTIN_SOUNDS.filter(s => s.category === 'alarm')
  const timerSounds = BUILTIN_SOUNDS.filter(s => s.category === 'timer')
  const notificationSounds = BUILTIN_SOUNDS.filter(s => s.category === 'notification')
  
  useEffect(() => {
    const loadUrls = async () => {
      const urls = {}
      for (const sound of BUILTIN_SOUNDS) {
        try {
          urls[sound.id] = await getBuiltinSoundURL(sound.id)
        } catch (error) {
          console.error(`Failed to load built-in sound ${sound.id}:`, error)
        }
      }
      setSoundUrls(urls)
    }
    loadUrls()
  }, [])
  
  const handlePlay = (soundId) => {
    if (playingId === soundId && isPlaying) {
      pause()
      setPlayingId(null)
    } else {
      const url = soundUrls[soundId]
      if (url) {
        load(url)
        play()
        setPlayingId(soundId)
      }
    }
  }
  
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-body-sm font-medium text-lavender mb-3">{t('audio.alarmSounds')}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {alarmSounds.map(sound => (
            <BuiltinSoundCard
              key={sound.id}
              sound={sound}
              playing={playingId === sound.id && isPlaying}
              progress={playingId === sound.id ? progress : 0}
              currentTime={playingId === sound.id ? currentTime : 0}
              duration={sound.duration}
              volume={volume}
              onPlay={() => handlePlay(sound.id)}
              onStop={stop}
              formatTime={formatTime}
              formatDuration={formatDuration}
              setVolumeLevel={setVolumeLevel}
            />
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="text-body-sm font-medium text-lavender mb-3">{t('audio.timerSounds')}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {timerSounds.map(sound => (
            <BuiltinSoundCard
              key={sound.id}
              sound={sound}
              playing={playingId === sound.id && isPlaying}
              progress={playingId === sound.id ? progress : 0}
              currentTime={playingId === sound.id ? currentTime : 0}
              duration={sound.duration}
              volume={volume}
              onPlay={() => handlePlay(sound.id)}
              onStop={stop}
              formatTime={formatTime}
              formatDuration={formatDuration}
              setVolumeLevel={setVolumeLevel}
            />
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="text-body-sm font-medium text-lavender mb-3">{t('audio.notificationSounds')}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {notificationSounds.map(sound => (
            <BuiltinSoundCard
              key={sound.id}
              sound={sound}
              playing={playingId === sound.id && isPlaying}
              progress={playingId === sound.id ? progress : 0}
              currentTime={playingId === sound.id ? currentTime : 0}
              duration={sound.duration}
              volume={volume}
              onPlay={() => handlePlay(sound.id)}
              onStop={stop}
              formatTime={formatTime}
              formatDuration={formatDuration}
              setVolumeLevel={setVolumeLevel}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function BuiltinSoundCard({ sound, playing, progress, currentTime, duration, volume, onPlay, onStop, formatTime, formatDuration, setVolumeLevel }) {
  return (
    <div className="bg-black/tertiary/80 rounded-xl border border-border/50 p-4 transition-all hover:border-purple-primary/30 backdrop-blur-sm card-radial">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="text-body font-medium text-white">{sound.name}</h4>
          <p className="text-body-sm text-lavender/muted">{formatDuration(sound.duration)}</p>
        </div>
        <Badge variant="purple" size="sm">{t('audio.builtin')}</Badge>
      </div>
      
      <div className="flex items-center gap-3">
        <Button
          variant={playing ? 'secondary' : 'primary'}
          size="sm"
          onClick={onPlay}
          leftIcon={
            playing ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7-11-7z" /></svg>
            )
          }
        >
          {playing ? t('audio.pauseRecording') : t('audio.play')}
        </Button>
        
        {playing && (
          <Button variant="ghost" size="sm" onClick={onStop} leftIcon={<StopIcon className="w-4 h-4" />}>
            {t('audio.stop')}
          </Button>
        )}
        
        <div className="flex-1 h-1.5 bg-black/tertiary rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-${isRTL ? 'l' : 'r'} from-purple-primary to-purple-neon rounded-full transition-all duration-fast shadow-purple-glow-sm`}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        
        <span className={`text-caption font-mono text-lavender/muted w-16 ${isRTL ? 'text-left' : 'text-right'}`}>
          {formatTime(currentTime)}
        </span>
        <span className="text-caption font-mono text-lavender/muted w-16">
          {formatDuration(duration)}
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
  )
}

function StopIcon({ className }) {
  return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h12V5H6v14z" /></svg>
}
