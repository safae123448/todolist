# TimeFlow – Smart Personal Planner
## Project Architecture & File Structure

### Tech Stack
- **Frontend**: React 18 + JavaScript + Vite
- **Styling**: Tailwind CSS (custom dark monochrome theme)
- **State Management**: React Context + useReducer + localStorage persistence
- **Backend**: Node.js + Express (optional, for future API needs)
- **Audio**: MediaRecorder API + Web Audio API
- **Notifications**: Browser Notification API + Service Worker (future)

### Color Palette (Premium Dark Monochrome)
- Charcoal Black: `#171719` (primary background)
- Dark Gray: `#252529` (cards, surfaces)
- Soft Gray: `#E9E9EC` (text primary)
- Pure White: `#FFFFFF` (text accents, highlights)
- Border: `#3A3A3E` (subtle borders)

### Project Structure
```
timeflow/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── sounds/                 # Built-in alarm sounds
├── src/
│   ├── main.jsx               # Entry point
│   ├── App.jsx                # Root component with providers
│   ├── index.css              # Tailwind + global styles
│   ├── components/
│   │   ├── ui/                # Reusable UI primitives
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Toggle.jsx
│   │   │   ├── Slider.jsx
│   │   │   ├── Avatar.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Tooltip.jsx
│   │   │   └── index.js
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── MobileNav.jsx
│   │   ├── dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── WelcomeSection.jsx
│   │   │   ├── DailyProgress.jsx
│   │   │   ├── UpcomingActivity.jsx
│   │   │   ├── TaskStats.jsx
│   │   │   └── QuickActions.jsx
│   │   ├── planner/
│   │   │   ├── DailyPlanner.jsx
│   │   │   ├── TimeBlock.jsx
│   │   │   ├── TimeBlockForm.jsx
│   │   │   ├── TimeSlot.jsx
│   │   │   ├── ConflictDetector.jsx
│   │   │   └── CategoryLegend.jsx
│   │   ├── alarms/
│   │   │   ├── AlarmSystem.jsx
│   │   │   ├── AlarmList.jsx
│   │   │   ├── AlarmCard.jsx
│   │   │   ├── AlarmForm.jsx
│   │   │   ├── AlarmClock.jsx
│   │   │   ├── AlarmRingModal.jsx
│   │   │   └── SnoozeControls.jsx
│   │   ├── audio/
│   │   │   ├── AudioStudio.jsx
│   │   │   ├── AudioRecorder.jsx
│   │   │   ├── AudioUploader.jsx
│   │   │   ├── AudioPlayer.jsx
│   │   │   ├── AudioLibrary.jsx
│   │   │   ├── AudioList.jsx
│   │   │   ├── AudioCard.jsx
│   │   │   └── BuiltinSounds.jsx
│   │   ├── timer/
│   │   │   ├── FocusTimer.jsx
│   │   │   ├── TimerDisplay.jsx
│   │   │   ├── TimerControls.jsx
│   │   │   ├── SessionConfig.jsx
│   │   │   ├── SessionHistory.jsx
│   │   │   └── BreakReminder.jsx
│   │   ├── calendar/
│   │   │   ├── Calendar.jsx
│   │   │   ├── CalendarHeader.jsx
│   │   │   ├── DayView.jsx
│   │   │   ├── WeekView.jsx
│   │   │   ├── MonthView.jsx
│   │   │   ├── EventCell.jsx
│   │   │   └── EventForm.jsx
│   │   ├── tasks/
│   │   │   ├── TaskManager.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   ├── NotesPanel.jsx
│   │   │   ├── Routines.jsx
│   │   │   └── RecurringTasks.jsx
│   │   ├── statistics/
│   │   │   ├── Statistics.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── ProductivityChart.jsx
   │   │   │   ├── CompletedTasksChart.jsx
   │   │   │   ├── FocusHoursChart.jsx
   │   │   │   └── Heatmap.jsx
   │   │   └── Settings/
   │   │       ├── Settings.jsx
   │   │       ├── AppearanceSettings.jsx
   │   │       ├── SoundSettings.jsx
   │   │       ├── NotificationSettings.jsx
   │   │       ├── DataManagement.jsx
   │   │       └── About.jsx
   │   ├── contexts/
   │   │   ├── AppContext.jsx           # Global state + persistence
   │   │   ├── ThemeContext.jsx         # Light/dark mode
   │   │   ├── AudioContext.jsx         # Audio playback management
   │   │   ├── NotificationContext.jsx  # Browser notifications
   │   │   └── AlarmContext.jsx         # Alarm scheduling
   │   ├── hooks/
   │   │   ├── useLocalStorage.js
   │   │   ├── useMediaRecorder.js
   │   │   ├── useAudioPlayer.js
   │   │   ├── useNotifications.js
   │   │   ├── useAlarms.js
   │   │   ├── useTimer.js
   │   │   ├── useCalendar.js
   │   │   └── useTasks.js
   │   ├── utils/
   │   │   ├── dateHelpers.js
   │   │   ├── timeHelpers.js
   │   │   ├── storage.js
   │   │   ├── validation.js
   │   │   ├── audioHelpers.js
   │   │   ├── notificationHelpers.js
   │   │   ├── alarmHelpers.js
   │   │   ├── generateId.js
   │   │   └── sampleData.js
   │   ├── styles/
   │   │   └── globals.css
   │   └── assets/
   │       └── sounds/                # Built-in alarm sound files
   ├── server/                        # Optional Express backend
   │   ├── index.js
   │   ├── routes/
   │   │   ├── api.js
   │   │   ├── auth.js
   │   │   └── sync.js
   │   └── middleware/
   │       └── cors.js
   ├── package.json
   ├── vite.config.js
   ├── tailwind.config.js
   ├── postcss.config.js
   ├── jsconfig.json
   └── .gitignore
```

