import type { SectionId } from './profile'

/** Long enough to read the greeting and look around before the next one. */
export const sceneDuration = 5000

export type Scene = {
  /** The menu word that stretches while this scene is showing. */
  section: SectionId | null
  glow: string
  greeting: { text: string; lang: string }
}

/** The order the home page plays in. The first scene is where it rests. */
export const scenes: Scene[] = [
  { section: null, glow: '#007a57', greeting: { text: 'Hi', lang: 'en' } },
  { section: 'about', glow: '#0c9468', greeting: { text: 'Dumela', lang: 'tn' } },
  { section: 'projects', glow: '#12888c', greeting: { text: 'Sawubona', lang: 'zu' } },
  { section: 'projects', glow: '#1553cf', greeting: { text: 'Molo', lang: 'xh' } },
  { section: 'archive', glow: '#a55a10', greeting: { text: 'Hallo', lang: 'af' } },
  { section: 'contact', glow: '#007a57', greeting: { text: 'Avuxeni', lang: 'ts' } },
]
