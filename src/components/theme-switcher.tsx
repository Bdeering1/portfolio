'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { flushSync } from 'react-dom'

import * as React from 'react'

export function ThemeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme()

  React.useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    if (!favicon || !resolvedTheme) return

    favicon.href = `/favicon-${resolvedTheme}.svg`
  }, [resolvedTheme])

  const toggleTheme = () => {
    const noTransitions = document.createElement('style')
    noTransitions.textContent = '*,*::before,*::after{transition:none!important}'
    document.head.appendChild(noTransitions)
    flushSync(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'))
    // Reading a computed value restyles the page while transitions are off, so colours switch in one frame.
    // Cleanup waits until that frame is painted so its restyle isn't part of it.
    void window.getComputedStyle(document.body).color
    requestAnimationFrame(() => setTimeout(() => noTransitions.remove()))
  }

  return (
    <>
      <button onClick={toggleTheme}>
        <Sun className="stroke-main-foreground hidden size-4 sm:size-6 dark:inline" />
        <Moon className="stroke-main-foreground inline size-4 sm:size-6 dark:hidden" />
        <span className="sr-only">Toggle theme</span>
      </button>
    </>
  )
}
