'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import * as React from 'react'

export function ThemeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme()

  React.useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    if (!favicon || !resolvedTheme) return

    favicon.href = `/favicon-${resolvedTheme}.svg`
  }, [resolvedTheme])

  return (
    <>
      <button onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}>
        <Sun className="stroke-main-foreground hidden size-4 sm:size-6 dark:inline" />
        <Moon className="stroke-main-foreground inline size-4 sm:size-6 dark:hidden" />
        <span className="sr-only">Toggle theme</span>
      </button>
    </>
  )
}
