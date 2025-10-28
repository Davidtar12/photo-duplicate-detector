import { useEffect } from 'react'

export function useKeyboard(handlers: {
  onLeft?: () => void
  onRight?: () => void
  onOne?: () => void
  onTwo?: () => void
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          handlers.onLeft?.()
          break
        case 'ArrowRight':
          e.preventDefault()
          handlers.onRight?.()
          break
        case '1':
          e.preventDefault()
          handlers.onOne?.()
          break
        case '2':
          e.preventDefault()
          handlers.onTwo?.()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlers])
}
