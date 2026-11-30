import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const LanguageContext = createContext(null)

const translations = {
  en: {
    common: {
      save: 'Save', cancel: 'Cancel', delete: 'Delete', edit: 'Edit', add: 'Add', close: 'Close',
      confirm: 'Confirm', loading: 'Loading...', error: 'Error', success: 'Success', yes: 'Yes', no: 'No',
      enabled: 'Enabled', disabled: 'Disabled', active: 'Active', inactive: 'Inactive', optional: 'Optional',
      required: 'Required', search: 'Search', clear: 'Clear', clearFilters: 'Clear Filters', reset: 'Reset',
      all: 'All', none: 'None', today: 'Today', upcoming: 'Upcoming', welcome: 'Welcome', back: 'Back',
      next: 'Next', previous: 'Previous', more: 'more', version: 'Version', preview: 'Preview', note: 'Note',
      openMenu: 'Open menu', notificationsEnabled: 'Notifications enabled', enableNotifications: 'Enable notifications',
      description: 'Description',
      tomorrow: 'Tomorrow', total: 'Total', blocks: 'Blocks', now: 'Now', byCategory: 'By Category',
      recorded: 'Recorded', uploaded: 'Uploaded', discard: 'Discard', reRecord: 'Re-record', saveSound: 'Save Sound',
      clearAll: 'Clear All', browse: 'click to browse', noTask: 'No task', viewTask: 'View task',
      minShort: 'min', hourShort: 'h', dayShort: 'd', inMinutes: 'in {{n}}m', overdueTasks: '{{n}} overdue task(s)',
      sessionDurations: 'Session Durations', dailyGoal: 'Daily Goal', pomodoros: 'Pomodoros', pomodoroSessions: 'Pomodoro Sessions',
      weeklyComparison: 'Weekly Comparison', pendingByCategory: 'Pending by Category', lastWeek: 'Last Week', productivityScore: 'Productivity Score',
      quickStats: 'Quick Stats', microphoneRequired: 'Microphone Access Required',
      micAccessDesc: 'Please allow microphone access in your browser settings to record audio.',
      maxRecording: 'Maximum recording time: 5 minutes', soundName: 'Sound Name', descriptionOptional: 'Description (optional)',
      myCustomSound: 'My custom sound', soundNamePlaceholder: 'e.g., Morning voice memo',
      upToFiles: 'Up to {{n}} files', addSounds: 'Add {{n}} Sound(s)', totalSounds: 'Total: {{n}}s', mySounds: 'My Sounds',
      recordOrUpload: 'Record or upload audio to build your personal sound library', customSounds: 'custom sounds',
      pomodoroSubtitle: 'Pomodoro sessions & breaks', completeSessionHint: 'Complete a focus session to see history',
      pendingTasks: 'Pending Tasks', totalBadge: 'total', sounds: 'sounds', my: 'My',
      weekdays: 'Weekdays', weekends: 'Weekends', daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly',
      notificationTypes: 'Notification Types', alarmNotificationTitle: 'Alarm', alarmNotificationBody: "It's {{time}} - {{title}}",
      timeToWake: 'Time to wake up!', noUpcoming: 'No upcoming activities', once: 'Once',
      mainNavigation: 'Main navigation', mobileNavigation: 'Mobile navigation', sidebar: 'Sidebar', closeModal: 'Close modal', pickColor: 'Pick color',
    },
    greetings: {
      morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening', welcomeBack: 'Welcome back',
    },
    navigation: {
      dashboard: 'Dashboard', planner: 'Daily Planner', alarms: 'Smart Alarms', audio: 'Audio Studio',
      timer: 'Focus Timer', calendar: 'Calendar', tasks: 'Tasks & Notes', statistics: 'Statistics', settings: 'Settings',
    },
    dashboard: {
      dailyProgress: 'Daily Progress', upcomingActivity: 'Upcoming Activity', taskStats: 'Task Statistics',
      quickActions: 'Quick Actions', quickStats: 'Quick Stats', noTimeBlocks: 'No time blocks scheduled',
      addFirstBlock: 'Add your first time block', completedTasks: 'Completed Tasks', pendingTasks: 'Pending Tasks',
      focusTime: 'Focus Time', sessions: 'Sessions', completed: 'Completed', pending: 'Pending',
      noActivitiesToday: 'No activities scheduled for today', addBlocksPlanner: 'Add time blocks to your planner',
      byPriority: 'By Priority', viewAll: 'View All',
    },
    planner: {
      title: 'Daily Planner', addBlock: 'Add Block', newTimeBlock: 'New Time Block', editTimeBlock: 'Edit Time Block',
      blockTitle: 'Title', description: 'Description', startTime: 'Start Time', endTime: 'End Time',
      category: 'Category', priority: 'Priority', schedulingConflict: 'Scheduling Conflict',
      conflictsWith: 'This time block conflicts with existing block(s):', noBlocksToday: 'No time blocks scheduled for today',
      addFirstTimeBlock: 'Add your first time block to start planning your day', timeline: 'Timeline', list: 'List',
      markComplete: 'Mark complete', markIncomplete: 'Mark incomplete', createBlock: 'Create Block', saveChanges: 'Save Changes',
    },
    alarms: {
      title: 'Smart Alarms', addAlarm: 'Add Alarm', editAlarm: 'Edit Alarm', newAlarm: 'New Alarm',
      alarmTitle: 'Alarm Title', time: 'Time', repeatDays: 'Repeat Days', sound: 'Sound', alarmSound: 'Alarm Sound',
      volume: 'Volume', snooze: 'Snooze', snoozeMinutes: 'Snooze (minutes)', preAlarm: 'Pre-alarm Reminder (minutes before)',
      preAlarmAt: 'Pre-alarm will trigger at', vibration: 'Vibration', advanced: 'Advanced Settings',
      showAdvanced: 'Show Advanced Settings', hideAdvanced: 'Hide Advanced Settings',
      activeAlarms: 'alarms active', ringing: 'Ringing', snoozed: 'Snoozed', off: 'Off', dismiss: 'Dismiss',
      noAlarms: 'No alarms set', createFirstAlarm: 'Create your first alarm to get started',
      enableNotifications: 'Enable Notifications', notificationsRequired: 'Enable notifications for alarms to work',
      upcomingAlarms: 'Upcoming Alarms', nextAlarm: 'Next Alarm', noUpcomingAlarms: 'No upcoming alarms',
      alarmRinging: 'Alarm Ringing', preAlarmRinging: 'Pre-alarm Ringing', createAlarm: 'Create Alarm',
      disableAlarm: 'Disable This Alarm', selectDay: 'Select at least one day',
      errTimeRequired: 'Time is required', errTimeInvalid: 'Invalid time format (HH:MM)', errTitleRequired: 'Title is required',
      errVolume: 'Volume must be between 0 and 1', errSnooze: 'Snooze must be between 1 and 60 minutes', errPreAlarm: 'Pre-alarm must be between 0 and 60 minutes',
    },
    audio: {
      title: 'Audio Studio', recorder: 'Recorder', library: 'Library', uploader: 'Uploader', builtinSounds: 'Built-in Sounds',
      startRecording: 'Start Recording', stopRecording: 'Stop Recording', pauseRecording: 'Pause', resumeRecording: 'Resume',
      recording: 'Recording...', clickToRecord: 'Click to start recording', recordingHint: 'Your recording will appear here',
      recordingPaused: 'Recording paused',
      uploadAudio: 'Upload Audio', dragDrop: 'Drag and drop audio files here', supportedFormats: 'Supported formats: MP3, WAV, OGG, M4A',
      maxFileSize: 'Maximum file size: 10MB', noRecordings: 'No recordings yet', noCustomSounds: 'No custom sounds uploaded',
      alarmSounds: 'Alarm Sounds', timerSounds: 'Timer Sounds', notificationSounds: 'Notification Sounds',
      previewVolume: 'Preview Volume', play: 'Play', stop: 'Stop', delete: 'Delete', builtin: 'Built-in', custom: 'Custom', download: 'Download',
    },
    timer: {
      title: 'Focus Timer', work: 'Work', shortBreak: 'Short Break', longBreak: 'Long Break',
      start: 'Start', pause: 'Pause', resume: 'Resume', reset: 'Reset', skip: 'Skip',
      sessionComplete: 'Session Complete!', takeBreak: 'Take a break', backToWork: 'Back to work',
      sessionsCompleted: 'Sessions Completed', totalFocusTime: 'Total Focus Time', settings: 'Timer Settings',
      workDuration: 'Work Duration', shortBreakDuration: 'Short Break Duration', longBreakDuration: 'Long Break Duration',
      sessionsBeforeLongBreak: 'Sessions Before Long Break', autoStartBreaks: 'Auto-start Breaks',
      autoStartWork: 'Auto-start Work Sessions', completionSound: 'Completion Sound', tickingSound: 'Ticking Sound',
      focusTime: 'Focus Time', sessionHistory: 'Session History', noSessions: 'No sessions yet',
    },
    calendar: {
      title: 'Calendar', month: 'Month', week: 'Week', day: 'Day', today: 'Today', previous: 'Previous', next: 'Next',
      noEvents: 'No events for this day', addEvent: 'Add Event', editEvent: 'Edit Event', newEvent: 'New Event',
      eventTitle: 'Event Title', eventDate: 'Date', eventTime: 'Time', allDay: 'All Day', createEvent: 'Create Event',
    },
    tasks: {
      title: 'Tasks & Notes', addTask: 'Add Task', editTask: 'Edit Task', newTask: 'New Task', taskTitle: 'Task title',
      dueDate: 'Due Date', priority: 'Priority', tags: 'Tags', subtasks: 'Subtasks', addSubtask: 'Add subtask...',
      completed: 'Completed', pending: 'Pending', inProgress: 'In Progress', overdue: 'Overdue',
      noTasks: 'No tasks yet', addFirstTask: 'Create your first task to get started', noMatch: 'No tasks match your filters',
      filterAll: 'All', filterActive: 'Active', filterCompleted: 'Completed', allPriorities: 'All Priorities',
      allCategories: 'All Categories', clearFilters: 'Clear Filters', createTask: 'Create Task',
      notes: 'Notes', routines: 'Routines', recurring: 'Recurring', status: 'Status', search: 'Search tasks...',
      pendingCount: 'pending', completedCount: 'completed',
      reminderSound: 'Reminder Sound', noSound: 'No sound (default)',
    },
    statistics: {
      title: 'Statistics', overview: 'Overview', productivity: 'Productivity', focusTime: 'Focus Time',
      tasksCompleted: 'Tasks Completed', alarmsTriggered: 'Alarms Triggered', streak: 'Current Streak', bestStreak: 'Best Streak',
      thisWeek: 'This Week', thisMonth: 'This Month', thisYear: 'This Year', dailyAverage: 'Daily Average',
      completionRate: 'Completion Rate', trackProgress: 'Track your productivity & progress', noPending: 'No pending tasks',
      totalTasks: 'Total Tasks', byPriority: 'By Priority',
    },
    settings: {
      title: 'Settings', appearance: 'Appearance', theme: 'Theme', darkMode: 'Dark Mode', lightMode: 'Light Mode',
      systemTheme: 'System Theme', language: 'Language', english: 'English', arabic: 'Arabic', french: 'French',
      notifications: 'Notifications', enableNotifications: 'Enable Notifications', sound: 'Sound', enableSound: 'Enable Sound',
      masterVolume: 'Master Volume', masterSound: 'Master Sound', data: 'Data', exportData: 'Export Data', importData: 'Import Data',
      clearAllData: 'Clear All Data', resetSettings: 'Reset Settings', about: 'About', version: 'Version',
      customize: 'Customize your TimeFlow experience', typography: 'Typography & Colors', categories: 'Categories', quickToggle: 'Quick Toggle', individualVolumes: 'Individual Volumes',
      alarmVolume: 'Alarm Volume', timerVolume: 'Timer Volume', testSounds: 'Test Sounds', testAlarm: 'Test Alarm',
      testTimer: 'Test Timer', testNotification: 'Test Notification', browserNotifications: 'Browser Notifications',
      notifDesc: 'Receive alarms and reminders as system notifications', notifNotEnabled: 'Notifications not enabled',
      notifEnableDesc: 'Enable to receive alarm and timer notifications', exportDesc: 'Download a complete backup of all your TimeFlow data',
      exportAll: 'Export All Data (JSON)', importDesc: 'Restore from a previously exported backup file', selectBackup: 'Click to select backup file',
      jsonOnly: 'JSON format only', dangerZone: 'Danger Zone', irreversible: 'Irreversible actions', resetAll: 'Reset All Data',
      resetWarning: 'This will permanently delete all your tasks, alarms, sounds, and settings.', rtlSupport: 'RTL Support',
      rtlDesc: 'Right-to-left layout for Arabic', features: 'Features', privacy: 'Privacy',
      privacyDesc: 'All data is stored locally in your browser. No data is sent to external servers.',
      smartPlanner: 'Smart Personal Planner', browserLimitations: 'Browser Limitations',
      alarmsTabOpen: 'Alarms require this tab to be open. For reliable background alarms, a native mobile app is needed.',
    },
    categories: {
      study: 'Study', work: 'Work', personal: 'Personal', health: 'Health', exercise: 'Exercise', learning: 'Learning', other: 'Other',
      finance: 'Finance', social: 'Social', creative: 'Creative',
    },
    priorities: {
      low: 'Low', medium: 'Medium', high: 'High', urgent: 'Urgent',
    },
    days: {
      sunday: 'Sunday', monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday',
      short: { sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat' },
    },
    months: {
      january: 'January', february: 'February', march: 'March', april: 'April', may: 'May', june: 'June',
      july: 'July', august: 'August', september: 'September', october: 'October', november: 'November', december: 'December',
    },
  },
  ar: {
    common: {
      save: 'حفظ', cancel: 'إلغاء', delete: 'حذف', edit: 'تعديل', add: 'إضافة', close: 'إغلاق',
      confirm: 'تأكيد', loading: 'جاري التحميل...', error: 'خطأ', success: 'نجاح', yes: 'نعم', no: 'لا',
      enabled: 'مفعّل', disabled: 'معطل', active: 'نشط', inactive: 'غير نشط', optional: 'اختياري',
      required: 'مطلوب', search: 'بحث', clear: 'مسح', clearFilters: 'مسح عوامل التصفية', reset: 'إعادة ضبط',
      all: 'الكل', none: 'لا شيء', today: 'اليوم', upcoming: 'القادمة', welcome: 'مرحباً', back: 'رجوع',
      next: 'التالي', previous: 'السابق', more: 'المزيد', version: 'الإصدار', preview: 'معاينة', note: 'ملاحظة',
      openMenu: 'فتح القائمة', notificationsEnabled: 'الإشعارات مفعلة', enableNotifications: 'تفعيل الإشعارات',
      tomorrow: 'غداً', total: 'الإجمالي', blocks: 'الكتل', now: 'الآن', byCategory: 'حسب الفئة',
      recorded: 'مسجل', uploaded: 'تم تحميله', discard: 'تجاهل', reRecord: 'إعادة التسجيل', saveSound: 'حفظ الصوت',
      clearAll: 'مسح الكل', browse: 'انقر للتصفح', noTask: 'لا توجد مهمة', viewTask: 'عرض المهمة',
      minShort: 'د', hourShort: 'س', dayShort: 'ي', inMinutes: 'خلال {{n}} د', overdueTasks: '{{n}} مهمة متأخرة',
      sessionDurations: 'مدد الجلسات', dailyGoal: 'الهدف اليومي', pomodoros: 'جلسات بومودورو', pomodoroSessions: 'جلسات بومودورو',
      weeklyComparison: 'مقارنة أسبوعية', pendingByCategory: 'المعلقة حسب الفئة', lastWeek: 'الأسبوع الماضي', productivityScore: 'مؤشر الإنتاجية',
      quickStats: 'إحصائيات سريعة', microphoneRequired: 'يلزم الوصول للميكروفون',
      micAccessDesc: 'يرجى السماح بالوصول إلى الميكروفون في إعدادات المتصفح لتسجيل الصوت.',
      maxRecording: 'الحد الأقصى لمدة التسجيل: 5 دقائق', soundName: 'اسم الصوت', descriptionOptional: 'الوصف (اختياري)',
      myCustomSound: 'صوتي المخصص', soundNamePlaceholder: 'مثال: مذكرة صوتية صباحية',
      upToFiles: 'حتى {{n}} ملفات', addSounds: 'إضافة {{n}} صوت', totalSounds: 'الإجمالي: {{n}} ث', mySounds: 'أصواتي',
      recordOrUpload: 'سجل أو حمّل صوتاً لبناء مكتبة أصواتك الشخصية', customSounds: 'أصوات مخصصة',
      pomodoroSubtitle: 'جلسات بومودورو واستراحات', completeSessionHint: 'أكمل جلسة تركيز لرؤية السجل',
      pendingTasks: 'المهام المعلقة', totalBadge: 'الإجمالي', sounds: 'أصوات', my: 'خاصتي',
      weekdays: 'أيام الأسبوع', weekends: 'نهاية الأسبوع', daily: 'يومي', weekly: 'أسبوعي', monthly: 'شهري', yearly: 'سنوي',
      notificationTypes: 'أنواع الإشعارات', alarmNotificationTitle: 'منبه', alarmNotificationBody: 'إنها {{time}} - {{title}}',
      timeToWake: 'حان وقت الاستيقاظ!', noUpcoming: 'لا توجد أنشطة قادمة', once: 'مرة واحدة',
      mainNavigation: 'التنقل الرئيسي', mobileNavigation: 'تنقل الهاتف', sidebar: 'الشريط الجانبي', closeModal: 'إغلاق النافذة', pickColor: 'اختر لوناً',
    },
    greetings: {
      morning: 'صباح الخير', afternoon: 'مساء الخير', evening: 'مساء الخير', welcomeBack: 'مرحباً بعودتك',
    },
    navigation: {
      dashboard: 'لوحة التحكم', planner: 'المخطط اليومي', alarms: 'المنبهات الذكية', audio: 'استوديو الصوت',
      timer: 'مؤقت التركيز', calendar: 'التقويم', tasks: 'المهام والملاحظات', statistics: 'الإحصائيات', settings: 'الإعدادات',
    },
    dashboard: {
      dailyProgress: 'التقدم اليومي', upcomingActivity: 'الأنشطة القادمة', taskStats: 'إحصائيات المهام',
      quickActions: 'إجراءات سريعة', quickStats: 'إحصائيات سريعة', noTimeBlocks: 'لا توجد كتل زمنية مجدولة',
      addFirstBlock: 'أضف أول كتلة زمنية لك', completedTasks: 'المهام المكتملة', pendingTasks: 'المهام المعلقة',
      focusTime: 'وقت التركيز', sessions: 'الجلسات', completed: 'مكتملة', pending: 'قيد الانتظار',
      noActivitiesToday: 'لا توجد أنشطة مجدولة لهذا اليوم', addBlocksPlanner: 'أضف كتل زمنية إلى مخططك',
      byPriority: 'حسب الأولوية', viewAll: 'عرض الكل',
    },
    planner: {
      title: 'المخطط اليومي', addBlock: 'إضافة نشاط', newTimeBlock: 'كتلة زمنية جديدة', editTimeBlock: 'تعديل الكتلة الزمنية',
      blockTitle: 'العنوان', description: 'الوصف', startTime: 'وقت البدء', endTime: 'وقت الانتهاء',
      category: 'الفئة', priority: 'الأولوية', schedulingConflict: 'تضارب في المواعيد',
      conflictsWith: 'هذه الكتلة الزمنية تتعارض مع الكتل الموجودة:', noBlocksToday: 'لا توجد كتل زمنية مجدولة لليوم',
      addFirstTimeBlock: 'أضف أول كتلة زمنية لبدء تخطيط يومك', timeline: 'الخط الزمني', list: 'قائمة',
      markComplete: 'تحديد كمكتمل', markIncomplete: 'إلغاء التحديد', createBlock: 'إنشاء كتلة', saveChanges: 'حفظ التغييرات',
    },
    alarms: {
      title: 'المنبهات الذكية', addAlarm: 'إضافة منبه', editAlarm: 'تعديل المنبه', newAlarm: 'منبه جديد',
      alarmTitle: 'عنوان المنبه', time: 'الوقت', repeatDays: 'أيام التكرار', sound: 'الصوت', alarmSound: 'صوت المنبه',
      volume: 'مستوى الصوت', snooze: 'الغفوة', snoozeMinutes: 'الغفوة (دقائق)', preAlarm: 'تذكير مبكر (دقائق قبل)',
      preAlarmAt: 'سيعمل التنبيه المبكر عند', vibration: 'الاهتزاز', advanced: 'الإعدادات المتقدمة',
      showAdvanced: 'إظهار الإعدادات المتقدمة', hideAdvanced: 'إخفاء الإعدادات المتقدمة',
      activeAlarms: 'منبهات نشطة', ringing: 'يرن الآن', snoozed: 'مؤجل', off: 'متوقف', dismiss: 'إيقاف',
      noAlarms: 'لا توجد منبهات', createFirstAlarm: 'أنشئ أول منبه للبدء',
      enableNotifications: 'تفعيل الإشعارات', notificationsRequired: 'فعّل الإشعارات لعمل المنبهات',
      upcomingAlarms: 'المنبهات القادمة', nextAlarm: 'المنبه التالي', noUpcomingAlarms: 'لا توجد منبهات قادمة',
      alarmRinging: 'المنبه يرن', preAlarmRinging: 'تنبيه مبكر يرن', createAlarm: 'إنشاء منبه',
      disableAlarm: 'تعطيل هذا المنبه', selectDay: 'اختر يوماً واحداً على الأقل',
      errTimeRequired: 'الوقت مطلوب', errTimeInvalid: 'صيغة الوقت غير صالحة (HH:MM)', errTitleRequired: 'العنوان مطلوب',
      errVolume: 'يجب أن يكون مستوى الصوت بين 0 و 1', errSnooze: 'يجب أن تكون الغفوة بين 1 و 60 دقيقة', errPreAlarm: 'يجب أن يكون التنبيه المبكر بين 0 و 60 دقيقة',
    },
audio: {
      title: 'استوديو الصوت', recorder: 'المسجل', library: 'المكتبة', uploader: 'التحميل', builtinSounds: 'الأصوات المدمجة',
      startRecording: 'بدء التسجيل', stopRecording: 'إيقاف التسجيل', pauseRecording: 'إيقاف مؤقت', resumeRecording: 'استئناف',
      recording: 'جاري التسجيل...', clickToRecord: 'انقر لبدء التسجيل', recordingHint: 'سيظهر تسجيلك هنا',
      recordingPaused: 'التسجيل متوقف مؤقتاً',
      uploadAudio: 'تحميل صوت', dragDrop: 'اسحب وأفلت ملفات الصوت هنا', supportedFormats: 'الصيغ المدعومة: MP3, WAV, OGG, M4A',
      maxFileSize: 'الحد الأقصى لحجم الملف: 10 ميجابايت', noRecordings: 'لا توجد تسجيلات بعد', noCustomSounds: 'لا توجد أصوات مخصصة',
      alarmSounds: 'أصوات المنبه', timerSounds: 'أصوات المؤقت', notificationSounds: 'أصوات الإشعار',
      previewVolume: 'معاينة مستوى الصوت', play: 'تشغيل', stop: 'إيقاف', delete: 'حذف', builtin: 'مدمج', custom: 'مخصص', download: 'تحميل',
    },
    timer: {
      title: 'مؤقت التركيز', work: 'عمل', shortBreak: 'استراحة قصيرة', longBreak: 'استراحة طويلة',
      start: 'ابدأ', pause: 'إيقاف مؤقت', resume: 'استئناف', reset: 'إعادة ضبط', skip: 'تخطي',
      sessionComplete: 'اكتملت الجلسة!', takeBreak: 'خذ استراحة', backToWork: 'العودة للعمل',
      sessionsCompleted: 'الجلسات المكتملة', totalFocusTime: 'إجمالي وقت التركيز', settings: 'إعدادات المؤقت',
      workDuration: 'مدة العمل', shortBreakDuration: 'مدة الاستراحة القصيرة', longBreakDuration: 'مدة الاستراحة الطويلة',
      sessionsBeforeLongBreak: 'الجلسات قبل الاستراحة الطويلة', autoStartBreaks: 'بدء الاستراحات تلقائياً',
      autoStartWork: 'بدء جلسات العمل تلقائياً', completionSound: 'صوت الإكمال', tickingSound: 'صوت التكتكة',
      focusTime: 'وقت التركيز', sessionHistory: 'سجل الجلسات', noSessions: 'لا توجد جلسات بعد',
    },
    calendar: {
      title: 'التقويم', month: 'شهر', week: 'أسبوع', day: 'يوم', today: 'اليوم', previous: 'السابق', next: 'التالي',
      noEvents: 'لا توجد أحداث لهذا اليوم', addEvent: 'إضافة حدث', editEvent: 'تعديل الحدث', newEvent: 'حدث جديد',
      eventTitle: 'عنوان الحدث', eventDate: 'التاريخ', eventTime: 'الوقت', allDay: 'طوال اليوم', createEvent: 'إنشاء حدث',
    },
    tasks: {
      title: 'المهام والملاحظات', addTask: 'إضافة مهمة', editTask: 'تعديل المهمة', newTask: 'مهمة جديدة', taskTitle: 'عنوان المهمة',
      dueDate: 'تاريخ الاستحقاق', priority: 'الأولوية', tags: 'الوسوم', subtasks: 'المهام الفرعية', addSubtask: 'إضافة مهمة فرعية...',
      completed: 'مكتملة', pending: 'قيد الانتظار', inProgress: 'قيد التنفيذ', overdue: 'متأخرة',
      noTasks: 'لا توجد مهام بعد', addFirstTask: 'أنشئ أول مهمة للبدء', noMatch: 'لا توجد مهام تطابق التصفية',
      filterAll: 'الكل', filterActive: 'نشطة', filterCompleted: 'مكتملة', allPriorities: 'كل الأولويات',
      allCategories: 'كل الفئات', clearFilters: 'مسح التصفية', createTask: 'إنشاء مهمة',
      notes: 'الملاحظات', routines: 'الروتين', recurring: 'متكررة', status: 'الحالة', search: 'بحث في المهام...',
      pendingCount: 'معلقة', completedCount: 'مكتملة',
      reminderSound: 'صوت التذكير', noSound: 'بدون صوت (افتراضي)',
    },
    statistics: {
      title: 'الإحصائيات', overview: 'نظرة عامة', productivity: 'الإنتاجية', focusTime: 'وقت التركيز',
      tasksCompleted: 'المهام المكتملة', alarmsTriggered: 'المنبهات المفعلة', streak: 'السلسلة الحالية', bestStreak: 'أفضل سلسلة',
      thisWeek: 'هذا الأسبوع', thisMonth: 'هذا الشهر', thisYear: 'هذا العام', dailyAverage: 'المتوسط اليومي',
      completionRate: 'معدل الإكمال', trackProgress: 'تتبع إنتاجيتك وتقدمك', noPending: 'لا توجد مهام معلقة',
      totalTasks: 'إجمالي المهام', byPriority: 'حسب الأولوية',
    },
    settings: {
      title: 'الإعدادات', appearance: 'المظهر', theme: 'السمة', darkMode: 'الوضع الداكن', lightMode: 'الوضع الفاتح',
      systemTheme: 'سمة النظام', language: 'اللغة', english: 'الإنجليزية', arabic: 'العربية', french: 'الفرنسية',
      notifications: 'الإشعارات', enableNotifications: 'تفعيل الإشعارات', sound: 'الصوت', enableSound: 'تفعيل الصوت',
      masterVolume: 'مستوى الصوت الرئيسي', masterSound: 'الصوت الرئيسي', data: 'البيانات', exportData: 'تصدير البيانات', importData: 'استيراد البيانات',
      clearAllData: 'مسح جميع البيانات', resetSettings: 'إعادة تعيين الإعدادات', about: 'حول', version: 'الإصدار',
      customize: 'خصص تجربة TimeFlow الخاصة بك', typography: 'الخطوط والألوان', categories: 'الفئات', quickToggle: 'تبديل سريع', individualVolumes: 'مستويات الصوت الفردية',
      alarmVolume: 'مستوى صوت المنبه', timerVolume: 'مستوى صوت المؤقت', testSounds: 'اختبار الأصوات', testAlarm: 'اختبار المنبه',
      testTimer: 'اختبار المؤقت', testNotification: 'اختبار الإشعار', browserNotifications: 'إشعارات المتصفح',
      notifDesc: 'استقبل المنبهات والتذكيرات كإشعارات نظام', notifNotEnabled: 'الإشعارات غير مفعلة',
      notifEnableDesc: 'فعّلها لاستقبال إشعارات المنبه والمؤقت', exportDesc: 'تنزيل نسخة احتياطية كاملة من جميع بيانات TimeFlow',
      exportAll: 'تصدير كل البيانات (JSON)', importDesc: 'استعادة من ملف نسخة احتياطية تم تصديره سابقاً', selectBackup: 'انقر لاختيار ملف النسخة الاحتياطية',
      jsonOnly: 'صيغة JSON فقط', dangerZone: 'منطقة الخطر', irreversible: 'إجراءات لا يمكن التراجع عنها', resetAll: 'مسح جميع البيانات',
      resetWarning: 'سيؤدي هذا إلى حذف جميع مهامك ومنبهاتك وأصواتك وإعداداتك نهائياً.', rtlSupport: 'دعم RTL',
      rtlDesc: 'تخطيط من اليمين إلى اليسار للعربية', features: 'الميزات', privacy: 'الخصوصية',
      privacyDesc: 'يتم تخزين جميع البيانات محلياً في متصفحك. لا يتم إرسال أي بيانات إلى خوادم خارجية.',
      smartPlanner: 'مخطط شخصي ذكي', browserLimitations: 'قيود المتصفح',
      alarmsTabOpen: 'تتطلب المنبهات فتح هذا التبويب. للمنبهات في الخلفية بشكل موثوق، يلزم تطبيق أصلي.',
    },
    categories: {
      study: 'الدراسة', work: 'العمل', personal: 'شخصي', health: 'الصحة', exercise: 'الرياضة', learning: 'التعلم', other: 'أخرى',
      finance: 'المالية', social: 'اجتماعي', creative: 'إبداعي',
    },
    priorities: {
      low: 'منخفض', medium: 'متوسط', high: 'مرتفع', urgent: 'عاجل',
    },
    days: {
      sunday: 'الأحد', monday: 'الإثنين', tuesday: 'الثلاثاء', wednesday: 'الأربعاء', thursday: 'الخميس', friday: 'الجمعة', saturday: 'السبت',
      short: { sun: 'أحد', mon: 'إثنين', tue: 'ثلاثاء', wed: 'أربعاء', thu: 'خميس', fri: 'جمعة', sat: 'سبت' },
    },
    months: {
      january: 'يناير', february: 'فبراير', march: 'مارس', april: 'أبريل', may: 'مايو', june: 'يونيو',
      july: 'يوليو', august: 'أغسطس', september: 'سبتمبر', october: 'أكتوبر', november: 'نوفمبر', december: 'ديسمبر',
    },
  },
  fr: {
    common: {
      save: 'Enregistrer', cancel: 'Annuler', delete: 'Supprimer', edit: 'Modifier', add: 'Ajouter', close: 'Fermer',
      confirm: 'Confirmer', loading: 'Chargement...', error: 'Erreur', success: 'Succès', yes: 'Oui', no: 'Non',
      enabled: 'Activé', disabled: 'Désactivé', active: 'Actif', inactive: 'Inactif', optional: 'Facultatif',
      required: 'Requis', search: 'Rechercher', clear: 'Effacer', clearFilters: 'Effacer les filtres', reset: 'Réinitialiser',
      all: 'Tout', none: 'Aucun', today: "Aujourd'hui", upcoming: 'À venir', welcome: 'Bienvenue', back: 'Retour',
      next: 'Suivant', previous: 'Précédent', more: 'plus', version: 'Version', preview: 'Aperçu', note: 'Note',
      openMenu: 'Ouvrir le menu', notificationsEnabled: 'Notifications activées', enableNotifications: 'Activer les notifications',
      tomorrow: 'Demain', total: 'Total', blocks: 'Blocs', now: 'Maintenant', byCategory: 'Par catégorie',
      recorded: 'Enregistré', uploaded: 'Téléversé', discard: 'Abandonner', reRecord: 'Réenregistrer', saveSound: 'Enregistrer le son',
      clearAll: 'Tout effacer', browse: 'cliquez pour parcourir', noTask: 'Aucune tâche', viewTask: 'Voir la tâche',
      minShort: 'min', hourShort: 'h', dayShort: 'j', inMinutes: 'dans {{n}}m', overdueTasks: '{{n}} tâche(s) en retard',
      sessionDurations: 'Durées des sessions', dailyGoal: 'Objectif quotidien', pomodoros: 'Pomodoros', pomodoroSessions: 'Sessions Pomodoro',
      weeklyComparison: 'Comparaison hebdomadaire', pendingByCategory: 'En attente par catégorie', lastWeek: 'Semaine dernière', productivityScore: 'Score de productivité',
      quickStats: 'Stats rapides', microphoneRequired: 'Accès au microphone requis',
      micAccessDesc: 'Veuillez autoriser l\'accès au microphone dans les paramètres de votre navigateur pour enregistrer.',
      maxRecording: 'Durée maximale d\'enregistrement : 5 minutes', soundName: 'Nom du son', descriptionOptional: 'Description (facultatif)',
      myCustomSound: 'Mon son personnalisé', soundNamePlaceholder: 'ex. : Mémo vocal du matin',
      upToFiles: 'Jusqu\'à {{n}} fichiers', addSounds: 'Ajouter {{n}} son(s)', totalSounds: 'Total : {{n}}s', mySounds: 'Mes sons',
      recordOrUpload: 'Enregistrez ou téléversez un audio pour créer votre bibliothèque de sons', customSounds: 'sons personnalisés',
      pomodoroSubtitle: 'Sessions Pomodoro et pauses', completeSessionHint: 'Terminez une session de concentration pour voir l\'historique',
      pendingTasks: 'Tâches en attente', totalBadge: 'total', sounds: 'sons', my: 'Mes',
      weekdays: 'Jours de semaine', weekends: 'Week-ends', daily: 'Quotidien', weekly: 'Hebdomadaire', monthly: 'Mensuel', yearly: 'Annuel',
      notificationTypes: 'Types de notifications', alarmNotificationTitle: 'Alarme', alarmNotificationBody: 'Il est {{time}} - {{title}}',
      timeToWake: 'Il est temps de se réveiller !', noUpcoming: 'Aucune activité à venir', once: 'Une fois',
      mainNavigation: 'Navigation principale', mobileNavigation: 'Navigation mobile', sidebar: 'Barre latérale', closeModal: 'Fermer la fenêtre', pickColor: 'Choisir une couleur',
    },
    greetings: {
      morning: 'Bonjour', afternoon: 'Bon après-midi', evening: 'Bonsoir', welcomeBack: 'Bon retour',
    },
    navigation: {
      dashboard: 'Tableau de bord', planner: 'Planificateur', alarms: 'Alarmes intelligentes', audio: 'Studio audio',
      timer: 'Minuteur', calendar: 'Calendrier', tasks: 'Tâches et notes', statistics: 'Statistiques', settings: 'Paramètres',
    },
    dashboard: {
      dailyProgress: 'Progrès quotidien', upcomingActivity: 'Activités à venir', taskStats: 'Statistiques des tâches',
      quickActions: 'Actions rapides', quickStats: 'Stats rapides', noTimeBlocks: 'Aucun bloc de temps planifié',
      addFirstBlock: 'Ajoutez votre premier bloc de temps', completedTasks: 'Tâches terminées', pendingTasks: 'Tâches en attente',
      focusTime: 'Temps de concentration', sessions: 'Sessions', completed: 'Terminées', pending: 'En attente',
      noActivitiesToday: 'Aucune activité planifiée pour aujourd\'hui', addBlocksPlanner: 'Ajoutez des blocs de temps à votre planificateur',
      byPriority: 'Par priorité', viewAll: 'Tout voir',
    },
    planner: {
      title: 'Planificateur', addBlock: 'Ajouter un bloc', newTimeBlock: 'Nouveau bloc de temps', editTimeBlock: 'Modifier le bloc',
      blockTitle: 'Titre', description: 'Description', startTime: 'Heure de début', endTime: 'Heure de fin',
      category: 'Catégorie', priority: 'Priorité', schedulingConflict: 'Conflit de planification',
      conflictsWith: 'Ce bloc de temps entre en conflit avec les blocs existants :', noBlocksToday: 'Aucun bloc de temps prévu aujourd\'hui',
      addFirstTimeBlock: 'Ajoutez votre premier bloc de temps pour commencer à planifier votre journée', timeline: 'Chronologie', list: 'Liste',
      markComplete: 'Marquer terminé', markIncomplete: 'Marquer non terminé', createBlock: 'Créer le bloc', saveChanges: 'Enregistrer',
    },
    alarms: {
      title: 'Alarmes intelligentes', addAlarm: 'Ajouter une alarme', editAlarm: 'Modifier l\'alarme', newAlarm: 'Nouvelle alarme',
      alarmTitle: 'Titre de l\'alarme', time: 'Heure', repeatDays: 'Jours de répétition', sound: 'Son', alarmSound: 'Son de l\'alarme',
      volume: 'Volume', snooze: 'Répétition', snoozeMinutes: 'Répétition (minutes)', preAlarm: 'Pré-alarme (minutes avant)',
      preAlarmAt: 'La pré-alarme se déclenchera à', vibration: 'Vibration', advanced: 'Paramètres avancés',
      showAdvanced: 'Afficher les paramètres avancés', hideAdvanced: 'Masquer les paramètres avancés',
      activeAlarms: 'alarmes actives', ringing: 'Sonnerie', snoozed: 'En pause', off: 'Désactivé', dismiss: 'Arrêter',
      noAlarms: 'Aucune alarme', createFirstAlarm: 'Créez votre première alarme pour commencer',
      enableNotifications: 'Activer les notifications', notificationsRequired: 'Activez les notifications pour les alarmes',
      upcomingAlarms: 'Alarmes à venir', nextAlarm: 'Prochaine alarme', noUpcomingAlarms: 'Aucune alarme à venir',
      alarmRinging: 'Alarme en sonnerie', preAlarmRinging: 'Pré-alarme en sonnerie', createAlarm: 'Créer l\'alarme',
      disableAlarm: 'Désactiver cette alarme', selectDay: 'Sélectionnez au moins un jour',
      errTimeRequired: 'L\'heure est requise', errTimeInvalid: 'Format d\'heure invalide (HH:MM)', errTitleRequired: 'Le titre est requis',
      errVolume: 'Le volume doit être compris entre 0 et 1', errSnooze: 'La répétition doit être comprise entre 1 et 60 minutes', errPreAlarm: 'La pré-alarme doit être comprise entre 0 et 60 minutes',
    },
    audio: {
      title: 'Studio audio', recorder: 'Enregistreur', library: 'Bibliothèque', uploader: 'Téléversement', builtinSounds: 'Sons intégrés',
      startRecording: 'Démarrer l\'enregistrement', stopRecording: 'Arrêter l\'enregistrement', pauseRecording: 'Pause', resumeRecording: 'Reprendre',
      recording: 'Enregistrement...', clickToRecord: 'Cliquez pour commencer l\'enregistrement', recordingHint: 'Votre enregistrement apparaîtra ici',
      recordingPaused: 'Enregistrement en pause',
      uploadAudio: 'Téléverser un audio', dragDrop: 'Glissez et déposez les fichiers audio ici', supportedFormats: 'Formats pris en charge : MP3, WAV, OGG, M4A',
      maxFileSize: 'Taille maximale : 10 Mo', noRecordings: 'Aucun enregistrement', noCustomSounds: 'Aucun son personnalisé',
      alarmSounds: 'Sons d\'alarme', timerSounds: 'Sons du minuteur', notificationSounds: 'Sons de notification',
      previewVolume: 'Volume de prévisualisation', play: 'Lire', stop: 'Arrêter', delete: 'Supprimer', builtin: 'Intégré', custom: 'Personnalisé', download: 'Télécharger',
    },
    timer: {
      title: 'Minuteur', work: 'Travail', shortBreak: 'Courte pause', longBreak: 'Longue pause',
      start: 'Démarrer', pause: 'Pause', resume: 'Reprendre', reset: 'Réinitialiser', skip: 'Passer',
      sessionComplete: 'Session terminée !', takeBreak: 'Prenez une pause', backToWork: 'Retour au travail',
      sessionsCompleted: 'Sessions terminées', totalFocusTime: 'Temps de concentration total', settings: 'Paramètres du minuteur',
      workDuration: 'Durée de travail', shortBreakDuration: 'Durée courte pause', longBreakDuration: 'Durée longue pause',
      sessionsBeforeLongBreak: 'Sessions avant longue pause', autoStartBreaks: 'Démarrer les pauses automatiquement',
      autoStartWork: 'Démarrer les sessions de travail automatiquement', completionSound: 'Son de fin', tickingSound: 'Son de tic-tac',
      focusTime: 'Temps de concentration', sessionHistory: 'Historique des sessions', noSessions: 'Aucune session',
    },
    calendar: {
      title: 'Calendrier', month: 'Mois', week: 'Semaine', day: 'Jour', today: "Aujourd'hui", previous: 'Précédent', next: 'Suivant',
      noEvents: 'Aucun événement pour ce jour', addEvent: 'Ajouter un événement', editEvent: 'Modifier l\'événement', newEvent: 'Nouvel événement',
      eventTitle: 'Titre de l\'événement', eventDate: 'Date', eventTime: 'Heure', allDay: 'Toute la journée', createEvent: 'Créer l\'événement',
    },
    tasks: {
      title: 'Tâches et notes', addTask: 'Ajouter une tâche', editTask: 'Modifier la tâche', newTask: 'Nouvelle tâche', taskTitle: 'Titre de la tâche',
      dueDate: 'Date d\'échéance', priority: 'Priorité', tags: 'Étiquettes', subtasks: 'Sous-tâches', addSubtask: 'Ajouter une sous-tâche...',
      completed: 'Terminées', pending: 'En attente', inProgress: 'En cours', overdue: 'En retard',
      noTasks: 'Aucune tâche', addFirstTask: 'Créez votre première tâche pour commencer', noMatch: 'Aucune tâche ne correspond aux filtres',
      filterAll: 'Tout', filterActive: 'Actives', filterCompleted: 'Terminées', allPriorities: 'Toutes les priorités',
      allCategories: 'Toutes les catégories', clearFilters: 'Effacer les filtres', createTask: 'Créer la tâche',
      notes: 'Notes', routines: 'Routines', recurring: 'Récurrentes', status: 'Statut', search: 'Rechercher des tâches...',
      pendingCount: 'en attente', completedCount: 'terminées',
      reminderSound: 'Son de rappel', noSound: 'Aucun son (défaut)',
    },
    statistics: {
      title: 'Statistiques', overview: 'Aperçu', productivity: 'Productivité', focusTime: 'Temps de concentration',
      tasksCompleted: 'Tâches terminées', alarmsTriggered: 'Alarmes déclenchées', streak: 'Série actuelle', bestStreak: 'Meilleure série',
      thisWeek: 'Cette semaine', thisMonth: 'Ce mois-ci', thisYear: 'Cette année', dailyAverage: 'Moyenne quotidienne',
      completionRate: 'Taux de completion', trackProgress: 'Suivez votre productivité et vos progrès', noPending: 'Aucune tâche en attente',
      totalTasks: 'Total des tâches', byPriority: 'Par priorité',
    },
    settings: {
      title: 'Paramètres', appearance: 'Apparence', theme: 'Thème', darkMode: 'Mode sombre', lightMode: 'Mode clair',
      systemTheme: 'Thème système', language: 'Langue', english: 'Anglais', arabic: 'Arabe', french: 'Français',
      notifications: 'Notifications', enableNotifications: 'Activer les notifications', sound: 'Son', enableSound: 'Activer le son',
      masterVolume: 'Volume principal', masterSound: 'Son principal', data: 'Données', exportData: 'Exporter les données', importData: 'Importer les données',
      clearAllData: 'Effacer toutes les données', resetSettings: 'Réinitialiser les paramètres', about: 'À propos', version: 'Version',
      customize: 'Personnalisez votre expérience TimeFlow', typography: 'Typographie et couleurs', categories: 'Catégories', quickToggle: 'Bascule rapide', individualVolumes: 'Volumes individuels',
      alarmVolume: 'Volume de l\'alarme', timerVolume: 'Volume du minuteur', testSounds: 'Tester les sons', testAlarm: 'Tester l\'alarme',
      testTimer: 'Tester le minuteur', testNotification: 'Tester la notification', browserNotifications: 'Notifications du navigateur',
      notifDesc: 'Recevez les alarmes et rappels en notifications système', notifNotEnabled: 'Notifications non activées',
      notifEnableDesc: 'Activez pour recevoir les notifications', exportDesc: 'Téléchargez une sauvegarde complète de toutes vos données TimeFlow',
      exportAll: 'Exporter toutes les données (JSON)', importDesc: 'Restaurez à partir d\'une sauvegarde précédemment exportée', selectBackup: 'Cliquez pour sélectionner le fichier',
      jsonOnly: 'Format JSON uniquement', dangerZone: 'Zone de danger', irreversible: 'Actions irréversibles', resetAll: 'Réinitialiser toutes les données',
      resetWarning: 'Cela supprimera définitivement toutes vos tâches, alarmes, sons et paramètres.', rtlSupport: 'Support RTL',
      rtlDesc: 'Mise en page de droite à gauche pour l\'arabe', features: 'Fonctionnalités', privacy: 'Confidentialité',
      privacyDesc: 'Toutes les données sont stockées localement dans votre navigateur. Aucune donnée n\'est envoyée à des serveurs externes.',
      smartPlanner: 'Planificateur personnel intelligent', browserLimitations: 'Limitations du navigateur',
      alarmsTabOpen: 'Les alarmes nécessitent que cet onglet reste ouvert. Pour des alarmes en arrière-plan fiables, une application native est nécessaire.',
    },
    categories: {
      study: 'Études', work: 'Travail', personal: 'Personnel', health: 'Santé', exercise: 'Exercice', learning: 'Apprentissage', other: 'Autre',
      finance: 'Finance', social: 'Social', creative: 'Créatif',
    },
    priorities: {
      low: 'Faible', medium: 'Moyenne', high: 'Élevée', urgent: 'Urgente',
    },
    days: {
      sunday: 'Dimanche', monday: 'Lundi', tuesday: 'Mardi', wednesday: 'Mercredi', thursday: 'Jeudi', friday: 'Vendredi', saturday: 'Samedi',
      short: { sun: 'Dim', mon: 'Lun', tue: 'Mar', wed: 'Mer', thu: 'Jeu', fri: 'Ven', sat: 'Sam' },
    },
    months: {
      january: 'Janvier', february: 'Février', march: 'Mars', april: 'Avril', may: 'Mai', june: 'Juin',
      july: 'Juillet', august: 'Août', september: 'Septembre', october: 'Octobre', november: 'Novembre', december: 'Décembre',
    },
  },
}

const localeMap = { en: 'en-US', ar: 'ar-EG', fr: 'fr-FR' }

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('timeflow-language') || 'en'
    }
    return 'en'
  })
  const [isRTL, setIsRTL] = useState(false)

  useEffect(() => {
    const rtl = language === 'ar'
    setIsRTL(rtl)
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.documentElement.lang = language
    localStorage.setItem('timeflow-language', language)

    let fontLink = document.getElementById('app-font')
    if (!fontLink) {
      fontLink = document.createElement('link')
      fontLink.id = 'app-font'
      fontLink.rel = 'stylesheet'
      document.head.appendChild(fontLink)
    }
    if (rtl) {
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap'
    } else {
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
    }
  }, [language])

  const t = useCallback((key, params = {}) => {
    if (!key) return ''
    const keys = key.split('.')
    let result = translations[language]
    for (const k of keys) {
      if (result && typeof result === 'object') {
        result = result[k]
      } else {
        result = null
        break
      }
    }
    if (result === null || result === undefined) {
      result = translations.en
      for (const k of keys) {
        if (result && typeof result === 'object') {
          result = result[k]
        } else {
          return key
        }
      }
    }
    if (typeof result === 'string') {
      return result.replace(/\{\{(\w+)\}\}/g, (match, param) => params[param] || match)
    }
    return key
  }, [language])

  const setLanguageMode = useCallback((lang) => {
    if (translations[lang]) setLanguage(lang)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => {
      const order = ['en', 'ar', 'fr']
      return order[(order.indexOf(prev) + 1) % order.length]
    })
  }, [])

  const locale = localeMap[language] || 'en-US'

  const formatDate = useCallback((date, options = {}) => {
    const d = new Date(date)
    return d.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', ...options })
  }, [locale])

  const formatTime = useCallback((date, options = {}) => {
    const d = new Date(date)
    return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', ...options })
  }, [locale])

  const getDayName = useCallback((date, short = false) => {
    return new Date(date).toLocaleDateString(locale, { weekday: short ? 'short' : 'long' })
  }, [locale])

  const getMonthName = useCallback((date, short = false) => {
    return new Date(date).toLocaleDateString(locale, { month: short ? 'short' : 'long' })
  }, [locale])

  return (
    <LanguageContext.Provider value={{ language, isRTL, t, setLanguage, setLanguageMode, toggleLanguage, locale, formatDate, formatTime, getDayName, getMonthName }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
