import { useState, useCallback } from 'react'
import { Card, CardContent, CardTitle, Button, Input, Select, Badge, Modal } from '../ui'
import { formatTime24h } from '../../utils/dateHelpers'
import { CATEGORIES } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'
import { REPEAT_DAYS } from '../../utils/sampleData'
import { useLanguage } from '../../contexts/LanguageContext'

export function Routines({ routines, onAdd, onUpdate, onDelete, onToggle }) {
  const { t, isRTL } = useLanguage()
  const [showForm, setShowForm] = useState(false)
  const [editingRoutine, setEditingRoutine] = useState(null)
  
  const handleAddRoutine = useCallback((routineData) => {
    onAdd(routineData)
    setShowForm(false)
    setEditingRoutine(null)
  }, [onAdd])
  
  const handleUpdateRoutine = useCallback((routineData) => {
    onUpdate(routineData)
    setShowForm(false)
    setEditingRoutine(null)
  }, [onUpdate])
  
  const handleDeleteRoutine = useCallback((id) => {
    onDelete(id)
  }, [onDelete])
  
  const handleEditRoutine = useCallback((routine) => {
    setEditingRoutine(routine)
    setShowForm(true)
  }, [])
  
  const handleNewRoutine = useCallback(() => {
    setEditingRoutine(null)
    setShowForm(true)
  }, [])
  
  return (
    <div className="space-y-4">
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <CardTitle className="mb-0">{t('tasks.routines')} ({routines.length})</CardTitle>
        <Button onClick={handleNewRoutine} leftIcon={<PlusIcon className="w-4 h-4" />}>
          {t('tasks.newTask')}
        </Button>
      </div>
      
      {routines.length === 0 ? (
        <Card>
          <CardContent className="pt-0 text-center py-12">
            <svg className="w-12 h-12 mx-auto text-softgray/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0012 15a8.967 8.967 0 008.967-8.958M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
            <p className="text-body text-softgray/50 mb-1">{t('tasks.noTasks')}</p>
            <p className="text-body-sm text-softgray/40 mb-4">{t('tasks.addFirstTask')}</p>
            <Button onClick={handleNewRoutine} leftIcon={<PlusIcon className="w-4 h-4" />}>
              {t('tasks.addTask')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {routines.map(routine => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              onEdit={handleEditRoutine}
              onDelete={handleDeleteRoutine}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
      
      <RoutineForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingRoutine(null); }}
        onSubmit={editingRoutine ? handleUpdateRoutine : handleAddRoutine}
        initialData={editingRoutine}
        categories={CATEGORIES}
      />
    </div>
  )
}

function RoutineCard({ routine, onEdit, onDelete, onToggle }) {
  return (
    <Card className={classNames('transition-all', !routine.enabled && 'opacity-50')}>
      <div className="p-4">
        <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5">
              <svg className="w-5 h-5 text-softgray" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0012 15a8.967 8.967 0 008.967-8.958M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-body font-medium text-white">{routine.name}</h4>
              <p className="text-body-sm text-softgray/50">{routine.description}</p>
            </div>
          </div>
          
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Badge variant={routine.enabled ? 'success' : 'outline'} size="sm">
              {routine.enabled ? t('common.active') : t('common.inactive')}
            </Badge>
            <Button variant="ghost" size="iconSm" onClick={() => onToggle(routine.id)} aria-label={routine.enabled ? t('common.disable') : t('common.enable')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0012 15a8.967 8.967 0 008.967-8.958M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Button>
          </div>
        </div>
        
        <div className={`mt-4 flex flex-wrap items-center gap-3 text-body-sm text-softgray/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatTime24h(routine.time)}
          </span>
          
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75z" />
            </svg>
            {routine.days.map(d => getDayName(new Date(2024, 0, d + 7), true)).join(', ')}
          </span>
          
          <span className="px-2 py-0.5 rounded-full text-caption" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
            {routine.tasks.length} {t('tasks.subtasks')}
          </span>
        </div>
        
        <div className={`mt-3 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button variant="ghost" size="iconSm" onClick={() => onEdit(routine)} aria-label={t('tasks.editTask')}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
            </svg>
          </Button>
          <Button variant="ghost" size="iconSm" onClick={() => onDelete(routine.id)} aria-label={t('common.delete')} className="text-red-400/70 hover:text-red-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </Button>
        </div>
      </div>
    </Card>
  )
}

function RoutineForm({ isOpen, onClose, onSubmit, initialData, categories }) {
  const { t, isRTL } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    time: '07:00',
    days: [],
    tasks: [],
    category: 'personal',
  })
  const [taskInput, setTaskInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name || '',
          description: initialData.description || '',
          time: initialData.time || '07:00',
          days: initialData.days || [],
          tasks: initialData.tasks?.map(t => t.title) || [],
          category: initialData.category || 'personal',
        })
      } else {
        setFormData({
          name: '',
          description: '',
          time: '07:00',
          days: [],
          tasks: [],
          category: 'personal',
        })
      }
      setTaskInput('')
      setSubmitting(false)
    }
  }, [isOpen, initialData])
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }
  
  const handleDayChange = (day) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day].sort((a, b) => a - b)
    }))
  }
  
  const handleAddTask = () => {
    if (taskInput.trim()) {
      setFormData(prev => ({
        ...prev,
        tasks: [...prev.tasks, taskInput.trim()],
      }))
      setTaskInput('')
    }
  }
  
  const handleRemoveTask = (index) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter((_, i) => i !== index),
    }))
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || formData.days.length === 0) return
    
    setSubmitting(true)
    onSubmit({
      ...formData,
      tasks: formData.tasks.map(title => ({ title, completed: false })),
    })
    setSubmitting(false)
  }
  
  const isEditing = !!initialData
  
  if (!isOpen) return null
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? t('tasks.editTask') : t('tasks.newTask')} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={t('tasks.taskTitle')}
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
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
            label={t('alarms.time')}
            value={formData.time}
            onChange={(e) => handleChange('time', e.target.value)}
            options={generateTimeOptions()}
          />
          
          <Select
            label={t('planner.category')}
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            options={categories.map(c => ({ value: c.id, label: t('categories.' + c.id) }))}
          />
        </div>
        
        <div>
          <label className="block text-body-sm font-medium text-softgray mb-2">{t('alarms.repeatDays')}</label>
          <div className="flex flex-wrap gap-2">
            {REPEAT_DAYS.map(day => (
              <button
                key={day.id}
                type="button"
                onClick={() => handleDayChange(day.id)}
                className={classNames(
                  'px-3 py-2 rounded-xl text-body-sm font-medium transition-all border',
                  formData.days.includes(day.id)
                    ? 'bg-white text-charcoal border-white'
                    : 'bg-charcoal text-softgray border-border hover:border-softgray/50'
                )}
              >
                {day.short}
              </button>
            ))}
          </div>
          {formData.days.length === 0 && (
            <p className="mt-1 text-body-sm text-red-400">{t('alarms.selectDay')}</p>
          )}
        </div>
        
        <div>
          <label className="block text-body-sm font-medium text-softgray mb-2">{t('tasks.subtasks')}</label>
          <div className="space-y-2">
            {formData.tasks.map((task, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={task}
                  onChange={(e) => {
                    const newTasks = [...formData.tasks]
                    newTasks[index] = e.target.value
                    setFormData(prev => ({ ...prev, tasks: newTasks }))
                  }}
                  placeholder={t('tasks.taskTitle')}
                  inputClassName="flex-1"
                />
                <Button variant="ghost" size="iconSm" onClick={() => handleRemoveTask(index)} aria-label={t('common.delete')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>
            ))}
            
            <div className="flex gap-2">
              <Input
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                placeholder={t('tasks.addSubtask')}
                inputClassName="flex-1"
              />
              <Button type="button" variant="secondary" onClick={handleAddTask} disabled={!taskInput.trim()}>
                {t('common.add')}
              </Button>
            </div>
          </div>
        </div>
        
        <div className={`flex justify-end gap-3 pt-2 ${isRTL ? 'justify-start' : ''}`}>
          <Button variant="ghost" type="button" onClick={onClose} disabled={submitting}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={submitting} disabled={!formData.name.trim() || formData.days.length === 0}>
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
