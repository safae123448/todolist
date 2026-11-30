export async function initAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) {
    throw new Error('Web Audio API not supported')
  }
  const ctx = new AudioContext()
  if (ctx.state === 'suspended') {
    await ctx.resume()
  }
  return ctx
}

export async function decodeAudioData(arrayBuffer, audioContext) {
  return new Promise((resolve, reject) => {
    audioContext.decodeAudioData(
      arrayBuffer,
      resolve,
      reject
    )
  })
}

export function createAudioElement(src, options = {}) {
  const audio = new Audio(src)
  audio.volume = options.volume ?? 1
  audio.loop = options.loop ?? false
  audio.preload = 'auto'
  return audio
}

export function createGainNode(audioContext, initialVolume = 1) {
  const gainNode = audioContext.createGain()
  gainNode.gain.value = initialVolume
  return gainNode
}

export function connectAudioGraph(source, ...nodes) {
  let current = source
  for (const node of nodes) {
    current.connect(node)
    current = node
  }
  return current
}

export function playAudioBuffer(audioContext, audioBuffer, options = {}) {
  const source = audioContext.createBufferSource()
  source.buffer = audioBuffer
  source.loop = options.loop ?? false
  
  const gainNode = createGainNode(audioContext, options.volume ?? 1)
  connectAudioGraph(source, gainNode, audioContext.destination)
  
  source.start(0, options.offset ?? 0)
  return { source, gainNode, stop: () => source.stop() }
}

export async function recordAudio(options = {}) {
  const constraints = {
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
      ...options.constraints,
    },
  }

  const stream = await navigator.mediaDevices.getUserMedia(constraints)
  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: options.mimeType || 'audio/webm;codecs=opus',
  })

  const chunks = []
  
  return new Promise((resolve, reject) => {
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data)
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: mediaRecorder.mimeType })
      stream.getTracks().forEach(track => track.stop())
      resolve(blob)
    }

    mediaRecorder.onerror = (e) => {
      stream.getTracks().forEach(track => track.stop())
      reject(e.error)
    }

    mediaRecorder.start(options.timeslice || 1000)
  })
}

export function stopRecording(mediaRecorder) {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop()
  }
}

export function createAudioUrl(blob) {
  return URL.createObjectURL(blob)
}

export function revokeAudioUrl(url) {
  URL.revokeObjectURL(url)
}

export async function blobToArrayBuffer(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsArrayBuffer(blob)
  })
}

export async function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

export function getAudioDuration(blob) {
  return new Promise((resolve) => {
    const audio = new Audio()
    audio.onloadedmetadata = () => {
      resolve(audio.duration)
      URL.revokeObjectURL(audio.src)
    }
    audio.src = URL.createObjectURL(blob)
  })
}

export function createSilentAudio(duration = 1) {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  const ctx = new AudioContext()
  const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate)
  return buffer
}

export function validateAudioFile(file) {
  const validTypes = ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/webm', 'audio/mp4', 'audio/aac']
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Unsupported audio format. Please use MP3, WAV, OGG, or WebM.' }
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 10MB limit.' }
  }
  
  return { valid: true }
}