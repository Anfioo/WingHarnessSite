import { useEffect, useState } from 'react'

const QUERY = '(prefers-color-scheme: dark)'

export function usePrefersDark() {
  const [isDark, setIsDark] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const onChange = (event) => setIsDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return isDark
}
