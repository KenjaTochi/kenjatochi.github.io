import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'theme'

// Device theme, or dark when no preference can be determined (or matchMedia is missing).
const getDeviceTheme = () => {
  if (typeof window.matchMedia !== 'function') return 'dark'
  const dark = window.matchMedia('(prefers-color-scheme: dark)')
  if (dark?.matches) return 'dark'
  const light = window.matchMedia('(prefers-color-scheme: light)')
  return light?.matches ? 'light' : 'dark'
}

const getStoredTheme = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

const applyTheme = (theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )
  const manualOverride = useRef(getStoredTheme() !== null)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Follow device theme changes until the visitor picks a theme manually.
  useEffect(() => {
    if (manualOverride.current || typeof window.matchMedia !== 'function')
      return

    const dark = window.matchMedia('(prefers-color-scheme: dark)')
    const light = window.matchMedia('(prefers-color-scheme: light)')

    const handleChange = () => {
      if (manualOverride.current || getStoredTheme()) return
      setTheme(getDeviceTheme())
    }

    const add = (mq) =>
      mq.addEventListener
        ? mq.addEventListener('change', handleChange)
        : mq.addListener(handleChange)
    const remove = (mq) =>
      mq.removeEventListener
        ? mq.removeEventListener('change', handleChange)
        : mq.removeListener(handleChange)

    add(dark)
    add(light)

    return () => {
      remove(dark)
      remove(light)
    }
  }, [])

  const toggleTheme = () => {
    manualOverride.current = true
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore unavailable storage (private mode, blocked storage, etc.).
    }
  }

  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex cursor-pointer items-center justify-center text-[1.4rem] leading-none text-nav transition-colors duration-300 hover:text-accent"
    >
      <i className={isDark ? 'bx bx-sun' : 'bx bx-moon'} aria-hidden="true" />
    </button>
  )
}

export default ThemeToggle
