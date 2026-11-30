import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react'
import { initAudioContext, playAudioBuffer, decodeAudioData } from '../utils/audioHelpers'
import { getAudioBlob } from '../utils/indexedDB'
import { getBuiltinSoundBlob } from '../utils/builtinSounds'

const AudioContext = createContext(null)

export function AudioProvider({ children }) {
  const [audioContext, setAudioContext] = useState(null)
  const [masterVolume, setMasterVolume] = useState(0.7)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [currentlyPlaying, setCurrentlyPlaying] = useState(null)
  const audioBuffersRef = useRef(new Map())

  useEffect(() => {
    const init = async () => {
      try {
        const ctx = await initAudioContext()
        setAudioContext(ctx)
      } catch (error) {
        console.warn('Web Audio API not available:', error)
      }
    }
    init()
  }, [])

  const loadSound = useCallback(async (id, url) => {
    if (!audioContext) return false
    
    try {
      const response = await fetch(url)
      const arrayBuffer = await response.arrayBuffer()
      const audioBuffer = await decodeAudioData(arrayBuffer, audioContext)
      audioBuffersRef.current.set(id, audioBuffer)
      return true
    } catch (error) {
      console.error(`Failed to load sound ${id}:`, error)
      return false
    }
  }, [audioContext])

  const getAudioBuffer = useCallback(async (soundId, soundType, indexedDBId) => {
    if (!audioContext) return null
    
    let audioBuffer = audioBuffersRef.current.get(soundId)
    
    if (!audioBuffer) {
      let blob = null
      
      if (soundType === 'builtin') {
        blob = await getBuiltinSoundBlob(soundId)
      } else if (indexedDBId) {
        const record = await getAudioBlob(indexedDBId)
        if (record) blob = record.blob
      }
      
      if (blob) {
        try {
          const arrayBuffer = await blob.arrayBuffer()
          audioBuffer = await decodeAudioData(arrayBuffer, audioContext)
          audioBuffersRef.current.set(soundId, audioBuffer)
        } catch (error) {
          console.error(`Failed to decode audio for ${soundId}:`, error)
          return null
        }
      }
    }
    
    return audioBuffer
  }, [audioContext])

  const playSound = useCallback(async (soundId, options = {}) => {
    if (!soundEnabled || !audioContext) return null
    
    const { soundType = 'builtin', indexedDBId, volume: optionVolume = 1, loop = false } = options
    
    try {
      const audioBuffer = await getAudioBuffer(soundId, soundType, indexedDBId)
      
      if (!audioBuffer) {
        console.error(`Could not load audio buffer for ${soundId}`)
        return null
      }
      
      const volume = optionVolume * masterVolume
      const { source, gainNode, stop } = playAudioBuffer(audioContext, audioBuffer, {
        volume,
        loop,
      })
      
      const playbackId = `${soundId}-${Date.now()}`
      setCurrentlyPlaying(playbackId)
      
      source.onended = () => {
        setCurrentlyPlaying(prev => prev === playbackId ? null : prev)
      }
      
      return { stop, gainNode, source }
    } catch (error) {
      console.error(`Failed to play sound ${soundId}:`, error)
      return null
    }
  }, [audioContext, masterVolume, soundEnabled, getAudioBuffer])

  const playCustomSound = useCallback(async (blob, options = {}) => {
    if (!soundEnabled || !audioContext) return null
    
    try {
      const arrayBuffer = await blob.arrayBuffer()
      const audioBuffer = await decodeAudioData(arrayBuffer, audioContext)
      
      const volume = (options.volume ?? 1) * masterVolume
      const { source, gainNode, stop } = playAudioBuffer(audioContext, audioBuffer, {
        volume,
        loop: options.loop ?? false,
      })
      
      const playbackId = `custom-${Date.now()}`
      setCurrentlyPlaying(playbackId)
      
      source.onended = () => {
        setCurrentlyPlaying(prev => prev === playbackId ? null : prev)
      }
      
      return { stop, gainNode, source }
    } catch (error) {
      console.error('Failed to play custom sound:', error)
      return null
    }
  }, [audioContext, masterVolume, soundEnabled])

  const stopSound = useCallback((playbackId) => {
    setCurrentlyPlaying(prev => prev === playbackId ? null : prev)
  }, [])

  const stopAllSounds = useCallback(() => {
    setCurrentlyPlaying(null)
  }, [])

  const setVolume = useCallback((volume) => {
    const clamped = Math.max(0, Math.min(1, volume))
    setMasterVolume(clamped)
  }, [])

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => !prev)
  }, [])

  return (
    <AudioContext.Provider value={{
      audioContext,
      masterVolume,
      soundEnabled,
      currentlyPlaying,
      loadSound,
      playSound,
      playCustomSound,
      stopSound,
      stopAllSounds,
      setVolume,
      toggleSound,
      setSoundEnabled,
    }}>
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within AudioProvider')
  }
  return context
}