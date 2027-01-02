import type { CSSProperties, ReactNode } from 'react'
import styles from './Echo.module.css'

const ECHO_COUNT = 6
// Furthest echo first, so each nearer one paints over it.
const depths = Array.from({ length: ECHO_COUNT }, (_, index) => ECHO_COUNT - index)

type EchoProps = { children: ReactNode }

/** Renders its child once in full, with fading copies trailing behind it. */
export function Echo({ children }: EchoProps) {
  return (
    <div className={styles.echo}>
      {depths.map((depth) => (
        <div
          key={depth}
          className={styles.copy}
          style={{ '--depth': depth } as CSSProperties}
          aria-hidden="true"
        >
          {children}
        </div>
      ))}
      <div className={styles.subject}>{children}</div>
    </div>
  )
}
