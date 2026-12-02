import { useCallback, useEffect, useState } from 'react'

const QUERY = '(prefers-color-scheme: dark)'
const STORAGE_KEY = 'wingharness-theme'
const TRANSITION_DURATION = 500

function getSystemDark() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches
}

function applyTheme(theme) {
  const root = document.documentElement
  if (theme === 'system') {
    root.removeAttribute('data-theme')
    return
  }
  root.dataset.theme = theme
  window.localStorage.setItem(STORAGE_KEY, theme)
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
    applyTheme(theme)
  }, [theme])

  const toggleTheme = useCallback(
    (event) => {
      const nextTheme = isDark ? 'light' : 'dark'

      const commit = () => {
        // Update the DOM synchronously so the View Transition captures the new colors.
        applyTheme(nextTheme)
        setTheme(nextTheme)
      }

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const supportsViewTransition = typeof document.startViewTransition === 'function'

      if (!supportsViewTransition || prefersReducedMotion) {
        commit()
        return
      }

      // Reveal from the click point, falling back to the button/corner for keyboard activation.
      const rect = event?.currentTarget?.getBoundingClientRect?.()
      const x = event?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth - 48)
      const y = event?.clientY || (rect ? rect.top + rect.height / 2 : 48)

      const transition = document.startViewTransition(commit)

      transition.ready
        .then(() => {
          const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y),
          )
          const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ]
          const expanding = nextTheme === 'dark'

          document.documentElement.animate(
            { clipPath: expanding ? clipPath : [...clipPath].reverse() },
            {
              duration: TRANSITION_DURATION,
              easing: 'ease-in',
              pseudoElement: expanding
                ? '::view-transition-new(root)'
                : '::view-transition-old(root)',
            },
          )
        })
        .catch(() => {})

      transition.finished.catch(() => {})
    },
    [isDark],
  )

  return { isDark, toggleTheme }
}
