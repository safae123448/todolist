import { useState, useCallback, useMemo } from 'react'
import { generateId } from '../utils/dateHelpers'
import { validateForm, taskRules } from '../utils/validation'

export function useTasks(tasks, actions = {}) {
  const [filter, setFilter] = useState({
    status: 'all',
    priority: 'all',
    category: 'all',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  })

  const addTask = useCallback((taskData) => {
    const validation = validateForm(taskData, taskRules)
    if (!validation.valid) {
      return { success: false, errors: validation.errors }
    }

    const task = {
      id: generateId(),
      title: taskData.title.trim(),
      description: taskData.description?.trim() || '',
      completed: false,
      priority: taskData.priority || 'medium',
      category: taskData.category || 'personal',
      dueDate: taskData.dueDate || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      subtasks: taskData.subtasks || [],
      tags: taskData.tags || [],
      recurringId: taskData.recurringId || null,
    }

    if (actions.addTask) actions.addTask(task)
    return { success: true, task }
  }, [actions])

  const updateTask = useCallback((id, updates) => {
    const task = (tasks || []).find(t => t.id === id)
    if (!task) return
    if (updates.title) {
      const validation = validateForm({ ...task, ...updates, title: updates.title }, taskRules)
      if (!validation.valid) return
    }
    if (actions.updateTask) actions.updateTask({ ...task, ...updates, id, updatedAt: new Date().toISOString() })
  }, [tasks, actions])

  const deleteTask = useCallback((id) => {
    if (actions.deleteTask) actions.deleteTask(id)
  }, [actions])

  const toggleComplete = useCallback((id) => {
    const task = (tasks || []).find(t => t.id === id)
    if (!task) return
    if (actions.updateTask) actions.updateTask({ ...task, id, completed: !task.completed, updatedAt: new Date().toISOString() })
  }, [tasks, actions])

  const toggleSubtask = useCallback((taskId, subtaskId) => {
    const task = (tasks || []).find(t => t.id === taskId)
    if (!task) return
    const subtasks = (task.subtasks || []).map(st =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    )
    if (actions.updateTask) actions.updateTask({ ...task, id: taskId, subtasks, updatedAt: new Date().toISOString() })
  }, [tasks, actions])

  const addSubtask = useCallback((taskId, title) => {
    if (!title.trim()) return
    const task = (tasks || []).find(t => t.id === taskId)
    if (!task) return
    const subtasks = [...(task.subtasks || []), { id: generateId(), title: title.trim(), completed: false }]
    if (actions.updateTask) actions.updateTask({ ...task, id: taskId, subtasks, updatedAt: new Date().toISOString() })
  }, [tasks, actions])

  const deleteSubtask = useCallback((taskId, subtaskId) => {
    const task = (tasks || []).find(t => t.id === taskId)
    if (!task) return
    const subtasks = (task.subtasks || []).filter(st => st.id !== subtaskId)
    if (actions.updateTask) actions.updateTask({ ...task, id: taskId, subtasks, updatedAt: new Date().toISOString() })
  }, [tasks, actions])

  const filteredTasks = useMemo(() => {
    let result = [...(tasks || [])]

    if (filter.status !== 'all') {
      result = result.filter(task => task.completed === (filter.status === 'completed'))
    }

    if (filter.priority !== 'all') {
      result = result.filter(task => task.priority === filter.priority)
    }

    if (filter.category !== 'all') {
      result = result.filter(task => task.category === filter.category)
    }

    if (filter.search) {
      const search = filter.search.toLowerCase()
      result = result.filter(task =>
        task.title.toLowerCase().includes(search) ||
        (task.description || '').toLowerCase().includes(search) ||
        (task.tags || []).some(tag => tag.toLowerCase().includes(search))
      )
    }

    result.sort((a, b) => {
      let aVal = a[filter.sortBy]
      let bVal = b[filter.sortBy]

      if (filter.sortBy === 'dueDate') {
        aVal = aVal ? new Date(aVal).getTime() : Infinity
        bVal = bVal ? new Date(bVal).getTime() : Infinity
      } else if (filter.sortBy === 'priority') {
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 }
        aVal = priorityOrder[aVal] || 0
        bVal = priorityOrder[bVal] || 0
      } else if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }

      if (aVal < bVal) return filter.sortOrder === 'asc' ? -1 : 1
      if (aVal > bVal) return filter.sortOrder === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [tasks, filter])

  const stats = useMemo(() => ({
    total: (tasks || []).length,
    completed: (tasks || []).filter(t => t.completed).length,
    pending: (tasks || []).filter(t => !t.completed).length,
    overdue: (tasks || []).filter(t => t.dueDate && !t.completed && new Date(t.dueDate) < new Date()).length,
    byPriority: {
      urgent: (tasks || []).filter(t => t.priority === 'urgent' && !t.completed).length,
      high: (tasks || []).filter(t => t.priority === 'high' && !t.completed).length,
      medium: (tasks || []).filter(t => t.priority === 'medium' && !t.completed).length,
      low: (tasks || []).filter(t => t.priority === 'low' && !t.completed).length,
    },
    byCategory: (tasks || []).reduce((acc, task) => {
      if (!task.completed) {
        acc[task.category] = (acc[task.category] || 0) + 1
      }
      return acc
    }, {}),
  }), [tasks])

  return {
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
    reorderTasks: () => {},
    clearCompleted: () => { (tasks || []).filter(t => t.completed).forEach(t => deleteTask(t.id)) },
  }
}