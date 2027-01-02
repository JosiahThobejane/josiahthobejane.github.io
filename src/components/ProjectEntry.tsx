import { useRef } from 'react'
import type { Project } from '../data/projects'
import { useOnSeen } from '../hooks/useOnSeen'
import { CountUp } from './CountUp'
import { IconLinks } from './IconLinks'
import { Rise } from './Rise'
import styles from './ProjectEntry.module.css'

type ProjectEntryProps = { project: Project }

export function ProjectEntry({ project }: ProjectEntryProps) {
  const { id, name, summary, description, highlights, builtWith, background, links, screens } = project
  const mediaRef = useRef<HTMLDivElement>(null)
  useOnSeen(mediaRef, () => mediaRef.current?.setAttribute('data-seen', ''))

  return (
    <article id={id} className={styles.project} aria-labelledby={`${id}-name`}>
      <div ref={mediaRef} className={styles.media} style={{ background }}>
        {screens.map((image, index) => (
          <Rise key={image.src} order={index} className={styles.screen}>
            <img width={540} height={1173} {...image} />
          </Rise>
        ))}
      </div>

      {highlights && (
        <ul className={styles.highlights}>
          {highlights.map(({ value, label }) => (
            <li key={label}>
              <strong>
                <CountUp value={value} />
              </strong>{' '}
              {label}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.text}>
        <div>
          <h2 id={`${id}-name`}>{name}</h2>
          <p className={styles.summary}>{summary}</p>
        </div>
        <div>
          <p>{description}</p>
          <p className={styles.builtWith}>Built with {builtWith}.</p>
          <div className={styles.links}>
            <IconLinks links={links} subject={name} />
          </div>
        </div>
      </div>
    </article>
  )
}
