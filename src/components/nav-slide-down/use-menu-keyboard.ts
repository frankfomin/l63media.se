import { useEffect } from 'react'

/**
 * While `open`: Escape calls `onEscape`, and Tab cycles through `getFocusable()` only, so focus
 * can't wander onto the page hidden behind the menu.
 */
export function useMenuKeyboard(
  open: boolean,
  {
    onEscape,
    getFocusable,
  }: {
    onEscape: () => void
    getFocusable: () => (HTMLElement | null)[]
  },
) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEscape()
        return
      }
      if (e.key !== 'Tab') return

      const focusable = getFocusable().filter((el) => el !== null)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const index = focusable.indexOf(document.activeElement as HTMLElement)

      // Wraps around at either end; also pulls focus back in if it ended up outside
      if (e.shiftKey && index <= 0) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && (index === -1 || index === focusable.length - 1)) {
        e.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onEscape, getFocusable])
}
