import { useEffect, useState } from 'react'

const QUERY = '(prefers-color-scheme: dark)'
const STORAGE_KEY = 'wingharness-theme'

function getSystemDark() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches
}

export function usePrefersDark() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'system'
    return window.localStorage.getItem(STORAGE_KEY) || 'system'
  })
  const [systemDark, setSystemDark] = useState(getSystemDark)
  const isDark = theme === 'system' ? systemDark : theme === 'dark'

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const onChange = (event) => setSystemDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme === 'system' ? '' : theme
    if (theme === 'system') document.documentElement.removeAttribute('data-theme')
    else window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark'
    setTheme(nextTheme)
  }

  return { isDark, toggleTheme }
}
