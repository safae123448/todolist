import { useState, useEffect } from 'react'
import { Modal, Input, Dropdown, Button, Badge } from '../ui'
import { CATEGORIES, PRIORITIES, BUILTIN_SOUNDS } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'
import { useLanguage } from '../../contexts/LanguageContext'
import { useApp } from '../../contexts/AppContext'

export function TaskForm({ isOpen, onClose, onSubmit, initialData, categories, priorities }) {
  const { t, isRTL } = useLanguage()
  const { state } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'personal',
    dueDate: '',
    tags: '',
    subtasks: [],
    sound: '',
  })
  const [subtaskInput, setSubtaskInput] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          priority: initialData.priority || 'medium',
          category: initialData.category || 'personal',
          dueDate: initialData.dueDate ? initialData.dueDate.split('T')[0] : '',
          tags: initialData.tags?.join(', ') || '',
          subtasks: initialData.subtasks?.map(s => s.title) || [],
          sound: initialData.sound || '',
        })
      } else {
        setFormData({
          title: '',
          description: '',
          priority: 'medium',
          category: 'personal',
          dueDate: '',
          tags: '',
          subtasks: [],
          sound: '',
        })
      }
      setSubtaskInput('')
      setSubmitting(false)
    }
  }, [isOpen, initialData])

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      setFormData(prev => ({
        ...prev,
        subtasks: [...prev.subtasks, subtaskInput.trim()],
      }))
      setSubtaskInput('')
    }
  }

  const handleRemoveSubtask = (index) => {
    setFormData(prev => ({
      ...prev,
      subtasks: prev.subtasks.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    setSubmitting(true)
    onSubmit({
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      subtasks: formData.subtasks.map(title => ({ title, completed: false })),
    })
    setSubmitting(false)
  }

  const isEditing = !!initialData

  const soundOptions = [
    { value: '', label: t('tasks.noSound') },
    { value: 'builtin_soft_bell', label: 'Soft Bell (Built-in)' },
    { value: 'builtin_gentle_chime', label: 'Gentle Chime (Built-in)' },
    { value: 'builtin_rain_ambient', label: 'Rain Ambient (Built-in)' },
    ...state.customSounds.map(s => ({ value: s.id, label: `${s.name} (${s.type === 'recorded' ? t('common.recorded') : t('common.uploaded')})` })),
  ]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? t('tasks.editTask') : t('tasks.newTask')}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={t('tasks.taskTitle')}
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder={t('tasks.taskTitle')}
          required
          autoFocus
        />

        <Input
          label={t('planner.description')}
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder={t('common.optional')}
          rows={3}
        />

        <div className="grid grid-cols-2 gap-4">
          <Dropdown
            label={t('tasks.priority')}
            value={formData.priority}
            onChange={(value) => handleChange('priority', value)}
            options={priorities.map(p => ({ value: p.id, label: t('priorities.' + p.id) }))}
          />

          <Dropdown
            label={t('planner.category')}
            value={formData.category}
            onChange={(value) => handleChange('category', value)}
            options={categories.map(c => ({ value: c.id, label: t('categories.' + c.id) }))}
          />
        </div>

        <Input
          label={t('tasks.dueDate')}
          type="date"
          value={formData.dueDate}
          onChange={(e) => handleChange('dueDate', e.target.value)}
        />

        <Input
          label={t('tasks.tags')}
          value={formData.tags}
          onChange={(e) => handleChange('tags', e.target.value)}
          placeholder={t('tasks.tags')}
        />

        <Dropdown
          label={t('tasks.reminderSound')}
          value={formData.sound}
          onChange={(value) => handleChange('sound', value)}
          options={soundOptions}
        />

        <div>
          <label className="block text-body-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>{t('tasks.subtasks')}</label>
          <div className="space-y-2">
            {formData.subtasks.map((subtask, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={subtask}
                  onChange={(e) => {
                    const newSubtasks = [...formData.subtasks]
                    newSubtasks[index] = e.target.value
                    setFormData(prev => ({ ...prev, subtasks: newSubtasks }))
                  }}
                  placeholder={t('tasks.subtasks')}
                  inputClassName="flex-1"
                />
                <Button variant="ghost" size="iconSm" onClick={() => handleRemoveSubtask(index)} aria-label={t('common.delete')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>
            ))}

            <div className="flex gap-2">
              <Input
                value={subtaskInput}
                onChange={(e) => setSubtaskInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
                placeholder={t('tasks.addSubtask')}
                inputClassName="flex-1"
              />
              <Button type="button" variant="secondary" onClick={handleAddSubtask} disabled={!subtaskInput.trim()}>
                {t('common.add')}
              </Button>
            </div>
          </div>
        </div>

        <div className={`flex justify-end gap-3 pt-2 ${isRTL ? 'justify-start' : ''}`}>
          <Button variant="ghost" type="button" onClick={onClose} disabled={submitting}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? t('common.save') : t('tasks.createTask')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
