import { useEffect, type RefObject } from 'react'
import type { SectionId } from '../data/profile'

/** Reports which child with a `data-section` is at the middle of the screen, if any. */
export function useSectionInView(
  ref: RefObject<HTMLElement | null>,
  onChange: (section: SectionId | null) => void,
) {
  useEffect(() => {
    let current: SectionId | null = null
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const section = (target as HTMLElement).dataset.section as SectionId
          if (isIntersecting) current = section
          else if (current === section) current = null
        }
        onChange(current)
      },
      { rootMargin: '-50% 0px' },
    )
    ref.current?.querySelectorAll('[data-section]').forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      onChange(null)
    }
  }, [ref, onChange])
}
