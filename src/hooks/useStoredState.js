import { useEffect, useState } from 'react'

// useState that also remembers its value in this browser.
// DEMO ONLY: replace with API calls when there is a backend.
export default function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
