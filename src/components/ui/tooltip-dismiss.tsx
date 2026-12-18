'use client'

import { useEffect } from 'react'

const DISMISSED_ATTRIBUTE = 'data-dismissed'

export function TooltipDismiss() {
  useEffect(() => {
    const dismissOpenTooltips = (event: KeyboardEvent | PointerEvent) => {
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return

      const openTriggers = document.querySelectorAll(
        '[data-tooltip]:hover, [data-tooltip]:focus-within',
      )
      for (const trigger of openTriggers) {
        const restore = () => trigger.removeAttribute(DISMISSED_ATTRIBUTE)
        trigger.setAttribute(DISMISSED_ATTRIBUTE, '')
        trigger.addEventListener('pointerleave', restore, { once: true })
        trigger.addEventListener('focusout', restore, { once: true })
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
