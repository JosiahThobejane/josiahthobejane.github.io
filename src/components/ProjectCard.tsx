import { useRef } from 'react'
import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { useOnSeen } from '../hooks/useOnSeen'
import styles from './ProjectCard.module.css'
import { Rise } from './Rise'

type ProjectCardProps = { project: Project; className?: string }

/** A project at a glance. The whole card opens it on the Projects page. */
export function ProjectCard({ project, className = '' }: ProjectCardProps) {
  const { id, name, summary, background, media } = project
  const mediaRef = useRef<HTMLDivElement>(null)
  useOnSeen(mediaRef, () => mediaRef.current?.setAttribute('data-seen', ''))

  return (
    <Link
      to={`/projects#${id}`}
      viewTransition
      className={`${styles.card} ${className}`}
      style={{ background }}
    >
      <h3>{name}</h3>
      <p>{summary}</p>
      <div ref={mediaRef} className={styles.media}>
        {media.kind === 'screens' ? (
          media.images.slice(1).map(({ src }, index) => (
            <Rise key={src} order={index} className={styles.screen}>
              <img src={src} alt="" width={540} height={1173} />
            </Rise>
          ))
        ) : (
          <Rise className={styles.logo}>
            <img src={media.src} alt="" />
          </Rise>
        )}
      </div>
    </Link>
  )
}
