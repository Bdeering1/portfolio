'use client'

import { useEffect } from 'react'

const DISMISSED_ATTRIBUTE = 'data-dismissed'

export function TooltipDismiss() {
  useEffect(() => {
    const dismissOpenTooltips = (event: KeyboardEvent | PointerEvent) => {
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return

      const openTriggers = document.querySelectorAll(
        '[data-tooltip]:not([data-dismissed]):is(:hover, :has(:focus-visible))',
      )
      for (const trigger of openTriggers) {
        const listeners = new AbortController()
        // Stay dismissed until the trigger is neither hovered nor focused, so leaving one way doesn't reopen it.
        const restore = () => {
          if (trigger.matches(':hover, :has(:focus-visible)')) return
          trigger.removeAttribute(DISMISSED_ATTRIBUTE)
          listeners.abort()
        }
        trigger.setAttribute(DISMISSED_ATTRIBUTE, '')
        trigger.addEventListener('pointerleave', restore, { signal: listeners.signal })
        trigger.addEventListener('focusout', restore, { signal: listeners.signal })
      }
    }

    document.addEventListener('keydown', dismissOpenTooltips)
    document.addEventListener('pointerdown', dismissOpenTooltips)
    return () => {
      document.removeEventListener('keydown', dismissOpenTooltips)
      document.removeEventListener('pointerdown', dismissOpenTooltips)
    }
  }, [])

  return null
}