### State Management Architecture

**AppContext (Global State)**
- `timeBlocks[]` - Daily planner entries
- `alarms[]` - Alarm configurations
- `customSounds[]` - User recorded/uploaded audio
- `tasks[]` - Task list with notes, routines, recurring
- `timerSessions[]` - Pomodoro history
- `settings` - User preferences
- `currentView` - Active navigation section

**Persistence Layer**
- localStorage for all user data
- IndexedDB for large audio blobs (future)
- Auto-save on state changes
- Hydration on app load

### Component Communication Flow
```
App.jsx
├── ThemeProvider
├── NotificationProvider
├── AudioProvider
├── AlarmProvider
└── AppProvider
    └── Layout
        ├── Sidebar (navigation)
        ├── Header (date, theme toggle, profile)
        └── Main Content (routed views)
            ├── Dashboard
            ├── DailyPlanner
            ├── AlarmSystem
            ├── AudioStudio
            ├── FocusTimer
            ├── Calendar
            ├── TaskManager
            ├── Statistics
            └── Settings
```

### Key Features Implementation Notes

1. **Daily Planner**: Time-grid (24h), drag-to-create, conflict detection, categories with colors
2. **Alarms**: Web Workers for background timing, Notification API, custom audio assignment
3. **Audio Studio**: MediaRecorder (voice), FileReader (upload), Web Audio API (preview), IndexedDB (storage)
4. **Focus Timer**: Configurable Pomodoro/break cycles, session history, statistics
5. **Calendar**: Three views synced, event CRUD, recurring events
6. **Tasks**: Hierarchical (tasks → subtasks), notes, routines, recurrence rules
7. **Statistics**: Charts (Chart.js or Recharts), heatmap, export data
8. **Settings**: Theme, sounds, notifications, data export/import, reset

### Browser Limitations (Documented)
- Alarms require tab to be open/active
- Background execution not guaranteed
- Service Worker can help but limited on iOS
- Native app needed for true background alarms
- Audio context requires user interaction to unlock

### Responsive Breakpoints
- Mobile: < 640px (single column, bottom nav)
- Tablet: 640px - 1024px (sidebar collapsible)
- Desktop: > 1024px (full sidebar, multi-column layouts)