import { Dropdown, Input, Button } from '../ui'
import { useLanguage } from '../../contexts/LanguageContext'

export function TaskFilters({ filter, onFilterChange, categories }) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-wrap gap-3 p-4 rounded-xl border border-border mb-4" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
      <div className="flex-1 min-w-[200px]">
        <Dropdown
          label={t('tasks.status')}
          value={filter.status}
          onChange={(value) => onFilterChange(prev => ({ ...prev, status: value }))}
          options={[
            { value: 'all', label: t('tasks.filterAll') },
            { value: 'pending', label: t('tasks.pending') },
            { value: 'in-progress', label: t('tasks.inProgress') },
            { value: 'completed', label: t('tasks.completed') },
          ]}
        />
      </div>

      <div className="flex-1 min-w-[200px]">
        <Dropdown
          label={t('tasks.priority')}
          value={filter.priority}
          onChange={(value) => onFilterChange(prev => ({ ...prev, priority: value }))}
          options={[
            { value: 'all', label: t('tasks.allPriorities') },
            { value: 'urgent', label: t('priorities.urgent') },
            { value: 'high', label: t('priorities.high') },
            { value: 'medium', label: t('priorities.medium') },
            { value: 'low', label: t('priorities.low') },
          ]}
        />
      </div>

      <div className="flex-1 min-w-[200px]">
        <Dropdown
          label={t('planner.category')}
          value={filter.category}
          onChange={(value) => onFilterChange(prev => ({ ...prev, category: value }))}
          options={[
            { value: 'all', label: t('tasks.allCategories') },
            { value: 'study', label: t('categories.study') },
            { value: 'work', label: t('categories.work') },
            { value: 'personal', label: t('categories.personal') },
            { value: 'health', label: t('categories.health') },
            { value: 'exercise', label: t('categories.exercise') },
            { value: 'learning', label: t('categories.learning') },
            { value: 'other', label: t('categories.other') },
          ]}
        />
      </div>

      <div className="flex-1 min-w-[200px]">
        <Input
          label={t('tasks.search')}
          value={filter.search}
          onChange={(e) => onFilterChange(prev => ({ ...prev, search: e.target.value }))}
          placeholder={t('tasks.search')}
          leftIcon={<SearchIcon className="w-4 h-4" />}
        />
      </div>

      <div className="flex items-end">
        <Button variant="ghost" onClick={() => onFilterChange({ status: 'all', priority: 'all', category: 'all', search: '', sortBy: 'createdAt', sortOrder: 'desc' })}>
          {t('common.clearFilters')}
        </Button>
      </div>
    </div>
  )
}

function SearchIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
}
