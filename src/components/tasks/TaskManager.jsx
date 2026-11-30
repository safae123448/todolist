import { useState, useCallback, useMemo } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTasks } from '../../hooks/useTasks'
import { Card, CardContent, CardTitle, Button, Input, Select, Badge, Modal } from '../ui'
import { TaskList } from './TaskList'
import { TaskForm } from './TaskForm'
import { TaskFilters } from './TaskFilters'
import { NotesPanel } from './NotesPanel'
import { Routines } from './Routines'
import { RecurringTasks } from './RecurringTasks'
import { isToday } from '../../utils/dateHelpers'
import { CATEGORIES, PRIORITIES } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'

export function TaskManager() {
  const { state, actions } = useApp()
  const { t, isRTL } = useLanguage()
  const {
    tasks,
    filteredTasks,
    filter,
    setFilter,
    stats,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    toggleSubtask,
    addSubtask,
    deleteSubtask,
  } = useTasks(state.tasks, actions)

  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [activeTab, setActiveTab] = useState('tasks')
  const [selectedTaskId, setSelectedTaskId] = useState(null)

  const tabs = [
    { id: 'tasks', label: t('tasks.title'), count: tasks.length },
    { id: 'notes', label: t('tasks.notes'), count: state.notes.length },
    { id: 'routines', label: t('tasks.routines'), count: state.routines.length },
    { id: 'recurring', label: t('tasks.recurring'), count: state.recurringTasks.length },
  ]

  const handleAddTask = useCallback((taskData) => {
    const result = addTask(taskData)
    if (result.success) {
      setShowForm(false)
      setEditingTask(null)
    }
  }, [addTask])

  const handleUpdateTask = useCallback((taskData) => {
    updateTask(taskData.id, taskData)
    setShowForm(false)
    setEditingTask(null)
  }, [updateTask])

  const handleDeleteTask = useCallback((id) => {
    deleteTask(id)
  }, [deleteTask])

  const handleEditTask = useCallback((task) => {
    setEditingTask(task)
    setShowForm(true)
  }, [])

  const handleNewTask = useCallback(() => {
    setEditingTask(null)
    setShowForm(true)
  }, [])

  const handleAddNote = useCallback((noteData) => {
    actions.addNote(noteData)
  }, [actions])

  const handleUpdateNote = useCallback((noteData) => {
    actions.updateNote(noteData)
  }, [actions])

  const handleDeleteNote = useCallback((id) => {
    actions.deleteNote(id)
  }, [actions])

  const handleAddRoutine = useCallback((routineData) => {
    actions.addRoutine(routineData)
  }, [actions])

  const handleUpdateRoutine = useCallback((routineData) => {
    actions.updateRoutine(routineData)
  }, [actions])

  const handleDeleteRoutine = useCallback((id) => {
    actions.deleteRoutine(id)
  }, [actions])

  const handleAddRecurringTask = useCallback((taskData) => {
    actions.addRecurringTask(taskData)
  }, [actions])

  const handleUpdateRecurringTask = useCallback((taskData) => {
    actions.updateRecurringTask(taskData)
  }, [actions])

  const handleDeleteRecurringTask = useCallback((id) => {
    actions.deleteRecurringTask(id)
  }, [actions])

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
        <div>
          <h1 className="text-heading-lg font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {t('tasks.title')}
          </h1>
          <p className="text-body-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
            {stats.pending} {t('tasks.pendingCount')}, {stats.completed} {t('tasks.completedCount')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={handleNewTask} leftIcon={<PlusIcon className="w-4 h-4" />}>
            {t('tasks.addTask')}
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-5" role="tablist">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={isActive}
              className={classNames(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-body-sm font-medium whitespace-nowrap transition-all',
                isActive
                  ? 'bg-gradient-to-r from-purple-primary to-purple-neon text-white shadow-purple-glow-sm'
                  : 'hover:text-white'
              )}
              style={!isActive ? { color: 'var(--color-text-secondary)' } : {}}
            >
              {tab.label}
              <Badge variant="outline" size="sm" className={isActive ? 'bg-white/20 text-white' : ''}>{tab.count}</Badge>
            </button>
          )
        })}
      </div>

      {activeTab === 'tasks' && (
        <Card>
          <CardContent className="pt-0">
            <TaskFilters
              filter={filter}
              onFilterChange={setFilter}
              categories={CATEGORIES}
            />

            <TaskList
              tasks={filteredTasks}
              onToggleComplete={toggleComplete}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggleSubtask={toggleSubtask}
              onAddSubtask={addSubtask}
              onDeleteSubtask={deleteSubtask}
              categories={CATEGORIES}
              priorities={PRIORITIES}
            />

            {filteredTasks.length === 0 && tasks.length > 0 && (
              <div className="text-center py-8">
                <p className="text-body text-softgray/50">{t('tasks.noMatch')}</p>
              </div>
            )}

            {tasks.length === 0 && (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto text-softgray/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <p className="text-body text-softgray/50 mb-1">{t('tasks.noTasks')}</p>
                <p className="text-body-sm text-softgray/40 mb-4">{t('tasks.addFirstTask')}</p>
                <Button onClick={handleNewTask} leftIcon={<PlusIcon className="w-4 h-4" />}>
                  {t('tasks.addTask')}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === 'notes' && (
        <NotesPanel
          notes={state.notes}
          onAdd={handleAddNote}
          onUpdate={handleUpdateNote}
          onDelete={handleDeleteNote}
          onTogglePin={actions.toggleNotePin}
        />
      )}

      {activeTab === 'routines' && (
        <Routines
          routines={state.routines}
          onAdd={handleAddRoutine}
          onUpdate={handleUpdateRoutine}
          onDelete={handleDeleteRoutine}
          onToggle={actions.toggleRoutine}
        />
      )}

      {activeTab === 'recurring' && (
        <RecurringTasks
          tasks={state.recurringTasks}
          onAdd={handleAddRecurringTask}
          onUpdate={handleUpdateRecurringTask}
          onDelete={handleDeleteRecurringTask}
          onToggle={actions.toggleRecurringTask}
        />
      )}

      <TaskForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingTask(null); }}
        onSubmit={editingTask ? handleUpdateTask : handleAddTask}
        initialData={editingTask}
        categories={CATEGORIES}
        priorities={PRIORITIES}
      />
    </div>
  )
}

function PlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}
