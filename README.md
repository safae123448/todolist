# TimeFlow – Smart Personal Planner

A premium, minimalist personal planner web application built with React, Tailwind CSS, and modern web APIs. Features a sophisticated dark monochrome design inspired by modern alarm clock interfaces.

## Features

### 📅 Daily Planner
- Time-block scheduling with 24-hour timeline view
- Start/end times, categories, descriptions, priorities
- Drag-to-create, edit, delete, mark complete
- Real-time conflict detection
- List and timeline view modes

### ⏰ Smart Alarm System
- Multiple alarms with custom times, titles, repeat days
- Snooze functionality with customizable duration
- Volume control and vibration support
- Pre-alarm reminders (configurable minutes before)
- Browser notifications with action buttons
- Custom audio assignment per alarm

### 🎵 Custom Audio Studio
- **Record** voice memos using MediaRecorder API
- **Upload** local MP3/WAV/OGG/WebM files (up to 10MB)
- Preview, play/pause, rename, delete sounds
- Personal sound library with metadata
- Built-in alarm sounds included
- Assign different sounds to each alarm

### ⏱️ Focus Timer (Pomodoro)
- Configurable Pomodoro, short break, long break durations
- Session history tracking
- Task association for focus sessions
- Statistics: completed sessions, focus hours
- Auto-start breaks/pomodoros (optional)

### 📆 Calendar
- Day, Week, and Month views
- Unified events from planner, tasks, and routines
- Event creation and editing
- Responsive layout

### ✅ Tasks & Notes
- Hierarchical tasks with subtasks
- Priorities (Low, Medium, High, Urgent)
- Categories with color coding
- Due dates, tags, descriptions
- Rich notes with pinning
- Routines with daily tasks
- Recurring tasks with flexible schedules

### 📊 Statistics
- Completed tasks tracking
- Focus hours visualization
- Weekly comparison charts
- Priority and category breakdowns
- Productivity score

### ⚙️ Settings
- Light/Dark/System theme modes
- Sound and notification preferences
- Data export/import (JSON)
- Master and individual volume controls
- Privacy-first: all data stored locally

## Design System

### Colors (Premium Dark Monochrome)
- **Charcoal Black** `#171719` - Primary background
- **Dark Gray** `#252529` - Cards, surfaces
- **Soft Gray** `#E9E9EC` - Primary text
- **Pure White** `#FFFFFF` - Accents, highlights
- **Border** `#3A3A3E` - Subtle borders

### Typography
- **Display**: Space Grotesk
- **Body**: Inter
- **Mono**: JetBrains Mono

### Components
- Rounded cards with subtle shadows
- Smooth transitions and animations
- Accessible form controls
- Mobile-first responsive design

## Browser Limitations

⚠️ **Important**: Reliable alarms while the browser is closed or device is asleep require a native mobile app or another supported background execution solution. This web application uses:
- `setInterval` for alarm checking (requires active tab)
- Web Notifications API (requires permission)
- Service Worker for limited background support (varies by browser)
- iOS Safari has particularly limited background capabilities

**Do not rely on this web app for critical wake-up alarms.** For guaranteed background alarms, use a native mobile application.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI primitives
│   ├── layout/          # Layout components (Sidebar, Header, etc.)
│   ├── dashboard/       # Dashboard views
│   ├── planner/         # Daily planner
│   ├── alarms/          # Alarm system
│   ├── audio/           # Audio studio
│   ├── timer/           # Focus timer
│   ├── calendar/        # Calendar views
│   ├── tasks/           # Tasks, notes, routines
│   ├── statistics/      # Statistics charts
│   └── settings/        # Settings panels
├── contexts/            # React Context providers
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── assets/              # Static assets
```

## Data Persistence

All data is stored in `localStorage`:
- Time blocks
- Alarms
- Custom sounds (metadata only, blobs in IndexedDB)
- Tasks, notes, routines, recurring tasks
- Timer sessions
- User settings

Data survives browser refreshes and closures.

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus visible states
- Screen reader compatible
- Color contrast compliance

## License

MIT License - feel free to use for personal or commercial projects.

## Acknowledgments

- Built with React 18, Vite, Tailwind CSS
- Charts by Chart.js
- Icons by Heroicons (via inline SVG)
- Fonts from Google Fonts