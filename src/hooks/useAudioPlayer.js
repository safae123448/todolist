import { useState, useCallback, useRef, useEffect } from 'react'

export function useAudioPlayer() {
  const [currentSound, setCurrentSound] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [loop, setLoop] = useState(false)
  const [error, setError] = useState(null)

  const audioRef = useRef(null)
  const objectUrlRef = useRef(null)

  useEffect(() => {
    audioRef.current = new Audio()
    const audio = audioRef.current
    
    audio.volume = volume
    audio.playbackRate = playbackRate
    audio.loop = loop
    audio.preload = 'metadata'
    
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      if (!loop) setCurrentSound(null)
    }
    const handleError = (e) => setError(e.target.error?.message || 'Playback error')
    
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)
    
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
      audio.pause()
      audio.src = ''
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
      }
    }
  }, [loop])

  const load = useCallback((src, options = {}) => {
    const audio = audioRef.current
    if (!audio) return
    
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
    
    audio.pause()
    audio.currentTime = 0
    setCurrentTime(0)
    setDuration(0)
    setError(null)
    
    if (src instanceof Blob) {
      objectUrlRef.current = URL.createObjectURL(src)
      audio.src = objectUrlRef.current
    } else {
      audio.src = src
    }
    
    if (options.volume !== undefined) {
      audio.volume = options.volume
      setVolume(options.volume)
    }
    if (options.playbackRate !== undefined) {
      audio.playbackRate = options.playbackRate
      setPlaybackRate(options.playbackRate)
    }
    if (options.loop !== undefined) {
      audio.loop = options.loop
      setLoop(options.loop)
    }
    
    setCurrentSound(src)
  }, [])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    
    try {
      await audio.play()
      setIsPlaying(true)
    } catch (err) {
      setError(err.message)
    }
  }, [])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      setIsPlaying(false)
    }
  }, [])

  const toggle = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, play, pause])

  const stop = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
      setCurrentTime(0)
      setIsPlaying(false)
    }
  }, [])

  const seek = useCallback((time) => {
    const audio = audioRef.current
    if (audio) {
      audio.currentTime = Math.max(0, Math.min(time, audio.duration || time))
      setCurrentTime(audio.currentTime)
    }
  }, [])

  const seekForward = useCallback((seconds = 10) => {
    const audio = audioRef.current
    if (audio) seek(audio.currentTime + seconds)
  }, [seek])

  const seekBackward = useCallback((seconds = 10) => {
    const audio = audioRef.current
    if (audio) seek(audio.currentTime - seconds)
  }, [seek])

  const setVolumeLevel = useCallback((level) => {
    const audio = audioRef.current
    const clamped = Math.max(0, Math.min(1, level))
    if (audio) audio.volume = clamped
    setVolume(clamped)
  }, [])

  const setRate = useCallback((rate) => {
    const audio = audioRef.current
    const clamped = Math.max(0.25, Math.min(4, rate))
    if (audio) audio.playbackRate = clamped
    setPlaybackRate(clamped)
  }, [])

  const toggleLoop = useCallback(() => {
    const audio = audioRef.current
    const newLoop = !loop
    if (audio) audio.loop = newLoop
    setLoop(newLoop)
  }, [loop])

  const formatTime = useCallback((time) => {
    if (!time || isNaN(time)) return '0:00'
    const mins = Math.floor(time / 60)
    const secs = Math.floor(time % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }, [])

  return {
    currentSound,
    isPlaying,
    currentTime,
    duration,
    volume,
    playbackRate,
    loop,
    error,
    load,
    play,
    pause,
    toggle,
    stop,
    seek,
    seekForward,
    seekBackward,
    setVolumeLevel,
    setRate,
    toggleLoop,
    formatTime,
    progress: duration > 0 ? currentTime / duration : 0,
  }
}