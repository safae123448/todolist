const SAMPLE_RATE = 44100

function createAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  return new AudioContext({ sampleRate: SAMPLE_RATE })
}

function createBuffer(ctx, duration, generator) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] = generator(i / ctx.sampleRate, i)
  }
  return buffer
}

function bufferToWavBlob(buffer) {
  const numChannels = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const length = buffer.length * numChannels * 2
  const arrayBuffer = new ArrayBuffer(44 + length)
  const view = new DataView(arrayBuffer)
  
  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i))
    }
  }
  
  writeString(0, 'RIFF')
  view.setUint32(4, 36 + length, true)
  writeString(8, 'WAVE')
  writeString(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * numChannels * 2, true)
  view.setUint16(32, numChannels * 2, true)
  view.setUint16(34, 16, true)
  writeString(36, 'data')
  view.setUint32(40, length, true)
  
  const data = buffer.getChannelData(0)
  let offset = 44
  for (let i = 0; i < data.length; i++) {
    const sample = Math.max(-1, Math.min(1, data[i]))
    view.setInt16(offset, sample * 0x7FFF, true)
    offset += 2
  }
  
  return new Blob([arrayBuffer], { type: 'audio/wav' })
}

export function generateSoftBell(duration = 4) {
  const ctx = createAudioContext()
  
  const buffer = createBuffer(ctx, duration, (t, i) => {
    const freq = 523.25
    const decay = Math.exp(-t * 1.5)
    const modulator = Math.sin(2 * Math.PI * freq * t) * decay
    const envelope = Math.exp(-t * 0.8)
    return modulator * envelope * 0.3
  })
  
  ctx.close()
  return bufferToWavBlob(buffer)
}

export function generateGentleChime(duration = 3) {
  const ctx = createAudioContext()
  
  const buffer = createBuffer(ctx, duration, (t, i) => {
    const freq1 = 659.25
    const freq2 = 880
    const freq3 = 1046.5
    const decay1 = Math.exp(-t * 1.2)
    const decay2 = Math.exp(-t * 1.5)
    const decay3 = Math.exp(-t * 1.8)
    
    const tone1 = Math.sin(2 * Math.PI * freq1 * t) * decay1
    const tone2 = Math.sin(2 * Math.PI * freq2 * t) * decay2 * 0.5
    const tone3 = Math.sin(2 * Math.PI * freq3 * t) * decay3 * 0.3
    
    const envelope = Math.exp(-t * 0.6)
    return (tone1 + tone2 + tone3) * envelope * 0.25
  })
  
  ctx.close()
  return bufferToWavBlob(buffer)
}

export function generateRainAmbient(duration = 10) {
  const ctx = createAudioContext()
  
  const buffer = createBuffer(ctx, duration, (t, i) => {
    let sample = 0
    
    for (let layer = 0; layer < 8; layer++) {
      const freq = 200 + Math.random() * 2000
      const phase = Math.random() * Math.PI * 2
      const amplitude = (Math.random() * 0.5 + 0.1) * 0.1
      const decay = Math.exp(-t * (0.1 + Math.random() * 0.3))
      sample += Math.sin(2 * Math.PI * freq * t + phase) * amplitude * decay
    }
    
    const noise = (Math.random() * 2 - 1) * 0.05 * Math.exp(-t * 0.05)
    const envelope = 0.3 + 0.7 * Math.exp(-t * 0.02)
    
    return (sample + noise) * envelope * 0.4
  })
  
  ctx.close()
  return bufferToWavBlob(buffer)
}

export function generateBuiltinSounds() {
  return {
    'builtin_soft_bell': {
      id: 'builtin_soft_bell',
      name: 'Soft Bell',
      duration: 4,
      category: 'alarm',
      blob: generateSoftBell(4),
    },
    'builtin_gentle_chime': {
      id: 'builtin_gentle_chime',
      name: 'Gentle Chime',
      duration: 3,
      category: 'alarm',
      blob: generateGentleChime(3),
    },
    'builtin_rain_ambient': {
      id: 'builtin_rain_ambient',
      name: 'Rain Ambient',
      duration: 10,
      category: 'alarm',
      blob: generateRainAmbient(10),
    },
  }
}

export async function getBuiltinSoundBlob(soundId) {
  const sounds = generateBuiltinSounds()
  const sound = sounds[soundId]
  if (!sound) return null
  return sound.blob
}

export async function getBuiltinSoundURL(soundId) {
  const blob = await getBuiltinSoundBlob(soundId)
  if (!blob) return null
  return URL.createObjectURL(blob)
}

export const BUILTIN_SOUND_IDS = {
  SOFT_BELL: 'builtin_soft_bell',
  GENTLE_CHIME: 'builtin_gentle_chime',
  RAIN_AMBIENT: 'builtin_rain_ambient',
}

export const BUILTIN_SOUNDS_METADATA = {
  [BUILTIN_SOUND_IDS.SOFT_BELL]: {
    id: BUILTIN_SOUND_IDS.SOFT_BELL,
    name: 'Soft Bell',
    duration: 4,
    category: 'alarm',
    type: 'builtin',
  },
  [BUILTIN_SOUND_IDS.GENTLE_CHIME]: {
    id: BUILTIN_SOUND_IDS.GENTLE_CHIME,
    name: 'Gentle Chime',
    duration: 3,
    category: 'alarm',
    type: 'builtin',
  },
  [BUILTIN_SOUND_IDS.RAIN_AMBIENT]: {
    id: BUILTIN_SOUND_IDS.RAIN_AMBIENT,
    name: 'Rain Ambient',
    duration: 10,
    category: 'alarm',
    type: 'builtin',
  },
}