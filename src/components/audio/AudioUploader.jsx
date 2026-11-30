import { useState, useCallback, useRef, useEffect } from 'react'
import { Button, Input, Card, CardContent, Badge } from '../ui'
import { useLanguage } from '../../contexts/LanguageContext'
import { validateAudioFile, getAudioDuration } from '../../utils/audioHelpers'
import { saveAudioBlob } from '../../utils/indexedDB'
import { classNames } from '../../utils/dateHelpers'

const ACCEPTED_TYPES = '.mp3,.wav,.ogg,.webm,.m4a,.aac'
const MAX_FILES = 10
const MAX_SIZE = 10 * 1024 * 1024 // 10MB

export function AudioUploader({ onComplete, onCancel }) {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef(null)
  const { t, isRTL } = useLanguage()
  
  useEffect(() => {
    loadDurations()
  }, [files])
  
  const handleFilesChange = useCallback((e) => {
    const newFiles = Array.from(e.target.files)
    const validFiles = []
    
    for (const file of newFiles) {
      if (files.length + validFiles.length >= MAX_FILES) break
      
      const validation = validateAudioFile(file)
      if (validation.valid) {
        validFiles.push({
          file,
          name: file.name.replace(/\.[^/.]+$/, ''),
          preview: URL.createObjectURL(file),
          duration: 0,
          status: 'pending',
        })
      }
    }
    
    setFiles(prev => [...prev, ...validFiles])
    e.target.value = ''
  }, [files.length])
  
  const removeFile = useCallback((index) => {
    setFiles(prev => {
      const newFiles = [...prev]
      URL.revokeObjectURL(newFiles[index].preview)
      newFiles.splice(index, 1)
      return newFiles
    })
  }, [])
  
  const updateFileName = useCallback((index, name) => {
    setFiles(prev => {
      const newFiles = [...prev]
      newFiles[index] = { ...newFiles[index], name }
      return newFiles
    })
  }, [])
  
  const loadDurations = useCallback(async () => {
    for (let i = 0; i < files.length; i++) {
      if (files[i].duration === 0) {
        try {
          const dur = await getAudioDuration(files[i].file)
          setFiles(prev => {
            const newFiles = [...prev]
            newFiles[i] = { ...newFiles[i], duration: dur }
            return newFiles
          })
        } catch (error) {
          console.error('Failed to get duration:', error)
        }
      }
    }
  }, [files])
  
  const handleUpload = useCallback(async () => {
    if (files.length === 0) return
    
    setUploading(true)
    setProgress(0)
    
    const results = []
    
    for (let i = 0; i < files.length; i++) {
      const fileData = files[i]
      fileData.status = 'processing'
      setFiles(prev => {
        const newFiles = [...prev]
        newFiles[i] = fileData
        return newFiles
      })
      
      try {
        const duration = fileData.duration > 0 ? fileData.duration : await getAudioDuration(fileData.file)
        const indexedDBId = `upload-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        
        await saveAudioBlob(indexedDBId, fileData.file, { 
          name: fileData.name, 
          description: '', 
          originalName: fileData.file.name 
        })
        
        results.push({
          name: fileData.name,
          description: '',
          indexedDBId,
          mimeType: fileData.file.type,
          duration,
          size: fileData.file.size,
          originalName: fileData.file.name,
        })
        
        fileData.status = 'complete'
      } catch (error) {
        fileData.status = 'error'
        console.error('Upload failed:', error)
      }
      
      setFiles(prev => {
        const newFiles = [...prev]
        newFiles[i] = fileData
        return newFiles
      })
      
      setProgress(Math.round(((i + 1) / files.length) * 100))
    }
    
    setUploading(false)
    onComplete(results)
  }, [files, onComplete])
  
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
  
  return (
    <div className="space-y-5">
      <div className="border-2 border-border/50 rounded-xl p-8 text-center hover:border-purple-primary/50 hover:bg-purple-primary/5 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_TYPES}
          multiple
          onChange={handleFilesChange}
          className="sr-only"
          disabled={uploading}
        />
        <svg className="w-12 h-12 mx-auto text-lavender/muted/50 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
        <p className="text-body text-lavender/muted mb-1">
          {t('audio.dragDrop')}
        </p>
        <p className="text-body-sm text-lavender/muted/50">
          {t('audio.supportedFormats')} • {t('audio.maxFileSize')} • {t('common.upToFiles', { n: MAX_FILES })}
        </p>
      </div>
      
      {files.length > 0 && (
        <div className="space-y-3">
          {files.map((fileData, index) => (
            <Card key={index} className="card-radial" padding="md">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-primary/20 to-purple-neon/20">
                  <svg className="w-6 h-6 text-purple-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                  </svg>
                </div>
                
                <div className="flex-1 min-w-0 space-y-2">
                  <Input
                    value={fileData.name}
                    onChange={(e) => updateFileName(index, e.target.value)}
                    placeholder={t('common.soundName')}
                    className="max-w-xs"
                    inputClassName="py-2 text-body-sm"
                  />
                  
                  <div className="flex items-center gap-4 text-body-sm text-lavender/muted">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-purple-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {formatDuration(fileData.duration)}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5z" />
                      </svg>
                      {formatSize(fileData.file.size)}
                    </span>
                    <Badge variant="purple" size="sm">
                      {fileData.file.type}
                    </Badge>
                  </div>
                  
                  {fileData.status === 'processing' && (
                    <div className="h-1.5 bg-black/tertiary rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-${isRTL ? 'l' : 'r'} from-purple-primary to-purple-neon rounded-full shadow-purple-glow-sm`} style={{ width: `${progress}%` }} />
                    </div>
                  )}
                  
                  {fileData.status === 'complete' && (
                    <Badge variant="success" size="sm">{t('common.success')}</Badge>
                  )}
                  
                  {fileData.status === 'error' && (
                    <Badge variant="danger" size="sm">{t('common.error')}</Badge>
                  )}
                </div>
                
                <Button variant="ghost" size="icon" onClick={() => removeFile(index)} className="text-red-400/70 hover:text-red-300" aria-label={t('common.delete')}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>
            </Card>
          ))}
          
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={onCancel} disabled={uploading}>
              {t('common.cancel')}
            </Button>
            <Button variant="secondary" onClick={() => { setFiles([]); onCancel(); }} disabled={uploading}>
              {t('common.clearAll')}
            </Button>
            <Button onClick={handleUpload} loading={uploading} disabled={files.length === 0 || uploading}>
              {uploading ? `${t('common.loading')} ${progress}%` : t('common.addSounds', { n: files.length })}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
