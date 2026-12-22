'use client'

import { useEffect, useState } from 'react'

export const DEFAULT_DEBOUNCE_DELAY = 600

export const useDebounce = <T>(value: T, delay = DEFAULT_DEBOUNCE_DELAY): T => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timeoutId)
  }, [value, delay])

  return debouncedValue
}
