import { useState, useCallback } from 'react'
import { Card, CardContent, CardTitle, Button, Input, Modal, Badge } from '../ui'
import { CATEGORIES } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'
import { useLanguage } from '../../contexts/LanguageContext'

export function NotesPanel({ notes, onAdd, onUpdate, onDelete, onTogglePin }) {
  const { t, isRTL, formatDate } = useLanguage()
  const [showForm, setShowForm] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [filter, setFilter] = useState('all')

  const pinnedNotes = notes.filter(n => n.pinned)
  const otherNotes = notes.filter(n => !n.pinned)

  const filteredNotes = filter === 'pinned' ? pinnedNotes : filter === 'unpinned' ? otherNotes : notes

  const handleAddNote = useCallback((noteData) => {
    onAdd(noteData)
    setShowForm(false)
    setEditingNote(null)
  }, [onAdd])

  const handleUpdateNote = useCallback((noteData) => {
    onUpdate(noteData)
    setShowForm(false)
    setEditingNote(null)
  }, [onUpdate])

  const handleDeleteNote = useCallback((id) => {
    onDelete(id)
  }, [onDelete])

  const handleEditNote = useCallback((note) => {
    setEditingNote(note)
    setShowForm(true)
  }, [])

  const handleNewNote = useCallback(() => {
    setEditingNote(null)
    setShowForm(true)
  }, [])

  const getCategory = (categoryId) => CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[7]

  return (
    <div className="space-y-4">
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <CardTitle className="mb-0">{t('tasks.notes')} ({notes.length})</CardTitle>
        <Button onClick={handleNewNote} leftIcon={<PlusIcon className="w-4 h-4" />}>
          {t('tasks.newTask')}
        </Button>
      </div>

      <div className="flex gap-2">
        {['all', 'pinned', 'unpinned'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={classNames(
              'px-3 py-1.5 rounded-lg text-body-sm font-medium transition-all',
              filter === f ? 'bg-white text-charcoal' : 'bg-charcoal text-softgray/60 hover:text-white hover:bg-white/5 border border-border'
            )}
          >
            {f === 'all' ? t('tasks.filterAll') : f === 'pinned' ? t('common.active') : t('common.inactive')}
          </button>
        ))}
      </div>

      {filteredNotes.length === 0 ? (
        <Card>
          <CardContent className="pt-0 text-center py-12">
            <svg className="w-12 h-12 mx-auto text-softgray/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 16.125v-6.03a1.125 1.125 0 012.25 0v6.03c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V11.25a2.25 2.25 0 012.25-2.25h4.5a2.25 2.25 0 012.25 2.25v4.875c0 .621-.504 1.125-1.125 1.125H11z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.875 12.75H18.75a2.25 2.25 0 012.25 2.25v2.25a2.25 2.25 0 01-2.25 2.25H9.75a2.25 2.25 0 01-2.25-2.25v-2.25a2.25 2.25 0 012.25-2.25h1.5" />
            </svg>
            <p className="text-body text-softgray/50 mb-1">{t('tasks.noTasks')}</p>
            <p className="text-body-sm text-softgray/40 mb-4">{t('tasks.addFirstTask')}</p>
            <Button onClick={handleNewNote} leftIcon={<PlusIcon className="w-4 h-4" />}>
              {t('tasks.addTask')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {pinnedNotes.length > 0 && filter !== 'unpinned' && (
            <>
              <p className="text-body-sm font-medium text-softgray/60">{t('common.active')}</p>
              <div className="space-y-2">
                {pinnedNotes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    category={getCategory(note.category)}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                    onTogglePin={onTogglePin}
                  />
                ))}
              </div>
            </>
          )}

          {otherNotes.length > 0 && filter !== 'pinned' && (
            <>
              {pinnedNotes.length > 0 && (
                <p className="text-body-sm font-medium text-softgray/60 mt-4">{t('tasks.notes')}</p>
              )}
              <div className="space-y-2">
                {otherNotes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    category={getCategory(note.category)}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                    onTogglePin={onTogglePin}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <NoteForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingNote(null); }}
        onSubmit={editingNote ? handleUpdateNote : handleAddNote}
        initialData={editingNote}
        categories={CATEGORIES}
      />
    </div>
  )
}

function NoteCard({ note, category, onEdit, onDelete, onTogglePin }) {
  return (
    <Card className={classNames('transition-all', note.pinned && 'border-yellow-500/30 bg-yellow-500/5')}>
      <div className="flex items-start gap-3 p-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${category.color}20` }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: category.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <h4 className="text-body font-medium text-white truncate flex-1">{note.title}</h4>
            {note.pinned && (
              <Badge variant="warning" size="sm">{t('common.active')}</Badge>
            )}
          </div>

          {note.content && (
            <p className="mt-1 text-body-sm text-softgray/50 line-clamp-2">{note.content}</p>
          )}

          <div className={`flex items-center gap-3 mt-2 text-body-sm text-softgray/50`}>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75z" />
              </svg>
              {formatDate(note.updatedAt)}
            </span>

            <span className="px-2 py-0.5 rounded-full text-caption" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
              {t('categories.' + category.id)}
            </span>
          </div>
        </div>

        <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button variant="ghost" size="iconSm" onClick={() => onTogglePin(note.id)} aria-label={note.pinned ? t('common.disable') : t('common.enable')} className={note.pinned ? 'text-yellow-400' : 'text-softgray/50 hover:text-yellow-400'}>
            <svg className="w-4 h-4" fill={note.pinned ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a1.5 1.5 0 01-2.121 0l-6.586-6.586a1.5 1.5 0 112.121-2.121L9 10.939l6.051-6.051a1.5 1.5 0 112.121 2.121z" />
            </svg>
          </Button>
          <Button variant="ghost" size="iconSm" onClick={() => onEdit(note)} aria-label={t('tasks.editTask')}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
            </svg>
          </Button>
          <Button variant="ghost" size="iconSm" onClick={() => onDelete(note.id)} aria-label={t('common.delete')} className="text-red-400/70 hover:text-red-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </Button>
        </div>
      </div>
    </Card>
  )
}

function NoteForm({ isOpen, onClose, onSubmit, initialData, categories }) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'personal',
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          content: initialData.content || '',
          category: initialData.category || 'personal',
        })
      } else {
        setFormData({
          title: '',
          content: '',
          category: 'personal',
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

    setSubmitting(true)
    onSubmit({
      ...formData,
      pinned: initialData?.pinned || false,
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
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder={t('tasks.taskTitle')}
          required
          autoFocus
        />

        <Select
          label={t('planner.category')}
          value={formData.category}
          onChange={(e) => handleChange('category', e.target.value)}
          options={categories.map(c => ({ value: c.id, label: t('categories.' + c.id) }))}
        />

        <Input
          label={t('planner.description')}
          value={formData.content}
          onChange={(e) => handleChange('content', e.target.value)}
          placeholder={t('common.note')}
          rows={6}
        />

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

function PlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}
