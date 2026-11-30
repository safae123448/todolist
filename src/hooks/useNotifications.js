import { useState, useCallback, useEffect } from 'react'

export function useNotifications() {
  const [permission, setPermission] = useState('default')
  const [enabled, setEnabled] = useState(false)
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setSupported(true)
      setPermission(Notification.permission)
      setEnabled(Notification.permission === 'granted')
    }
  }, [])

  const requestPermission = useCallback(async () => {
    if (!supported) return { granted: false, error: 'Not supported' }
    
    if (Notification.permission === 'granted') {
      setEnabled(true)
      return { granted: true }
    }
    
    if (Notification.permission === 'denied') {
      return { granted: false, error: 'Permission denied' }
    }
    
    const permission = await Notification.requestPermission()
    const granted = permission === 'granted'
    setPermission(permission)
    setEnabled(granted)
    return { granted, error: granted ? null : 'Permission denied' }
  }, [supported])

  const showNotification = useCallback((title, options = {}) => {
    if (!enabled) return null
    
    const notification = new Notification(title, {
      icon: '/icon-192.png',
      badge: '/badge-72.png',
      vibrate: [200, 100, 200],
      requireInteraction: options.requireInteraction ?? true,
      tag: options.tag || 'timeflow-notification',
      data: options.data || {},
      ...options,
    })
    
    if (options.onClick) {
      notification.onclick = (e) => {
        e.preventDefault()
        window.focus()
        notification.close()
        options.onClick(e)
      }
    }
    
    if (options.onClose) {
      notification.onclose = options.onClose
    }
    
    return notification
  }, [enabled])

  const closeAll = useCallback(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(reg => {
        reg.getNotifications().then(notifications => {
          notifications.forEach(n => n.close())
        })
      })
    }
  }, [])

  return {
    permission,
    enabled,
    supported,
    requestPermission,
    showNotification,
    closeAll,
    setEnabled,
  }
}