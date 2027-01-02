import { useEffect, useRef, type RefObject } from 'react'

/** Where the echoes settle when nothing is moving: left, clear of the menu. */
const REST = { x: -0.55, y: 0 }
const FOLLOW_SPEED = 4.5
/** How long after the last pointer move the echoes go back to drifting. */
const IDLE_AFTER = 1800

function driftAt(now: number) {
  return { x: REST.x + Math.sin(now / 1500) * 0.32, y: Math.sin(now / 1100) * 0.5 }
}

/**
 * Eases `--echo-x` and `--echo-y` (each -1 to 1) on an element so the echoes
 * trail away from the pointer, and drift on their own while `drifting`.
 * Writing CSS variables keeps this out of React's render cycle.
 */
export function useEcho(ref: RefObject<HTMLElement | null>, drifting: boolean) {
  const position = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const element = ref.current
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const current = position.current
    let target = REST
    let frame = 0
    let previous = 0
    let lastMove = -IDLE_AFTER

    const tick = (now: number) => {
      const elapsed = previous ? Math.min((now - previous) / 1000, 0.05) : 0
      previous = now
      if (drifting && now - lastMove > IDLE_AFTER) target = driftAt(now)

      const ease = 1 - Math.exp(-elapsed * FOLLOW_SPEED)
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      element.style.setProperty('--echo-x', current.x.toFixed(4))
      element.style.setProperty('--echo-y', current.y.toFixed(4))

      const settled = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) < 0.002
      if (drifting || !settled) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
        previous = 0
      }
    }

    const moveTo = (next: typeof REST) => {
      target = next
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onPointerMove = (event: PointerEvent) => {
      const box = element.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width) * 2 - 1
      const y = ((event.clientY - box.top) / box.height) * 2 - 1
      // On phones the page scrolls past the stage, so a touch can land outside it.
      if (Math.abs(x) > 1 || Math.abs(y) > 1) return
      lastMove = performance.now()
      moveTo({ x: -x, y: -y })
    }
    const onPointerLeave = () => moveTo(REST)

    moveTo(REST)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [ref, drifting])
}
