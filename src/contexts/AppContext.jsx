import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { getAllData, saveAllData, STORAGE_KEYS, DEFAULT_SETTINGS } from '../utils/storage'
import { SAMPLE_TIME_BLOCKS, SAMPLE_ALARMS, SAMPLE_TASKS, SAMPLE_NOTES, SAMPLE_ROUTINES, SAMPLE_RECURRING_TASKS, SAMPLE_TIMER_SESSIONS } from '../utils/sampleData'
import { generateId } from '../utils/dateHelpers'

const AppContext = createContext(null)

const initialState = {
  timeBlocks: [],
  alarms: [],
  customSounds: [],
  tasks: [],
  timerSessions: [],
  settings: DEFAULT_SETTINGS,
  notes: [],
  routines: [],
  recurringTasks: [],
  initialized: false,
  currentView: 'dashboard',
}

function appReducer(state, action) {
  switch (action.type) {
    case 'INIT': {
      const stored = getAllData()
      const hasData = Object.values(stored).some(v => Array.isArray(v) ? v.length > 0 : Object.keys(v).length > 0)
      
      return {
        ...state,
        timeBlocks: hasData ? stored.timeBlocks : SAMPLE_TIME_BLOCKS,
        alarms: hasData ? stored.alarms : SAMPLE_ALARMS,
        customSounds: stored.customSounds,
        tasks: hasData ? stored.tasks : SAMPLE_TASKS,
        timerSessions: hasData ? stored.timerSessions : SAMPLE_TIMER_SESSIONS,
        settings: { ...DEFAULT_SETTINGS, ...stored.settings },
        notes: hasData ? stored.notes : SAMPLE_NOTES,
        routines: hasData ? stored.routines : SAMPLE_ROUTINES,
        recurringTasks: hasData ? stored.recurringTasks : SAMPLE_RECURRING_TASKS,
        initialized: true,
      }
    }

    case 'SET_VIEW':
      return { ...state, currentView: action.payload }

    case 'SET_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } }

    case 'ADD_TIME_BLOCK':
      return { ...state, timeBlocks: [...state.timeBlocks, action.payload] }

    case 'UPDATE_TIME_BLOCK':
      return {
        ...state,
        timeBlocks: state.timeBlocks.map(block => 
          block.id === action.payload.id ? { ...block, ...action.payload } : block
        ),
      }

    case 'DELETE_TIME_BLOCK':
      return {
        ...state,
        timeBlocks: state.timeBlocks.filter(block => block.id !== action.payload),
      }

    case 'TOGGLE_TIME_BLOCK_COMPLETE':
      return {
        ...state,
        timeBlocks: state.timeBlocks.map(block =>
          block.id === action.payload
            ? { ...block, completed: !block.completed }
            : block
        ),
      }

    case 'ADD_ALARM':
      return { ...state, alarms: [...state.alarms, action.payload] }

    case 'UPDATE_ALARM':
      return {
        ...state,
        alarms: state.alarms.map(alarm =>
          alarm.id === action.payload.id ? { ...alarm, ...action.payload } : alarm
        ),
      }

    case 'DELETE_ALARM':
      return {
        ...state,
        alarms: state.alarms.filter(alarm => alarm.id !== action.payload),
      }

    case 'TOGGLE_ALARM':
      return {
        ...state,
        alarms: state.alarms.map(alarm =>
          alarm.id === action.payload
            ? { ...alarm, enabled: !alarm.enabled }
            : alarm
        ),
      }

    case 'ADD_CUSTOM_SOUND':
      return { ...state, customSounds: [...state.customSounds, action.payload] }

    case 'UPDATE_CUSTOM_SOUND':
      return {
        ...state,
        customSounds: state.customSounds.map(sound =>
          sound.id === action.payload.id ? { ...sound, ...action.payload } : sound
        ),
      }

    case 'DELETE_CUSTOM_SOUND':
      return {
        ...state,
        customSounds: state.customSounds.filter(sound => sound.id !== action.payload),
      }

    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] }

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, ...action.payload, updatedAt: new Date().toISOString() } : task
        ),
      }

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      }

    case 'TOGGLE_TASK_COMPLETE':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
            : task
        ),
      }

    case 'ADD_TIMER_SESSION':
      return { ...state, timerSessions: [action.payload, ...state.timerSessions] }

    case 'UPDATE_TIMER_SESSION':
      return {
        ...state,
        timerSessions: state.timerSessions.map(session =>
          session.id === action.payload.id ? { ...session, ...action.payload } : session
        ),
      }

    case 'ADD_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] }

    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id ? { ...note, ...action.payload, updatedAt: new Date().toISOString() } : note
        ),
      }

    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload),
      }

    case 'TOGGLE_NOTE_PIN':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload
            ? { ...note, pinned: !note.pinned }
            : note
        ),
      }

    case 'ADD_ROUTINE':
      return { ...state, routines: [...state.routines, action.payload] }

    case 'UPDATE_ROUTINE':
      return {
        ...state,
        routines: state.routines.map(routine =>
          routine.id === action.payload.id ? { ...routine, ...action.payload } : routine
        ),
      }

    case 'DELETE_ROUTINE':
      return {
        ...state,
        routines: state.routines.filter(routine => routine.id !== action.payload),
      }

    case 'TOGGLE_ROUTINE':
      return {
        ...state,
        routines: state.routines.map(routine =>
          routine.id === action.payload
            ? { ...routine, enabled: !routine.enabled }
            : routine
        ),
      }

    case 'ADD_RECURRING_TASK':
      return { ...state, recurringTasks: [...state.recurringTasks, action.payload] }

    case 'UPDATE_RECURRING_TASK':
      return {
        ...state,
        recurringTasks: state.recurringTasks.map(task =>
          task.id === action.payload.id ? { ...task, ...action.payload } : task
        ),
      }

    case 'DELETE_RECURRING_TASK':
      return {
        ...state,
        recurringTasks: state.recurringTasks.filter(task => task.id !== action.payload),
      }

    case 'TOGGLE_RECURRING_TASK':
      return {
        ...state,
        recurringTasks: state.recurringTasks.map(task =>
          task.id === action.payload
            ? { ...task, enabled: !task.enabled }
            : task
        ),
      }

    case 'RESET_DATA':
      return {
        ...initialState,
        initialized: true,
      }

    case 'IMPORT_DATA':
      return {
        ...state,
        ...action.payload,
        initialized: true,
      }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    dispatch({ type: 'INIT' })
  }, [])

  const persistData = useCallback((newState) => {
    saveAllData({
      timeBlocks: newState.timeBlocks,
      alarms: newState.alarms,
      customSounds: newState.customSounds,
      tasks: newState.tasks,
      timerSessions: newState.timerSessions,
      settings: newState.settings,
      notes: newState.notes,
      routines: newState.routines,
      recurringTasks: newState.recurringTasks,
    })
  }, [])

  useEffect(() => {
    if (state.initialized) {
      persistData(state)
    }
  }, [state, persistData])

  const actions = {
    setView: (view) => dispatch({ type: 'SET_VIEW', payload: view }),
    setSettings: (settings) => dispatch({ type: 'SET_SETTINGS', payload: settings }),

    addTimeBlock: (block) => dispatch({ type: 'ADD_TIME_BLOCK', payload: { ...block, id: block.id || generateId() } }),
    updateTimeBlock: (block) => dispatch({ type: 'UPDATE_TIME_BLOCK', payload: block }),
    deleteTimeBlock: (id) => dispatch({ type: 'DELETE_TIME_BLOCK', payload: id }),
    toggleTimeBlockComplete: (id) => dispatch({ type: 'TOGGLE_TIME_BLOCK_COMPLETE', payload: id }),

    addAlarm: (alarm) => dispatch({ type: 'ADD_ALARM', payload: { ...alarm, id: alarm.id || generateId() } }),
    updateAlarm: (alarm) => dispatch({ type: 'UPDATE_ALARM', payload: alarm }),
    deleteAlarm: (id) => dispatch({ type: 'DELETE_ALARM', payload: id }),
    toggleAlarm: (id) => dispatch({ type: 'TOGGLE_ALARM', payload: id }),

    addCustomSound: (sound) => dispatch({ type: 'ADD_CUSTOM_SOUND', payload: { ...sound, id: sound.id || generateId() } }),
    updateCustomSound: (sound) => dispatch({ type: 'UPDATE_CUSTOM_SOUND', payload: sound }),
    deleteCustomSound: (id) => dispatch({ type: 'DELETE_CUSTOM_SOUND', payload: id }),

    addTask: (task) => dispatch({ type: 'ADD_TASK', payload: { ...task, id: task.id || generateId() } }),
    updateTask: (task) => dispatch({ type: 'UPDATE_TASK', payload: task }),
    deleteTask: (id) => dispatch({ type: 'DELETE_TASK', payload: id }),
    toggleTaskComplete: (id) => dispatch({ type: 'TOGGLE_TASK_COMPLETE', payload: id }),

    addTimerSession: (session) => dispatch({ type: 'ADD_TIMER_SESSION', payload: { ...session, id: session.id || generateId() } }),
    updateTimerSession: (session) => dispatch({ type: 'UPDATE_TIMER_SESSION', payload: session }),

    addNote: (note) => dispatch({ type: 'ADD_NOTE', payload: { ...note, id: note.id || generateId() } }),
    updateNote: (note) => dispatch({ type: 'UPDATE_NOTE', payload: note }),
    deleteNote: (id) => dispatch({ type: 'DELETE_NOTE', payload: id }),
    toggleNotePin: (id) => dispatch({ type: 'TOGGLE_NOTE_PIN', payload: id }),

    addRoutine: (routine) => dispatch({ type: 'ADD_ROUTINE', payload: { ...routine, id: routine.id || generateId() } }),
    updateRoutine: (routine) => dispatch({ type: 'UPDATE_ROUTINE', payload: routine }),
    deleteRoutine: (id) => dispatch({ type: 'DELETE_ROUTINE', payload: id }),
    toggleRoutine: (id) => dispatch({ type: 'TOGGLE_ROUTINE', payload: id }),

    addRecurringTask: (task) => dispatch({ type: 'ADD_RECURRING_TASK', payload: { ...task, id: task.id || generateId() } }),
    updateRecurringTask: (task) => dispatch({ type: 'UPDATE_RECURRING_TASK', payload: task }),
    deleteRecurringTask: (id) => dispatch({ type: 'DELETE_RECURRING_TASK', payload: id }),
    toggleRecurringTask: (id) => dispatch({ type: 'TOGGLE_RECURRING_TASK', payload: id }),

    resetData: () => dispatch({ type: 'RESET_DATA' }),
    importData: (data) => dispatch({ type: 'IMPORT_DATA', payload: data }),
  }

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export { AppContext }