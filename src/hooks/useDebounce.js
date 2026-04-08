import { useCallback } from 'react'

export const useDebounce = (callback, delay = 500) => {
  const timeoutRef = useCallback(
    (args) => {
      const handler = setTimeout(() => {
        callback(args)
      }, delay)
      return handler
    },
    [callback, delay]
  )

  return timeoutRef
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}
