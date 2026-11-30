import { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { Modal, Input, Dropdown, Button } from '../ui'
import { validateForm, timeBlockRules } from '../../utils/validation'
import { timeToMinutes, getConflictingBlocks, classNames } from '../../utils/dateHelpers'
import { CATEGORIES, PRIORITIES } from '../../utils/sampleData'

export function TimeBlockForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  categories,
  priorities,
  existingBlocks = [],
  excludeId = null,
}) {
  const { t, isRTL } = useLanguage()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '09:00',
    endTime: '10:00',
    category: 'work',
    priority: 'medium',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [conflicts, setConflicts] = useState([])
  
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          startTime: initialData.startTime || '09:00',
          endTime: initialData.endTime || '10:00',
          category: initialData.category || 'work',
          priority: initialData.priority || 'medium',
        })
      } else {
        const now = new Date()
        const nextHour = new Date(now.getTime() + 60 * 60 * 1000)
        setFormData({
          title: '',
          description: '',
          startTime: now.toTimeString().slice(0, 5),
          endTime: nextHour.toTimeString().slice(0, 5),
          category: 'work',
          priority: 'medium',
        })
      }
      setErrors({})
      setConflicts([])
    }
  }, [isOpen, initialData])
  
  useEffect(() => {
    if (formData.startTime && formData.endTime) {
      const testBlock = { startTime: formData.startTime, endTime: formData.endTime, date: new Date().toISOString().split('T')[0] }
      const conflicting = getConflictingBlocks(existingBlocks, testBlock, excludeId)
      setConflicts(conflicting)
    }
  }, [formData.startTime, formData.endTime, existingBlocks, excludeId])
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateForm(formData, timeBlockRules)
    
    if (conflicts.length > 0) {
      validation.errors.conflict = `${t('planner.conflictsWith')} ${conflicts.length} ${t('planner.addBlock').toLowerCase()}${conflicts.length !== 1 ? 's' : ''}`
      validation.valid = false
    }
    
    setErrors(validation.errors)
    
    if (validation.valid) {
      setSubmitting(true)
      onSubmit(formData)
      setSubmitting(false)
    }
  }
  
const isEditing = !!initialData
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? t('planner.editTimeBlock') : t('planner.newTimeBlock')}
      size="md"
    >
      <form onSubmit={handleSubmit} className={classNames('space-y-4', isRTL && 'rtl')}>
        <Input
          label={t('planner.blockTitle')}
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          error={errors.title}
          placeholder={t('planner.blockTitle')}
          autoFocus
          required
        />
        
        <Input
          label={t('common.description')}
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder={t('common.optional')}
          rows={3}
        />
        
        <div className={classNames('grid grid-cols-2 gap-4', isRTL && 'rtl')}>
          <Dropdown
            label={t('planner.startTime')}
            value={formData.startTime}
            onChange={(value) => handleChange('startTime', value)}
            error={errors.startTime}
            options={generateTimeOptions()}
          />
  
          <Dropdown
            label={t('planner.endTime')}
            value={formData.endTime}
            onChange={(value) => handleChange('endTime', value)}
            error={errors.endTime}
            options={generateTimeOptions(formData.startTime)}
          />
        </div>
  
        <Dropdown
          label={t('planner.category')}
          value={formData.category}
          onChange={(value) => handleChange('category', value)}
          options={categories.map(c => ({ value: c.id, label: t(`categories.${c.id}`) }))}
        />
  
        <Dropdown
          label={t('planner.priority')}
          value={formData.priority}
          onChange={(value) => handleChange('priority', value)}
          options={priorities.map(p => ({ value: p.id, label: t(`priorities.${p.id}`) }))}
        />
        
        {conflicts.length > 0 && (
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
            <div className="flex items-center gap-2 text-yellow-300 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
              </svg>
              <span className="text-body-sm font-medium">{t('planner.schedulingConflict')}</span>
            </div>
            <p className="text-body-sm text-yellow-200">
              {t('planner.conflictsWith')} {conflicts.length} {t('planner.addBlock').toLowerCase()}{conflicts.length !== 1 ? 's' : ''}:
            </p>
            <ul className="mt-2 space-y-1">
              {conflicts.map(c => (
                <li key={c.id} className="text-body-sm text-yellow-200/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500" />
                  {c.title} ({c.startTime} - {c.endTime})
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {errors.conflict && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-body-sm">
            {errors.conflict}
          </div>
        )}
        
        <div className={classNames('flex justify-end gap-3 pt-2', isRTL && 'justify-start')}>
          <Button variant="ghost" type="button" onClick={onClose} disabled={submitting}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? t('planner.saveChanges') : t('planner.createBlock')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

function generateTimeOptions(afterTime = null) {
  const options = []
  const startHour = afterTime ? Math.max(0, timeToMinutes(afterTime) / 60) : 0
  
  for (let hour = Math.floor(startHour); hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      if (hour === Math.floor(startHour) && minute < (afterTime ? timeToMinutes(afterTime) % 60 : 0)) continue
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      options.push({ value: time, label: time })
    }
  }
  
  return options
}