'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { flushSync } from 'react-dom'

import * as React from 'react'

export function ThemeSwitcher() {
  const { setTheme } = useTheme()
  const isMousePressHandledRef = React.useRef(false)

  const toggleTheme = () => {
    const noTransitions = document.createElement('style')
    noTransitions.textContent = '*,*::before,*::after{transition:none!important}'
    document.head.appendChild(noTransitions)
    const isDark = document.documentElement.classList.contains('dark')
    flushSync(() => setTheme(isDark ? 'light' : 'dark'))
    // Reading a computed value restyles the page while transitions are off, so colours switch in one frame.
    // Cleanup waits until that frame is painted so its restyle isn't part of it.
    void window.getComputedStyle(document.body).color
    requestAnimationFrame(() => setTimeout(() => noTransitions.remove()))
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return

    const button = event.currentTarget
    isMousePressHandledRef.current = true
    toggleTheme()
    // Releasing outside the button cancels the press, as it would for a click.
    window.addEventListener(
      'pointerup',
      (upEvent) => {
        if (button.contains(upEvent.target as Node)) return
        isMousePressHandledRef.current = false
        toggleTheme()
      },
      { once: true },
    )
  }

  const handleClick = () => {
    if (isMousePressHandledRef.current) {
      isMousePressHandledRef.current = false
      return
    }
    toggleTheme()
  }

  return (
    <>
      <button onPointerDown={handlePointerDown} onClick={handleClick}>
        <Sun className="stroke-main-foreground hidden size-4 sm:size-6 dark:inline" />
        <Moon className="stroke-main-foreground inline size-4 sm:size-6 dark:hidden" />
        <span className="sr-only">Toggle theme</span>
      </button>
    </>
  )
}
