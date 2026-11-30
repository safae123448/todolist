import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { requestNotificationPermission, showAlarmNotification, closeAllNotifications, registerServiceWorker } from '../utils/notificationHelpers'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [permission, setPermission] = useState('default')
  const [enabled, setEnabled] = useState(false)
  const [swRegistration, setSwRegistration] = useState(null)

  useEffect(() => {
    const init = async () => {
      if ('Notification' in window) {
        setPermission(Notification.permission)
        setEnabled(Notification.permission === 'granted')
        
        const reg = await registerServiceWorker()
        setSwRegistration(reg)
      }
    }
    init()
  }, [])

  const requestPermission = useCallback(async () => {
    const result = await requestNotificationPermission()
    setPermission(Notification.permission)
    setEnabled(result.granted)
    return result
  }, [])

  const showAlarm = useCallback((alarm, customSound = null) => {
    if (!enabled) return null
    return showAlarmNotification(alarm, customSound)
  }, [enabled])

  const closeAll = useCallback(() => {
    closeAllNotifications()
  }, [])

  const testNotification = useCallback(() => {
    if (!enabled) return null
    return new Notification('TimeFlow Test', {
      body: 'Notifications are working correctly!',
      icon: '/icon-192.png',
      tag: 'test-notification',
    })
  }, [enabled])

  return (
    <NotificationContext.Provider value={{
      permission,
      enabled,
      swRegistration,
      requestPermission,
      showAlarm,
      closeAll,
      testNotification,
      setEnabled,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider')
  }
  return context
}