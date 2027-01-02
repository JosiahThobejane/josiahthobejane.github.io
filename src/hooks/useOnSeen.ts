import { useEffect, useEffectEvent, type RefObject } from 'react'

/** Runs `onSeen` once, the first time the element scrolls into view. */
export function useOnSeen(ref: RefObject<Element | null>, onSeen: () => void) {
  const handleSeen = useEffectEvent(onSeen)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        handleSeen()
      },
      { threshold: 0.2 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}
