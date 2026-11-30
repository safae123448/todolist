import { useState, useCallback } from 'react'
import { Card, CardContent, CardTitle, Button, Input, Select, Badge, Modal } from '../ui'
import { formatTime24h } from '../../utils/dateHelpers'
import { CATEGORIES, PRIORITIES } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'
import { REPEAT_DAYS } from '../../utils/sampleData'
import { useLanguage } from '../../contexts/LanguageContext'

export function RecurringTasks({ tasks, onAdd, onUpdate, onDelete, onToggle }) {
  const { t, isRTL, getDayName } = useLanguage()
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  
  const frequencyOptions = [
    { value: 'daily', label: t('common.today') },
    { value: 'weekdays', label: t('common.all') },
    { value: 'weekly', label: t('common.upcoming') },
    { value: 'monthly', label: t('common.upcoming') },
    { value: 'yearly', label: t('common.upcoming') },
  ]
  
  const handleAddTask = useCallback((taskData) => {
    onAdd(taskData)
    setShowForm(false)
    setEditingTask(null)
  }, [onAdd])
  
  const handleUpdateTask = useCallback((taskData) => {
    onUpdate(taskData)
    setShowForm(false)
    setEditingTask(null)
  }, [onUpdate])
  
  const handleDeleteTask = useCallback((id) => {
    onDelete(id)
  }, [onDelete])
  
  const handleEditTask = useCallback((task) => {
    setEditingTask(task)
    setShowForm(true)
  }, [])
  
  const handleNewTask = useCallback(() => {
    setEditingTask(null)
    setShowForm(true)
  }, [])
  
  const getFrequencyLabel = (frequency, dayOfWeek, dayOfMonth) => {
    switch (frequency) {
      case 'daily': return t('common.today')
      case 'weekdays': return t('common.all')
      case 'weekly': return dayOfWeek !== undefined ? `${t('common.upcoming')} ${getDayName(new Date(2024, 0, dayOfWeek + 7))}` : t('common.upcoming')
      case 'monthly': return dayOfMonth ? `${t('common.upcoming')} ${dayOfMonth}` : t('common.upcoming')
      case 'yearly': return t('common.upcoming')
      default: return frequency
    }
  }
  
  return (
    <div className="space-y-4">
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <CardTitle className="mb-0">{t('tasks.recurring')} ({tasks.length})</CardTitle>
        <Button onClick={handleNewTask} leftIcon={<PlusIcon className="w-4 h-4" />}>
          {t('tasks.newTask')}
        </Button>
      </div>
      
      {tasks.length === 0 ? (
        <Card>
          <CardContent className="pt-0 text-center py-12">
            <svg className="w-12 h-12 mx-auto text-softgray/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0012 15a8.967 8.967 0 008.967-8.958M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-body text-softgray/50 mb-1">{t('tasks.noTasks')}</p>
            <p className="text-body-sm text-softgray/40 mb-4">{t('tasks.addFirstTask')}</p>
            <Button onClick={handleNewTask} leftIcon={<PlusIcon className="w-4 h-4" />}>
              {t('tasks.addTask')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => (
            <RecurringTaskCard
              key={task.id}
              task={task}
              frequencyLabel={getFrequencyLabel(task.frequency, task.dayOfWeek, task.dayOfMonth)}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
      
      <RecurringTaskForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingTask(null); }}
        onSubmit={editingTask ? handleUpdateTask : handleAddTask}
        initialData={editingTask}
        categories={CATEGORIES}
        priorities={PRIORITIES}
        frequencyOptions={frequencyOptions}
      />
    </div>
  )
}

function RecurringTaskCard({ task, frequencyLabel, onEdit, onDelete, onToggle }) {
  const priorityColors = {
    urgent: 'bg-red-500/20 text-red-400',
    high: 'bg-yellow-500/20 text-yellow-400',
    medium: 'bg-blue-500/20 text-blue-400',
    low: 'bg-gray-500/20 text-gray-400',
  }
  
  return (
    <Card className={classNames('transition-all', !task.enabled && 'opacity-50')}>
      <div className="p-4">
        <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="flex-1">
            <div className={`flex items-center gap-2 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <h4 className="text-body font-medium text-white">{task.title}</h4>
              <Badge variant="outline" size="sm" className={priorityColors[task.priority]}>
                {t('priorities.' + task.priority)}
              </Badge>
              <Badge variant="outline" size="sm" className="bg-white/10 text-white">
                {frequencyLabel}
              </Badge>
            </div>
            
            {task.description && (
              <p className="text-body-sm text-softgray/50 mb-2">{task.description}</p>
            )}
            
            <div className={`flex flex-wrap items-center gap-3 text-body-sm text-softgray/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {formatTime24h(task.time)}
              </span>
              
              <span className="px-2 py-0.5 rounded-full text-caption" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                {t('categories.' + task.category)}
              </span>
            </div>
          </div>
          
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Badge variant={task.enabled ? 'success' : 'outline'} size="sm">
              {task.enabled ? t('common.active') : t('common.inactive')}
            </Badge>
            <Button variant="ghost" size="iconSm" onClick={() => onToggle(task.id)} aria-label={task.enabled ? t('common.disable') : t('common.enable')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0012 15a8.967 8.967 0 008.967-8.958M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Button>
            <Button variant="ghost" size="iconSm" onClick={() => onEdit(task)} aria-label={t('common.edit')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
              </svg>
            </Button>
            <Button variant="ghost" size="iconSm" onClick={() => onDelete(task.id)} aria-label={t('common.delete')} className="text-red-400/70 hover:text-red-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

function RecurringTaskForm({ isOpen, onClose, onSubmit, initialData, categories, priorities, frequencyOptions }) {
  const { t, isRTL } = useLanguage()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    frequency: 'daily',
    dayOfWeek: null,
    dayOfMonth: null,
    time: '09:00',
    category: 'personal',
    priority: 'medium',
  })
  const [submitting, setSubmitting] = useState(false)
  
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          frequency: initialData.frequency || 'daily',
          dayOfWeek: initialData.dayOfWeek,
          dayOfMonth: initialData.dayOfMonth,
          time: initialData.time || '09:00',
          category: initialData.category || 'personal',
          priority: initialData.priority || 'medium',
        })
      } else {
        setFormData({
          title: '',
          description: '',
          frequency: 'daily',
          dayOfWeek: null,
          dayOfMonth: null,
          time: '09:00',
          category: 'personal',
          priority: 'medium',
        })
      }
      setSubmitting(false)
    }
  }, [isOpen, initialData])
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) return
    
    const submitData = { ...formData }
    if (submitData.frequency !== 'weekly') submitData.dayOfWeek = null
    if (submitData.frequency !== 'monthly') submitData.dayOfMonth = null
    
    setSubmitting(true)
    onSubmit(submitData)
    setSubmitting(false)
  }
  
  const isEditing = !!initialData
  
  if (!isOpen) return null
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? t('tasks.editTask') : t('tasks.newTask')} size="lg">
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
          rows={2}
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Select
            label={t('tasks.recurring')}
            value={formData.frequency}
            onChange={(e) => handleChange('frequency', e.target.value)}
            options={frequencyOptions}
          />
          
          <Select
            label={t('alarms.time')}
            value={formData.time}
            onChange={(e) => handleChange('time', e.target.value)}
            options={generateTimeOptions()}
          />
        </div>
        
        {formData.frequency === 'weekly' && (
          <Select
            label={t('alarms.repeatDays')}
            value={formData.dayOfWeek !== null ? formData.dayOfWeek.toString() : ''}
            onChange={(e) => handleChange('dayOfWeek', e.target.value ? parseInt(e.target.value) : null)}
            options={[
              { value: '', label: t('alarms.selectDay') },
              ...REPEAT_DAYS.map(d => ({ value: d.id.toString(), label: t(`days.short.${d.name.toLowerCase()}`) })),
            ]}
          />
        )}
        
        {formData.frequency === 'monthly' && (
          <Input
            label={t('tasks.dueDate')}
            type="number"
            value={formData.dayOfMonth || ''}
            onChange={(e) => handleChange('dayOfMonth', e.target.value ? parseInt(e.target.value) : null)}
            placeholder="1-31"
            inputClassName="max-w-xs"
          />
        )}
        
        <div className="grid grid-cols-2 gap-4">
          <Select
            label={t('planner.category')}
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            options={categories.map(c => ({ value: c.id, label: t('categories.' + c.id) }))}
          />
          
          <Select
            label={t('tasks.priority')}
            value={formData.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            options={priorities.map(p => ({ value: p.id, label: t('priorities.' + p.id) }))}
          />
        </div>
        
        <div className={`flex justify-end gap-3 pt-2 ${isRTL ? 'justify-start' : ''}`}>
          <Button variant="ghost" type="button" onClick={onClose} disabled={submitting}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={submitting} disabled={!formData.title.trim()}>
            {isEditing ? t('common.save') : t('tasks.createTask')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

function generateTimeOptions() {
  const options = []
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      options.push({ value: time, label: time })
    }
  }
  return options
}

function PlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}
