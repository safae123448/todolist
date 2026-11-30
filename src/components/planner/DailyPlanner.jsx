import { useState, useCallback, useMemo } from 'react'
import { useApp } from '../../contexts/AppContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent, CardTitle, Button, Modal, Input, Select, Badge } from '../ui'
import { isToday, isSameDay, formatTime24h, timeToMinutes, minutesToTime, getConflictingBlocks } from '../../utils/dateHelpers'
import { CATEGORIES, PRIORITIES } from '../../utils/sampleData'
import { generateId } from '../../utils/dateHelpers'
import { classNames } from '../../utils/dateHelpers'
import { TimeBlockForm } from './TimeBlockForm'
import { CategoryLegend } from './CategoryLegend'

const TIME_SLOTS = Array.from({ length: 24 }, (_, i) => i)

export function DailyPlanner() {
  const { state, actions } = useApp()
  const { t, isRTL, formatDate, getDayName, getMonthName } = useLanguage()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showForm, setShowForm] = useState(false)
  const [editingBlock, setEditingBlock] = useState(null)
  const [dragState, setDragState] = useState(null)
  const [viewMode, setViewMode] = useState('timeline')
  
  const today = new Date()
  const isSelectedToday = isToday(selectedDate)
  
  const todaysBlocks = useMemo(() => 
    state.timeBlocks
      .filter(block => isSameDay(new Date(block.date), selectedDate))
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
  , [state.timeBlocks, selectedDate])
  
  const conflicts = useMemo(() => {
    const conflictMap = {}
    todaysBlocks.forEach(block => {
      const conflicts = getConflictingBlocks(todaysBlocks, block)
      if (conflicts.length > 0) {
        conflictMap[block.id] = conflicts.map(c => c.id)
      }
    })
    return conflictMap
  }, [todaysBlocks])
  
  const hasConflicts = Object.keys(conflicts).length > 0
  
  const handleAddBlock = useCallback((blockData) => {
    const newBlock = {
      ...blockData,
      id: generateId(),
      date: selectedDate.toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    }
    actions.addTimeBlock(newBlock)
    setShowForm(false)
  }, [actions, selectedDate])
  
  const handleUpdateBlock = useCallback((blockData) => {
    actions.updateTimeBlock({ ...blockData, date: selectedDate.toISOString().split('T')[0] })
    setEditingBlock(null)
    setShowForm(false)
  }, [actions, selectedDate])
  
  const handleDeleteBlock = useCallback((id) => {
    actions.deleteTimeBlock(id)
  }, [actions])
  
  const handleToggleComplete = useCallback((id) => {
    actions.toggleTimeBlockComplete(id)
  }, [actions])
  
  const handleEditBlock = useCallback((block) => {
    setEditingBlock(block)
    setShowForm(true)
  }, [])
  
  const handleNewBlock = useCallback(() => {
    setEditingBlock(null)
    setShowForm(true)
  }, [])
  
  const getCategory = (categoryId) => CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[7]
  const getPriority = (priorityId) => PRIORITIES.find(p => p.id === priorityId) || PRIORITIES[1]
  
  const formatTime = (time) => formatTime24h(time)
  
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-heading-lg font-semibold text-white">{t('planner.title')}</h1>
          <p className="text-body-sm text-softgray/60 mt-1">
            {formatDate(selectedDate, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-charcoal rounded-xl border border-border px-3 py-1.5">
            <button
              onClick={() => setViewMode('timeline')}
              className={classNames(
                'px-3 py-1.5 rounded-lg text-body-sm font-medium transition-all',
                viewMode === 'timeline' ? 'bg-white text-charcoal' : 'text-softgray hover:text-white'
              )}
            >
              {t('planner.timeline')}
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={classNames(
                'px-3 py-1.5 rounded-lg text-body-sm font-medium transition-all',
                viewMode === 'list' ? 'bg-white text-charcoal' : 'text-softgray hover:text-white'
              )}
            >
              {t('planner.list')}
            </button>
          </div>
          
          <Button onClick={handleNewBlock} leftIcon={<PlusIcon className="w-4 h-4" />}>
            {t('planner.addBlock')}
          </Button>
        </div>
      </div>
      
      {hasConflicts && (
        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
            </svg>
            <p className="text-body-sm text-yellow-300">
              {t('planner.schedulingConflict')}: {Object.keys(conflicts).length} {t('planner.addBlock').toLowerCase()}{Object.keys(conflicts).length !== 1 ? 's' : ''} {t('planner.conflictsWith').toLowerCase()}
            </p>
          </div>
        </div>
      )}
      
      <Card>
        <CardContent className="pt-0">
          {viewMode === 'timeline' ? (
            <TimelineView
              blocks={todaysBlocks}
              conflicts={conflicts}
              onEdit={handleEditBlock}
              onDelete={handleDeleteBlock}
              onToggleComplete={handleToggleComplete}
              selectedDate={selectedDate}
              t={t}
              isRTL={isRTL}
              formatTime={formatTime24h}
            />
          ) : (
            <ListView
              blocks={todaysBlocks}
              conflicts={conflicts}
              onEdit={handleEditBlock}
              onDelete={handleDeleteBlock}
              onToggleComplete={handleToggleComplete}
              t={t}
              isRTL={isRTL}
              formatTime={formatTime24h}
            />
          )}
          
          {todaysBlocks.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-softgray/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75zM9 12h.008v.008H9v-.008zM12 12h.008v.008H12v-.008zM15 12h.008v.008H15v-.008z" />
              </svg>
              <p className="text-body text-softgray/50 mb-1">{t('planner.noBlocksToday')}</p>
              <p className="text-body-sm text-softgray/40 mb-4">{t('planner.addFirstTimeBlock')}</p>
              <Button onClick={handleNewBlock} leftIcon={<PlusIcon className="w-4 h-4" />}>
                {t('planner.addBlock')}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      <CategoryLegend />
      
      <TimeBlockForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingBlock(null); }}
        onSubmit={editingBlock ? handleUpdateBlock : handleAddBlock}
        initialData={editingBlock}
        categories={CATEGORIES}
        priorities={PRIORITIES}
        existingBlocks={todaysBlocks}
        excludeId={editingBlock?.id}
      />
    </div>
  )
}

function PlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}

function TimelineView({ blocks, conflicts, onEdit, onDelete, onToggleComplete, selectedDate, t, isRTL, formatTime }) {
  const now = new Date()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  const isTodayView = isToday(selectedDate)
  
  return (
    <div className="relative">
      <div className={classNames('grid grid-cols-[60px_1fr] gap-2', isRTL && 'rtl')}>
        <div className="sticky top-16">
          {TIME_SLOTS.map(hour => (
            <div key={hour} className={classNames('h-12 border-b border-border/50 flex items-end', isRTL ? 'pl-2' : 'pr-2')}>
              <span className={classNames('text-caption text-softgray/50 w-full', isRTL ? 'text-left' : 'text-right')}>
                {hour.toString().padStart(2, '0')}:00
              </span>
            </div>
          ))}
        </div>
        
        <div className="relative">
          {TIME_SLOTS.map(hour => (
            <div key={hour} className="h-12 border-b border-border/50 relative">
              {isTodayView && currentMinutes >= hour * 60 && currentMinutes < (hour + 1) * 60 && (
                <div className="absolute inset-x-0 top-0 h-0.5 bg-white/30 animate-pulse-soft" />
              )}
            </div>
          ))}
          
          <div className="absolute inset-0 pointer-events-none">
            {blocks.map(block => {
              const start = timeToMinutes(block.startTime)
              const end = timeToMinutes(block.endTime)
              const top = (start / 60) * 48
              const height = ((end - start) / 60) * 48
              const category = CATEGORIES.find(c => c.id === block.category) || CATEGORIES[7]
              const hasConflict = !!conflicts[block.id]
              
              return (
                <div
                  key={block.id}
                  className="absolute left-1 right-1 pointer-events-auto transition-all duration-fast hover:shadow-card hover:z-10"
                  style={{ top: `${top}px`, height: `${Math.max(height, 32)}px` }}
                >
                  <TimeBlockCard
                    block={block}
                    category={category}
                    hasConflict={hasConflict}
                    isCurrent={isTodayView && currentMinutes >= start && currentMinutes < end}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleComplete={onToggleComplete}
                    t={t}
                    isRTL={isRTL}
                    formatTime={formatTime}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function TimeBlockCard({ block, category, hasConflict, isCurrent, onEdit, onDelete, onToggleComplete, t, isRTL, formatTime }) {
  const duration = timeToMinutes(block.endTime) - timeToMinutes(block.startTime)
  
  return (
    <div className={classNames(
      'relative h-full bg-darkgray rounded-xl border p-3 flex flex-col justify-between transition-all',
      'hover:border-softgray/20',
      block.completed && 'opacity-60 bg-charcoal/50',
      hasConflict && 'border-red-500/50 bg-red-500/5',
      isCurrent && 'ring-2 ring-white/20 shadow-elevated'
    )}>
      <div className={classNames('flex items-start gap-2', isRTL && 'flex-row-reverse')}>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleComplete(block.id); }}
          className={classNames(
            'flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all mt-0.5',
            block.completed 
              ? 'bg-white border-white' 
              : `border-${category.color.replace('#', '')} text-${category.color.replace('#', '')}`
          )}
          aria-label={block.completed ? t('planner.markIncomplete') : t('planner.markComplete')}
        >
          {block.completed && (
            <svg className="w-3 h-3 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          )}
        </button>
        
        <div className="flex-1 min-w-0">
          <p className={classNames(
            'text-body-sm font-medium truncate',
            block.completed ? 'text-softgray/50 line-through' : 'text-white'
          )}>
            {block.title}
          </p>
          <p className="text-caption text-softgray/50 truncate mt-0.5">
            {formatTime(block.startTime)} - {formatTime(block.endTime)}
          </p>
        </div>
        
        <div className={classNames('flex items-center gap-1', isRTL && 'flex-row-reverse')}>
          {hasConflict && (
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-soft" title={t('planner.schedulingConflict')} />
          )}
          <span 
            className="w-2 h-2 rounded-full flex-shrink-0" 
            style={{ backgroundColor: category.color }}
            title={t(`categories.${category.id}`)}
          />
        </div>
      </div>
      
      <div className={classNames('flex items-center justify-between mt-2 pt-2 border-t border-border/50', isRTL && 'flex-row-reverse')}>
        <span className="text-caption px-2 py-0.5 rounded-full text-softgray/70" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
          {t(`categories.${category.id}`)}
        </span>
        
        <div className={classNames('flex items-center gap-1', isRTL && 'flex-row-reverse')}>
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(block); }}
            className="p-1.5 rounded-lg text-softgray/50 hover:text-white hover:bg-white/5 transition-colors"
            aria-label={t('common.edit')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(block.id); }}
            className="p-1.5 rounded-lg text-softgray/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            aria-label={t('common.delete')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </div>
      </div>
      
      {block.description && (
        <p className="mt-2 text-body-sm text-softgray/50 line-clamp-2">{block.description}</p>
      )}
    </div>
  )
}

function ListView({ blocks, conflicts, onEdit, onDelete, onToggleComplete, t, isRTL, formatTime }) {
  if (blocks.length === 0) return null
  
  return (
    <div className="space-y-3">
      {blocks.map(block => {
        const category = CATEGORIES.find(c => c.id === block.category) || CATEGORIES[7]
        const hasConflict = !!conflicts[block.id]
        
        return (
          <div
            key={block.id}
            className={classNames(
              'flex items-center gap-3 p-4 rounded-xl bg-charcoal border transition-all',
              'hover:border-softgray/20',
              block.completed && 'opacity-60',
              hasConflict && 'border-red-500/50',
              isRTL && 'flex-row-reverse'
            )}
          >
            <button
              onClick={() => onToggleComplete(block.id)}
              className={classNames(
                'flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all',
                block.completed 
                  ? 'bg-white border-white' 
                  : `border-${category.color.replace('#', '')}`
              )}
              aria-label={block.completed ? t('planner.markIncomplete') : t('planner.markComplete')}
            >
              {block.completed && (
                <svg className="w-3.5 h-3.5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              )}
            </button>
            
            <div className={classNames('flex-1 min-w-0', isRTL && 'text-right')}>
              <div className={classNames('flex items-center gap-2', isRTL && 'flex-row-reverse justify-end')}>
                <p className={classNames(
                  'text-body font-medium truncate',
                  block.completed ? 'text-softgray/50 line-through' : 'text-white'
                )}>
                  {block.title}
                </p>
                <span className="text-caption font-mono text-softgray/50 whitespace-nowrap">
                  {formatTime(block.startTime)} - {formatTime(block.endTime)}
                </span>
                <span 
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: category.color }}
                  title={t(`categories.${category.id}`)}
                />
                {hasConflict && (
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-soft" title={t('planner.schedulingConflict')} />
                )}
              </div>
              
              {block.description && (
                <p className="mt-1 text-body-sm text-softgray/50 truncate">{block.description}</p>
              )}
            </div>
            
            <div className={classNames('flex items-center gap-1', isRTL && 'flex-row-reverse')}>
              <button
                onClick={() => onEdit(block)}
                className="p-2 rounded-lg text-softgray/50 hover:text-white hover:bg-white/5 transition-colors"
                aria-label={t('common.edit')}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(block.id)}
                className="p-2 rounded-lg text-softgray/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                aria-label={t('common.delete')}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}