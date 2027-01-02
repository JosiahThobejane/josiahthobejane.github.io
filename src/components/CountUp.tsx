import { useEffect, useRef, useState } from 'react'
import { useOnSeen } from '../hooks/useOnSeen'
import { useReducedMotion } from '../hooks/useReducedMotion'

const DURATION = 1800
const format = (value: number) => Math.round(value).toLocaleString('en-US')

type CountUpProps = { value: number }

/** Counts up to a number the first time it is seen. Screen readers get the final number. */
export function CountUp({ value }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const frame = useRef(0)
  const [shown, setShown] = useState(value)
  const reducedMotion = useReducedMotion()

  useOnSeen(ref, () => {
    if (reducedMotion) return
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / DURATION, 0), 1)
      setShown(value * (1 - (1 - progress) ** 4))
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }
    tick(start)
  })

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return (
    <span ref={ref}>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="visually-hidden">{format(value)}</span>
    </span>
  )
}
