import { useState, useCallback, useRef, useEffect } from 'react'
import { saveAudioBlob } from '../utils/indexedDB'

const SUPPORTED_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/ogg;codecs=opus',
  'audio/ogg',
  'audio/mp4',
  'audio/mpeg',
]

function getSupportedMimeType() {
  for (const mimeType of SUPPORTED_MIME_TYPES) {
    if (MediaRecorder.isTypeSupported(mimeType)) {
      return mimeType
    }
  }
  return 'audio/webm'
}

export function useMediaRecorder(options = {}) {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioBlob, setAudioBlob] = useState(null)
  const [audioBlobId, setAudioBlobId] = useState(null)
  const [error, setError] = useState(null)
  const [permissionDenied, setPermissionDenied] = useState(false)

  const mediaRecorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)
  const startTimeRef = useRef(null)
  const pausedTimeRef = useRef(0)

  const mimeType = options.mimeType || getSupportedMimeType()
  const timeslice = options.timeslice || 1000

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const startRecording = useCallback(async () => {
    setError(null)
    setPermissionDenied(false)
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      })
      
      streamRef.current = stream
      chunksRef.current = []
      pausedTimeRef.current = 0
      
      const mediaRecorder = new MediaRecorder(stream, { mimeType })
      mediaRecorderRef.current = mediaRecorder
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }
      
      mediaRecorder.onerror = (e) => {
        setError(e.error?.message || 'Recording failed')
        stopRecording()
      }
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType })
        setAudioBlob(blob)
        stream.getTracks().forEach(track => track.stop())
      }
      
      mediaRecorder.start(timeslice)
      setIsRecording(true)
      setIsPaused(false)
      startTimeRef.current = Date.now()
      
      timerRef.current = setInterval(() => {
        setRecordingTime(Math.floor((Date.now() - startTimeRef.current - pausedTimeRef.current) / 1000))
      }, 1000)
      
    } catch (err) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionDenied(true)
        setError('Microphone permission denied. Please allow microphone access in browser settings.')
      } else {
        setError(err.message || 'Failed to start recording')
      }
    }
  }, [mimeType, timeslice])

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
    
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    
    setIsRecording(false)
    setIsPaused(false)
    setRecordingTime(0)
  }, [])

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause()
      setIsPaused(true)
      pausedTimeRef.current += Date.now() - startTimeRef.current
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [])

  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume()
      setIsPaused(false)
      startTimeRef.current = Date.now()
      timerRef.current = setInterval(() => {
        setRecordingTime(Math.floor((Date.now() - startTimeRef.current - pausedTimeRef.current) / 1000))
      }, 1000)
    }
  }, [])

  const discardRecording = useCallback(() => {
    stopRecording()
    setAudioBlob(null)
    setAudioBlobId(null)
    chunksRef.current = []
  }, [stopRecording])

  const saveToIndexedDB = useCallback(async (metadata = {}) => {
    if (!audioBlob) return null
    const id = `rec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    try {
      await saveAudioBlob(id, audioBlob, { ...metadata, mimeType, originalName: metadata.name || 'Recording' })
      setAudioBlobId(id)
      return id
    } catch (err) {
      console.error('Failed to save to IndexedDB:', err)
      return null
    }
  }, [audioBlob, mimeType])

  const getAudioUrl = useCallback(() => {
    if (!audioBlob) return null
    return URL.createObjectURL(audioBlob)
  }, [audioBlob])

  const getBase64 = useCallback(async () => {
    if (!audioBlob) return null
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result)
      reader.readAsDataURL(audioBlob)
    })
  }, [audioBlob])

  const getDuration = useCallback(async () => {
    if (!audioBlob) return 0
    return new Promise((resolve) => {
      const audio = new Audio()
      audio.onloadedmetadata = () => {
        resolve(audio.duration)
        URL.revokeObjectURL(audio.src)
      }
      audio.src = URL.createObjectURL(audioBlob)
    })
  }, [audioBlob])

  return {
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
    getBase64,
    getDuration,
  }
}