import type { CSSProperties, ReactNode } from 'react'
import styles from './Rise.module.css'

const copies = [4, 3, 2, 1]

type RiseProps = { order?: number; className?: string; children: ReactNode }

/** Slides its child up into place with copies trailing, once an ancestor has `data-seen`. */
export function Rise({ order = 0, className = '', children }: RiseProps) {
  return (
    <div className={`${styles.rise} ${className}`} style={{ '--order': order } as CSSProperties}>
      {copies.map((lag) => (
        <div
          key={lag}
          className={`${styles.layer} ${styles.copy}`}
          style={{ '--lag': lag } as CSSProperties}
          aria-hidden="true"
        >
          {children}
        </div>
      ))}
      <div className={styles.layer}>{children}</div>
    </div>
  )
}
