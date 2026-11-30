export async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    return { granted: false, error: 'Notifications not supported' }
  }

  if (Notification.permission === 'granted') {
    return { granted: true }
  }

  if (Notification.permission === 'denied') {
    return { granted: false, error: 'Permission denied' }
  }

  const permission = await Notification.requestPermission()
  return { granted: permission === 'granted' }
}

export function createNotification(title, options = {}) {
  if (Notification.permission !== 'granted') {
    return null
  }

  const defaultOptions = {
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    vibrate: [200, 100, 200],
    requireInteraction: true,
    tag: 'timeflow-notification',
    ...options,
  }

  return new Notification(title, defaultOptions)
}

export function showAlarmNotification(alarm, customSound = null) {
  const notification = createNotification(alarm.title || 'Alarm', {
    body: `It's ${alarm.time} - ${alarm.title || 'Time to wake up!'}`,
    tag: `alarm-${alarm.id}`,
    requireInteraction: true,
    actions: [
      { action: 'snooze', title: `Snooze ${alarm.snoozeDuration || 5} min` },
      { action: 'dismiss', title: 'Dismiss' },
    ],
    data: { alarmId: alarm.id, type: 'alarm' },
  })

  if (notification) {
    notification.onclick = (e) => {
      e.preventDefault()
      window.focus()
      notification.close()
      dispatchEvent(new CustomEvent('timeflow-alarm-click', { detail: { alarmId: alarm.id } }))
    }
  }

  return notification
}

export function showTimerNotification(type, message) {
  return createNotification(`TimeFlow - ${type}`, {
    body: message,
    tag: `timer-${type}`,
    requireInteraction: false,
    actions: [],
    data: { type: 'timer' },
  })
}

export function closeAllNotifications() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(reg => {
      reg.getNotifications().then(notifications => {
        notifications.forEach(n => n.close())
      })
    })
  }
}

export function setupNotificationHandlers(onAction) {
  if (!('serviceWorker' in navigator)) return

  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data.type === 'notification-action') {
      onAction(event.data.action, event.data.notificationData)
    }
  })
}

export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    return navigator.serviceWorker.register('/sw.js')
      .then(reg => {
        console.log('Service Worker registered:', reg.scope)
        return reg
      })
      .catch(err => {
        console.warn('Service Worker registration failed:', err)
      })
  }
  return Promise.resolve(null)
}

export function checkNotificationSupport() {
  return {
    supported: 'Notification' in window,
    permission: Notification.permission,
    serviceWorker: 'serviceWorker' in navigator,
  }
}