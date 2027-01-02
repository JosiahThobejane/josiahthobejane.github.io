import { useEffect, useState } from 'react'
import type { SectionId } from '../data/profile'
import { sceneDuration, scenes } from '../data/scenes'

/**
 * Plays the home page scenes in order. Previewing a section takes over and
 * plays only that section's scenes; letting go starts again from the top.
 */
export function useTour(playing: boolean) {
  const [tour, setTour] = useState<{ section: SectionId | null; step: number }>({
    section: null,
    step: 0,
  })

  const playlist = tour.section ? scenes.filter((s) => s.section === tour.section) : scenes
  const scene = playlist[tour.step % playlist.length]
  const canAdvance = playing && playlist.length > 1

  useEffect(() => {
    if (!canAdvance) return
    const timer = setTimeout(
      () => setTour((current) => ({ ...current, step: current.step + 1 })),
      sceneDuration,
    )
    return () => clearTimeout(timer)
  }, [canAdvance, tour])

  return { scene, preview: (section: SectionId | null) => setTour({ section, step: 0 }) }
}
