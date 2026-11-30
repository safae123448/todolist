import { useState } from 'react'
import { Card, CardContent, Badge, Button, Input } from '../ui'
import { isToday } from '../../utils/dateHelpers'
import { classNames } from '../../utils/dateHelpers'
import { useLanguage } from '../../contexts/LanguageContext'

export function TaskList({ tasks, onToggleComplete, onEdit, onDelete, onToggleSubtask, onAddSubtask, onDeleteSubtask, categories, priorities }) {
  const { t, formatDate, isRTL } = useLanguage()
  const getCategory = (categoryId) => categories.find(c => c.id === categoryId) || categories[7]
  const getPriority = (priorityId) => priorities.find(p => p.id === priorityId) || priorities[1]

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          category={getCategory(task.category)}
          priority={getPriority(task.priority)}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleSubtask={onToggleSubtask}
          onAddSubtask={onAddSubtask}
          onDeleteSubtask={onDeleteSubtask}
        />
      ))}
    </div>
  )
}

function TaskCard({ task, category, priority, onToggleComplete, onEdit, onDelete, onToggleSubtask, onAddSubtask, onDeleteSubtask }) {
  const { t, isRTL, formatDate } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const [showSubtaskInput, setShowSubtaskInput] = useState(false)
  const [subtaskTitle, setSubtaskTitle] = useState('')

  const completedSubtasks = task.subtasks.filter(s => s.completed).length
  const totalSubtasks = task.subtasks.length

  const handleSubtaskSubmit = (e) => {
    e.preventDefault()
    if (subtaskTitle.trim()) {
      onAddSubtask(task.id, subtaskTitle.trim())
      setSubtaskTitle('')
      setShowSubtaskInput(false)
    }
  }

  return (
    <Card className={classNames('overflow-hidden transition-all', task.completed && 'opacity-60')}>
      <div className={`flex items-start gap-3 p-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <button
          onClick={() => onToggleComplete(task.id)}
          className={classNames(
            'flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all mt-0.5',
            task.completed ? 'bg-white border-white' : `border-${priority.color.replace('#', '')}`
          )}
          aria-label={task.completed ? t('planner.markIncomplete') : t('planner.markComplete')}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <h4 className={classNames(
              'text-body font-medium truncate flex-1',
              task.completed ? 'text-softgray/50 line-through' : 'text-white'
            )}>
              {task.title}
            </h4>

            <Badge variant="outline" size="sm" className={classNames(
              'bg-white/10 text-white',
              priority.id === 'urgent' && 'bg-red-500/20 text-red-400',
              priority.id === 'high' && 'bg-yellow-500/20 text-yellow-400',
              priority.id === 'medium' && 'bg-blue-500/20 text-blue-400',
              priority.id === 'low' && 'bg-gray-500/20 text-gray-400'
            )}>
              {t('priorities.' + priority.id)}
            </Badge>

            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: category.color }} title={t('categories.' + category.id)} />
          </div>

          {task.description && (
            <p className="mt-1 text-body-sm text-softgray/50 line-clamp-2">{task.description}</p>
          )}

          <div className={`flex flex-wrap items-center gap-3 mt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {task.dueDate && (
              <span className={classNames(
                'flex items-center gap-1 text-caption',
                !task.completed && new Date(task.dueDate) < new Date() ? 'text-red-400' : 'text-softgray/50'
              )}>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75z" />
                </svg>
                {isToday(task.dueDate) ? t('common.today') : formatDate(task.dueDate)}
              </span>
            )}

            {totalSubtasks > 0 && (
              <span className="flex items-center gap-1 text-caption text-softgray/50">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                {completedSubtasks}/{totalSubtasks}
              </span>
            )}

            {task.tags.length > 0 && (
              <span className="flex items-center gap-1 text-caption text-softgray/50">
                {task.tags.slice(0, 3).map(tag => (
                  <Badge key={tag} variant="outline" size="sm" className="bg-white/5 text-softgray/60">
                    #{tag}
                  </Badge>
                ))}
                {task.tags.length > 3 && <Badge variant="outline" size="sm" className="bg-white/5 text-softgray/60">+{task.tags.length - 3}</Badge>}
              </span>
            )}
          </div>
        </div>

        <div className={`flex items-center gap-1 ${isRTL ? 'pl-4' : 'pr-4'}`}>
          <Button variant="ghost" size="iconSm" onClick={() => onEdit(task)} aria-label={t('tasks.editTask')}>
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

      {expanded && (
        <div className="px-4 pb-4 border-t border-border/50 animate-slide-down">
          {task.subtasks.length > 0 && (
            <div className="space-y-2 mb-3">
              {task.subtasks.map(subtask => (
                <div key={subtask.id} className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleSubtask(task.id, subtask.id)}
                    className={classNames(
                      'w-4 h-4 rounded border flex items-center justify-center transition-all',
                      subtask.completed ? 'bg-white border-white' : 'border-border'
                    )}
                    aria-label={subtask.completed ? t('planner.markIncomplete') : t('planner.markComplete')}
                  >
                    {subtask.completed && (
                      <svg className="w-2.5 h-2.5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    )}
                  </button>
                  <span className={classNames('text-body-sm flex-1', subtask.completed && 'text-softgray/50 line-through')}>
                    {subtask.title}
                  </span>
                  <Button variant="ghost" size="iconSm" onClick={() => onDeleteSubtask(task.id, subtask.id)} aria-label={t('common.delete')} className="text-softgray/50 hover:text-red-400">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </Button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubtaskSubmit} className="flex gap-2">
            <Input
              value={subtaskTitle}
              onChange={(e) => setSubtaskTitle(e.target.value)}
              placeholder={t('tasks.addSubtask')}
              inputClassName="py-2"
            />
            <Button type="submit" size="sm" disabled={!subtaskTitle.trim()}>
              {t('common.add')}
            </Button>
          </form>
        </div>
      )}

      <div className="px-4 py-2 border-t border-border/50 flex items-center justify-between">
        <span className="text-caption text-softgray/50">
          {formatDate(task.createdAt)}
        </span>
        <Button variant="ghost" size="iconSm" onClick={() => setExpanded(!expanded)} aria-label={expanded ? t('common.close') : t('common.more')}>
          <svg className={classNames('w-4 h-4 transition-transform', expanded && !isRTL && 'rotate-180')} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </Button>
      </div>
    </Card>
  )
}
