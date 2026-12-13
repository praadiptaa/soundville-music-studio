import { useEffect, useRef } from 'react'

/**
 * Auto-refresh hook for real-time data updates without manual page reload.
 * Polls on an interval while the tab is visible and refreshes immediately on tab focus.
 *
 * @param {Function} callback - Async/sync function to fetch latest data
 * @param {number} [intervalMs=15000] - Polling interval in milliseconds
 * @param {boolean} [enabled=true] - Whether auto-refresh is active
 */
export default function useAutoRefresh(callback, intervalMs = 15000, enabled = true) {
  const savedCallback = useRef(callback)

  useEffect(() => {
    savedCallback.current = callback
  }, [callback])

  useEffect(() => {
    if (!enabled) return

    const tick = () => {
      if (document.visibilityState === 'visible') {
        savedCallback.current?.()
      }
    }

    const timer = setInterval(tick, intervalMs)
    const onFocus = () => tick()
    const onSync = () => savedCallback.current?.()

    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onFocus)
    window.addEventListener('sv:data-updated', onSync)

    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onFocus)
      window.removeEventListener('sv:data-updated', onSync)
    }
  }, [intervalMs, enabled])
}
