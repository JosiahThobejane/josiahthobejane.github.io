import { useRef, type CSSProperties } from 'react'
import portrait from '../assets/portrait.webp'
import type { Scene } from '../data/scenes'
import { useEcho } from '../hooks/useEcho'
import { Echo } from './Echo'
import styles from './Stage.module.css'

type StageProps = { scene: Scene; drifting: boolean }

/** Josiah's portrait, lit by a glow that takes on each scene's colour. */
export function Stage({ scene, drifting }: StageProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEcho(ref, drifting)

  return (
    <div
      ref={ref}
      className={styles.stage}
      style={{ '--glow': scene.glow } as CSSProperties}
      role="img"
      aria-label="Portrait of Josiah Thobejane"
    >
      <div className={styles.glow} />
      <div className={styles.portrait}>
        <Echo>
          <img src={portrait} alt="" width={1300} height={1300} fetchPriority="high" />
        </Echo>
      </div>
    </div>
  )
}
