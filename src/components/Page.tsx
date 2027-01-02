import type { ReactNode } from 'react'
import type { SectionId } from '../data/profile'
import styles from './Page.module.css'

type PageProps = { title: string; section?: SectionId; wide?: boolean; children: ReactNode }

export function Page({ title, section, wide = false, children }: PageProps) {
  return (
    <div className={styles.page}>
      <h1
        className={styles.title}
        style={section && { viewTransitionName: `title-${section}` }}
      >
        {title}
      </h1>
      <div className={wide ? undefined : styles.prose}>{children}</div>
    </div>
  )
}
